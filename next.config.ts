import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // AVIF first (smaller on every modern browser), WebP as the fallback.
  images: { formats: ["image/avif", "image/webp"] },
  // Tailwind is compiled through PostCSS (postcss.config.mjs), as the Next.js
  // docs recommend. The previous @tailwindcss/turbopack loader rule served
  // stale CSS in dev: edits to globals.css never reached the browser.
};

export default nextConfig;
