import { NextRequest, NextResponse } from "next/server";
import { verifyTurnstile } from "@/lib/turnstile";
import { env } from "@/lib/env";

export const runtime = "nodejs";

function setCookie(res: NextResponse) {
  res.cookies.set("ts_verified", "1", {
    httpOnly: true,
    sameSite: "strict",
    secure: !env.DEV_BYPASS_ON,
    maxAge: 60 * 60 * 24,
  });
}

export async function POST(req: NextRequest) {
  if (env.DEV_BYPASS_ON) {
    const res = NextResponse.json({ ok: true, bypass: true });
    setCookie(res);
    return res;
  }

  let body: { token?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const token = body.token;
  if (typeof token !== "string" || !token) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "0.0.0.0";
  const ok = await verifyTurnstile(token, ip);
  const res = NextResponse.json({ ok });
  if (ok) setCookie(res);
  return res;
}
