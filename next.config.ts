import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // cacheComponents/partialPrefetching are off: this app is driven by auth(),
  // cookies and searchParams on nearly every route, so standard dynamic
  // rendering is simpler and more predictable than opting every page into
  // Suspense boundaries for the new caching model.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
