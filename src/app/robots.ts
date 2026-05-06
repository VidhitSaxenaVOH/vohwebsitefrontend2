import type { MetadataRoute } from 'next';

const BASE_URL = 'https://vohnetwork.com';

// Private route prefixes — add new private routes here when they are created.
const DISALLOWED_PATHS = [
  '/api/',
  '/_next/',
  '/login',
  '/sign-up',
  '/forms/',
  '/thank-you',
  '/admin/',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
