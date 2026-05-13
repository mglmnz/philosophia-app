import { describe, it, expect, vi, beforeEach } from "vitest";

beforeEach(() => {
  vi.resetModules();
  vi.unstubAllGlobals();
  process.env.TURNSTILE_SECRET = "test-secret";
  process.env.ANTHROPIC_API_KEY = "x";
  process.env.UPSTASH_REDIS_REST_URL = "https://x.upstash.io";
  process.env.UPSTASH_REDIS_REST_TOKEN = "x";
});

describe("verifyTurnstile", () => {
  it("returns true on success", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ success: true }), { status: 200 }),
    ));
    const { verifyTurnstile } = await import("@/lib/turnstile");
    expect(await verifyTurnstile("token", "1.1.1.1")).toBe(true);
  });
  it("returns false on failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ success: false }), { status: 200 }),
    ));
    const { verifyTurnstile } = await import("@/lib/turnstile");
    expect(await verifyTurnstile("token", "1.1.1.1")).toBe(false);
  });
});
