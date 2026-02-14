import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  distDir: 'bhuraro-build',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
