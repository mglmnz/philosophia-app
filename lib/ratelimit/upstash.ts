import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { env } from "@/lib/env";

const redis = new Redis({
  url: env.UPSTASH_REDIS_REST_URL,
  token: env.UPSTASH_REDIS_REST_TOKEN,
});

const requestLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(env.MAX_REQUESTS_PER_10MIN, "10 m"),
  prefix: "rl:req",
  analytics: true,
});

export async function checkRateLimit(ip: string) {
  return requestLimiter.limit(ip);
}

export async function chargeTokens(ip: string, tokens: number): Promise<boolean> {
  const day = new Date().toISOString().slice(0, 10);
  const key = `rl:tok:${day}:${ip}`;
  const total = await redis.incrby(key, tokens);
  if (total === tokens) await redis.expire(key, 60 * 60 * 26);
  return total <= env.DAILY_TOKEN_BUDGET_PER_IP;
}
