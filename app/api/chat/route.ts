// app/api/chat/route.ts
import { NextRequest } from "next/server";
import { z } from "zod";
import { streamChat } from "@/lib/agent/stream";
import { checkRateLimit, chargeTokens } from "@/lib/ratelimit/upstash";
import type { SkillId } from "@/lib/prompts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Body = z.object({
  skill: z.enum([
    "deep-inquiry",
    "socratic-dialogue",
    "philosophical-writing",
    "knowledge-synthesis",
    "argument-mapping",
  ]),
  history: z.array(z.object({
    role: z.enum(["user", "assistant"]),
    content: z.string().min(1).max(20_000),
  })).min(1).max(40),
});

export async function POST(req: NextRequest) {
  if (req.cookies.get("ts_verified")?.value !== "1") {
    return new Response("Turnstile required", { status: 401 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "0.0.0.0";

  const rl = await checkRateLimit(ip);
  if (!rl.success) return new Response("Rate limited", { status: 429 });

  let body: z.infer<typeof Body>;
  try {
    body = Body.parse(await req.json());
  } catch {
    return new Response("Bad request", { status: 400 });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: string, data: unknown) => {
        controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));
      };
      try {
        for await (const chunk of streamChat({ skill: body.skill as SkillId, history: body.history })) {
          send(chunk.type, chunk.data);
          if (chunk.type === "usage") {
            const u = chunk.data as { input_tokens: number; output_tokens: number };
            const ok = await chargeTokens(ip, u.input_tokens + u.output_tokens);
            if (!ok) send("budget_exceeded", null);
          }
        }
      } catch (err) {
        send("error", { message: String((err as Error).message ?? err) });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
