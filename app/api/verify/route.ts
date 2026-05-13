import { NextRequest, NextResponse } from "next/server";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const { token } = (await req.json()) as { token?: string };
  if (!token) return NextResponse.json({ ok: false }, { status: 400 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "0.0.0.0";
  const ok = await verifyTurnstile(token, ip);
  const res = NextResponse.json({ ok });
  if (ok) {
    res.cookies.set("ts_verified", "1", {
      httpOnly: true, sameSite: "strict", secure: true, maxAge: 60 * 60 * 24,
    });
  }
  return res;
}
