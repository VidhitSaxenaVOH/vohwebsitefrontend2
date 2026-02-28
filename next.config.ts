import type { NextConfig } from "next";

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

// Events app URL — no trailing slash
// Local testing: EVENTS_ORIGIN=http://localhost:3001 npm run dev
// Production:    EVENTS_ORIGIN=https://events.vohnetwork.com (or set in .env)
const EVENTS_ORIGIN =
  (process.env.EVENTS_ORIGIN || 'http://localhost:3001').replace(/\/$/, '');

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
  async rewrites() {
    return [
      // Proxy all /events/* routes to the events Next.js app
      {
        source: '/events',
        destination: `${EVENTS_ORIGIN}/events`,
      },
      {
        source: '/events/:path*',
        destination: `${EVENTS_ORIGIN}/events/:path*`,
      },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "event.vohnetwork.com",
      },
      {
        protocol: "https",
        hostname: "voh-buckets.s3.ap-south-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "voh-buckets.s3.amazonaws.com",
      },
      {
        protocol: 'https',
        hostname: 'images.assettype.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'media.assettype.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
