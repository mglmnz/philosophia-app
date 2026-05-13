import { z } from "zod";

const schema = z.object({
  ANTHROPIC_API_KEY: z.string().min(1),
  TURNSTILE_SECRET: z.string().min(1),
  TURNSTILE_SITE_KEY: z.string().min(1).optional(),
  UPSTASH_REDIS_REST_URL: z.url(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1),
  DAILY_TOKEN_BUDGET_PER_IP: z.coerce.number().default(50_000),
  MAX_REQUESTS_PER_10MIN: z.coerce.number().default(20),
});

// Lazy parse so importing the module doesn't crash unrelated tests
let cached: z.infer<typeof schema> | null = null;
export const env = new Proxy({} as z.infer<typeof schema>, {
  get(_t, key: string) {
    if (!cached) cached = schema.parse(process.env);
    return cached[key as keyof typeof cached];
  },
});
