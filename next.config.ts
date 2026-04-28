import type { NextConfig } from "next";

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  eslint: { ignoreDuringBuilds: true },

  async redirects() {
    return [
      // /forms/register/{eventId}/{formId} → /forms/register/{eventId}?formId={formId}
      {
        source: '/forms/register/:eventId/:formId',
        destination: '/forms/register/:eventId?formId=:formId',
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
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 3600,
    remotePatterns: [
      { protocol: 'https', hostname: 'event.vohnetwork.com' },
      { protocol: 'https', hostname: 'api.vohnetwork.com' },
      { protocol: 'https', hostname: 'voh-buckets.s3.ap-south-1.amazonaws.com' },
      { protocol: 'https', hostname: 'voh-buckets.s3.amazonaws.com' },
      { protocol: 'https', hostname: 'images.assettype.com', port: '', pathname: '/**' },
      { protocol: 'https', hostname: 'media.assettype.com', port: '', pathname: '/**' },
    ],
  },
};

export default nextConfig;
