import type { NextConfig } from "next";

// "npm run build:static" makes the read-only copy of the app that we publish on GitHub Pages.
// You do not need it for your challenge.
const isStaticCopy = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  ...(isStaticCopy ? { output: "export" as const, trailingSlash: true } : {}),
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
