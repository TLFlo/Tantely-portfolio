import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // ✅ Autorise next/image à charger les images depuis Supabase Storage
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "stlodwnrshlbtrgdrbkx.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

// next.config.js

export default nextConfig;