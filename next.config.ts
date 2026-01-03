import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Image optimization for better performance
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days cache
  },
  
  // Enable experimental features for faster performance
  experimental: {
    optimizeCss: true,
  },
  
  // Compression
  compress: true,
  
  // Power faster builds
  poweredByHeader: false,
};

export default nextConfig;
