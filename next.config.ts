import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Pages에 그대로 올릴 수 있도록 정적 사이트(out 폴더)로 빌드
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
