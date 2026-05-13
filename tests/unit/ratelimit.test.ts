import { describe, it, expect, vi } from "vitest";

vi.mock("@upstash/redis", () => ({
  Redis: class { constructor(_: unknown) {} },
}));
vi.mock("@upstash/ratelimit", () => {
  return {
    Ratelimit: class {
      constructor(_: unknown) {}
      limit = vi.fn().mockResolvedValue({ success: true, remaining: 19 });
      static slidingWindow = () => ({});
    },
  };
});

describe("rate limit", () => {
  it("allows request when remaining > 0", async () => {
    process.env.ANTHROPIC_API_KEY = "x";
    process.env.TURNSTILE_SECRET = "x";
    process.env.UPSTASH_REDIS_REST_URL = "https://x";
    process.env.UPSTASH_REDIS_REST_TOKEN = "x";
    const { checkRateLimit } = await import("@/lib/ratelimit/upstash");
    const r = await checkRateLimit("1.1.1.1");
    expect(r.success).toBe(true);
  });
});
