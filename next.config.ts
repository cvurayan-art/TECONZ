import type { NextConfig } from "next";

const REVALIDATABLE_ASSET_CACHE =
  "public, max-age=86400, stale-while-revalidate=604800";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/portfolio/:path*",
        headers: [
          { key: "Cache-Control", value: REVALIDATABLE_ASSET_CACHE },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: REVALIDATABLE_ASSET_CACHE },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [
          { key: "Cache-Control", value: REVALIDATABLE_ASSET_CACHE },
        ],
      },
    ];
  },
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
