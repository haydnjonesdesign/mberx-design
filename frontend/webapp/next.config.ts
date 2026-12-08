import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig = (phase: string): NextConfig => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    // `next dev` needs the normal dev server; production builds emit a static
    // site into out/. Setting output: "export" during development makes every
    // route return 404.
    output: isDev ? undefined : "export",
    // Dev runs at the server root; static builds are hosted in a sub-directory.
    basePath: isDev ? "" : "/mberx",
    trailingSlash: true,
    images: {
      unoptimized: true,
    },
    experimental: {
      agentFeedback: true,
    },
    // These server features are incompatible with static export.
    cacheComponents: false,
    partialPrefetching: false,
    turbopack: {
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
      },
    },
  };
};

export default nextConfig;
