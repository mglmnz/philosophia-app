import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingIncludes: {
    "/**/*": ["./lib/prompts/source/**/*.md"],
  },
  experimental: { serverActions: { bodySizeLimit: "1mb" } },
};

export default nextConfig;
