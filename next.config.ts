import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    // ✅ Hard-disable Node-only deps so Webpack won't try to bundle them
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      canvas: false,  // <— stop resolving 'canvas'
    };

    // keep fallbacks off too (belt & suspenders)
    config.resolve.fallback = {
      ...(config.resolve.fallback || {}),
      fs: false,
      path: false,
    };

    return config;
  },
};

export default nextConfig;
