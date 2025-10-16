import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    qualities: [80],
    remotePatterns: [
      new URL(
        `${process.env.SUPABASE_URL}/storage/v1/object/public/cabin-images/**`
      ),
      new URL('https://lh3.googleusercontent.com/a/**'),
    ],
  },
  // output: 'export',

  // Temp for testing
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
