import { describe, it, expect, beforeEach, vi } from "vitest";

describe("env", () => {
  beforeEach(() => {
    vi.resetModules();
    delete process.env.ANTHROPIC_API_KEY;
    delete process.env.TURNSTILE_SECRET;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
  });

  it("throws when ANTHROPIC_API_KEY is missing", async () => {
    await expect(async () => {
      const { env } = await import("@/lib/env");
      return env.ANTHROPIC_API_KEY;
    }).rejects.toThrow(/ANTHROPIC_API_KEY/);
  });

  it("returns parsed values when all are set", async () => {
    process.env.ANTHROPIC_API_KEY = "sk-test";
    process.env.TURNSTILE_SECRET = "ts-test";
    process.env.UPSTASH_REDIS_REST_URL = "https://x.upstash.io";
    process.env.UPSTASH_REDIS_REST_TOKEN = "token";
    const { env } = await import("@/lib/env");
    expect(env.ANTHROPIC_API_KEY).toBe("sk-test");
  });
});
