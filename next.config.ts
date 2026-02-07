import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * ============================================
   * STATIC EXPORT CONFIGURATION
   * ============================================
   * This configuration exports the Next.js app as static HTML/CSS/JS
   * to be hosted on shared hosting (Cloud Startup) with PHP backend
   * ============================================
   */

  // Enable static export
  output: 'export',

  // Disable image optimization (not available in static export)
  images: {
    unoptimized: true,
  },

  // Trailing slashes for better compatibility with PHP hosting
  trailingSlash: true,

  // Base path (leave empty for root, or set if hosting in subdirectory)
  // basePath: '',

  // Disable server-side features
  // Note: API routes (/api/*) will not work in static export
  // We use PHP files in /public/api/ instead
};

export default nextConfig;
