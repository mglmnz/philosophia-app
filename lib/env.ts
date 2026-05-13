import { z } from "zod";

const bypass = process.env.DEV_BYPASS === "1";

const baseSchema = z.object({
  ANTHROPIC_API_KEY: z.string().min(1),
  TURNSTILE_SECRET: bypass ? z.string().default("dev-bypass") : z.string().min(1),
  TURNSTILE_SITE_KEY: z.string().min(1).optional(),
  UPSTASH_REDIS_REST_URL: bypass ? z.string().default("https://dev.bypass") : z.url(),
  UPSTASH_REDIS_REST_TOKEN: bypass ? z.string().default("dev-bypass") : z.string().min(1),
  DAILY_TOKEN_BUDGET_PER_IP: z.coerce.number().default(50_000),
  MAX_REQUESTS_PER_10MIN: z.coerce.number().default(20),
  DEV_BYPASS: z.string().optional(),
});

type Env = z.infer<typeof baseSchema> & { DEV_BYPASS_ON: boolean };

let cached: Env | null = null;
export const env = new Proxy({} as Env, {
  get(_t, key: string) {
    if (!cached) {
      const parsed = baseSchema.parse(process.env);
      cached = { ...parsed, DEV_BYPASS_ON: parsed.DEV_BYPASS === "1" };
    }
    return cached[key as keyof Env];
  },
});
