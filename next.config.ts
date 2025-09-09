// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  webpack: (config, { isServer }) => {
    // Ensure objects exist
    config.resolve = config.resolve ?? {};

    // Use the browser ESM build of pdfjs everywhere
    config.resolve.alias = {
      ...(config.resolve.alias ?? {}),
      'pdfjs-dist/build/pdf': 'pdfjs-dist/build/pdf.mjs',
      'pdfjs-dist': 'pdfjs-dist/build/pdf.mjs',
    };

    // Don’t try to bundle Node-only modules
    config.resolve.fallback = {
      ...(config.resolve.fallback ?? {}),
      canvas: false,
      fs: false,
      path: false,
    };

    // On the server, never try to include `canvas`
    if (isServer) {
      config.externals = config.externals ?? [];
      config.externals.push('canvas');
    }

    return config;
  },

  // Keep Webpack (avoid Turbo issues with pdfjs)
  
};

export default nextConfig;
