import type { NextConfig } from "next";

// Static export for GitHub Pages. This branch temporarily disables every
// feature that needs a live server (database, auth, Stripe, uploads) — see
// the "pages" branch README note. The full app lives on `main` for Vercel.
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/ebook-website",
  assetPrefix: "/ebook-website/",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
