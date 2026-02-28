import type { NextConfig } from "next";

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,

  async redirects() {
    return [
      {
        source: '/events',
        destination: 'https://events.vohnetwork.com',
        permanent: false,
      },
      {
        source: '/events/:path*',
        destination: 'https://events.vohnetwork.com/:path*',
        permanent: false,
      },
    ];
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 86400,
    remotePatterns: [
      { protocol: 'https', hostname: 'event.vohnetwork.com' },
      { protocol: 'https', hostname: 'voh-buckets.s3.ap-south-1.amazonaws.com' },
      { protocol: 'https', hostname: 'voh-buckets.s3.amazonaws.com' },
      { protocol: 'https', hostname: 'images.assettype.com', port: '', pathname: '/**' },
      { protocol: 'https', hostname: 'media.assettype.com', port: '', pathname: '/**' },
    ],
  },
};

export default nextConfig;
