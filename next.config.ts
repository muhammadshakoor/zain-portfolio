import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build to plain HTML/CSS/JS in the "out" folder, so the site can be hosted anywhere
  // (Vercel, Netlify, GitHub Pages or ordinary web hosting).
  output: "export",
  // /services/ebay-account-management/ is saved as .../index.html, which every host serves correctly
  trailingSlash: true,
  // No image server in a static export
  images: { unoptimized: true },
  turbopack: {
    // This folder is the project root (there is another package-lock.json higher up on this PC)
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
