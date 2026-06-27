import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — generates a fully static site in /out
  // Perfect for Netlify Free Hosting (no server, no functions needed)
  output: "export",
  // Disable image optimization for static export (uses plain <img> tags)
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Hide the Next.js dev indicator (the "N" floating icon) from the frontend
  devIndicators: false,
  // Trailing slashes for cleaner static file resolution on Netlify
  trailingSlash: true,
};

export default nextConfig;
