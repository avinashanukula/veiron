import type { NextConfig } from 'next';

// Static export for Cloudflare Pages (build output: ./out).
// Security/cache headers live in public/_headers because next.config headers()
// are not applied to a static export.
const config: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  poweredByHeader: false,
};

export default config;
