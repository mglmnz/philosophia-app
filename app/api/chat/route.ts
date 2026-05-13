// app/api/chat/route.ts
import { NextRequest } from "next/server";
import { z } from "zod";
import { streamChat } from "@/lib/agent/stream";
import { checkRateLimit, chargeTokens } from "@/lib/ratelimit/upstash";
import type { SkillId } from "@/lib/prompts";
import { env } from "@/lib/env";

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

  if (!env.DEV_BYPASS_ON) {
    const rl = await checkRateLimit(ip);
    if (!rl.success) return new Response("Rate limited", { status: 429 });
  }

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
      let charged = false;
      try {
        for await (const chunk of streamChat({
          skill: body.skill as SkillId,
          history: body.history,
          signal: req.signal,
        })) {
          send(chunk.type, chunk.data);
          if (chunk.type === "usage" && !env.DEV_BYPASS_ON) {
            const u = chunk.data as { input_tokens: number; output_tokens: number };
            const ok = await chargeTokens(ip, u.input_tokens + u.output_tokens);
            charged = true;
            if (!ok) send("budget_exceeded", null);
          }
        }
      } catch (err) {
        console.error("[chat] stream error:", err);
        try { send("error", { message: "Server error during generation." }); } catch { /* controller may be closed if client aborted */ }
        if (!charged && !env.DEV_BYPASS_ON) {
          // Fail-safe charge: assume worst-case max_tokens spent so abusers
          // can't burn credits by repeatedly aborting mid-stream.
          await chargeTokens(ip, 4096).catch(() => {});
        }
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
      "X-Accel-Buffering": "no",
    },
  });
}
