import type { NextConfig } from "next";

// Static export: every page is prerendered and served as files from Cloudflare.
const nextConfig: NextConfig = {
  output: "export",
  // No image server on static hosting; photos in /public are pre-compressed WebP instead.
  images: { unoptimized: true },
};

export default nextConfig;
