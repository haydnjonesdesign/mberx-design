import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig = (phase: string): NextConfig => ({
  // `next dev` needs the normal dev server; production builds emit a static
  // site into out/. Setting output: "export" during development makes every
  // route return 404.
  output: phase === PHASE_DEVELOPMENT_SERVER ? undefined : "export",
  // Keep the dev server's build directory separate so `pnpm build` cannot
  // break a running `pnpm dev`. Production must keep the default `.next`:
  // with `output: "export"`, any custom distDir becomes the export destination
  // instead of `out/`.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  basePath: "/mberx",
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
});

export default nextConfig;
