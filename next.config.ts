import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // AVIF first, WebP fallback: smallest bytes on the wire.
    formats: ["image/avif", "image/webp"],
    // Fewer width variants = fewer optimized copies Vercel has to generate and cache.
    deviceSizes: [640, 828, 1080, 1200, 1920],
    imageSizes: [256, 384],
    qualities: [75],
    // Photos never change at the same URL; cache optimized output for 31 days.
    minimumCacheTTL: 2678400,
  },
  // Old Wix-style URLs keep working after the rename to readable routes.
  async redirects() {
    return [
      { source: "/about-1", destination: "/about", permanent: true },
      { source: "/about-2", destination: "/gym", permanent: true },
      { source: "/classesbooking", destination: "/classes", permanent: true },
      { source: "/contactus", destination: "/contact", permanent: true },
      { source: "/tnc", destination: "/terms", permanent: true },
    ];
  },
};

export default nextConfig;
