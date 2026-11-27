import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@resumeflow/shared'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
