import type { NextConfig } from 'next';

const NOINDEX_HEADER = { key: 'X-Robots-Tag', value: 'noindex, nofollow' };

/** Private application routes: never indexed, whatever links point to them. */
const PRIVATE_ROUTES = ['/dashboard', '/builder/:path*', '/login', '/register', '/forgot-password'];

const nextConfig: NextConfig = {
  transpilePackages: ['@resumeflow/shared'],
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  experimental: {
    // Branded 404 for URLs outside every root layout (multiple root layouts: (app) and [lang]).
    globalNotFound: true,
  },
  async headers() {
    return PRIVATE_ROUTES.map((source) => ({ source, headers: [NOINDEX_HEADER] }));
  },
};

export default nextConfig;
