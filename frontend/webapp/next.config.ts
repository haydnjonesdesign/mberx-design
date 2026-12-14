import type { NextConfig } from "next";

const nextConfig = (): NextConfig => {
  return {
    // `next dev` needs the normal dev server; production builds emit a static
    // site into out/. Setting output: "export" during development makes every
    // route return 404.
    output: "export",
    // Dev runs at the server root; static builds are hosted in a sub-directory.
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
  };
};

export default nextConfig;
