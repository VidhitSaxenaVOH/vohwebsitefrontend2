import type { MetadataRoute } from 'next';
import type { News, AllNewsResponse } from '@/types/news.types';
import type { Event, EventsResponse } from '@/types/event.types';

const BASE_URL = 'https://vohnetwork.com';
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? '';

export const revalidate = 3600; // Regenerate sitemap every hour

// Backend section slug → frontend URL prefix.
// Add a new entry here whenever a new content section is introduced in the CMS.
const SECTION_ROUTE_MAP: Record<string, string> = {
  news: '/news',
  podcast: '/podcast',
  'voh-tv': '/voh-tv',
  'voh-exclusives': '/voh-exclusives',
};

// Static / listing pages — add new public pages here when they are created.
const STATIC_ROUTES: MetadataRoute.Sitemap = [
  { url: BASE_URL,                                       changeFrequency: 'daily',   priority: 1.0 },
  { url: `${BASE_URL}/news`,                             changeFrequency: 'daily',   priority: 0.9 },
  { url: `${BASE_URL}/events`,                           changeFrequency: 'weekly',  priority: 0.8 },
  { url: `${BASE_URL}/podcast`,                          changeFrequency: 'weekly',  priority: 0.8 },
  { url: `${BASE_URL}/podcast/bold-voices`,              changeFrequency: 'weekly',  priority: 0.6 },
  { url: `${BASE_URL}/podcast/the-big-idea`,             changeFrequency: 'weekly',  priority: 0.6 },
  { url: `${BASE_URL}/podcast/compassionate-voices`,     changeFrequency: 'weekly',  priority: 0.6 },
  { url: `${BASE_URL}/podcast/voice-of-change`,          changeFrequency: 'weekly',  priority: 0.6 },
  { url: `${BASE_URL}/podcast/voices-of-cardiology`,     changeFrequency: 'weekly',  priority: 0.6 },
  { url: `${BASE_URL}/voh-tv`,                           changeFrequency: 'weekly',  priority: 0.7 },
  { url: `${BASE_URL}/voh-tv/daily-broadcast`,           changeFrequency: 'weekly',  priority: 0.6 },
  { url: `${BASE_URL}/voh-tv/expert-speaks`,             changeFrequency: 'weekly',  priority: 0.6 },
  { url: `${BASE_URL}/voh-exclusives`,                   changeFrequency: 'weekly',  priority: 0.7 },
  { url: `${BASE_URL}/voh-exclusives/brand-in-focus`,    changeFrequency: 'weekly',  priority: 0.6 },
  { url: `${BASE_URL}/voh-exclusives/editorials`,        changeFrequency: 'weekly',  priority: 0.6 },
  { url: `${BASE_URL}/voh-exclusives/idea-leader`,       changeFrequency: 'weekly',  priority: 0.6 },
  { url: `${BASE_URL}/voh-exclusives/insights`,          changeFrequency: 'weekly',  priority: 0.6 },
  { url: `${BASE_URL}/voh-exclusives/knowledge-hub`,     changeFrequency: 'weekly',  priority: 0.6 },
  { url: `${BASE_URL}/voh-exclusives/listicles`,         changeFrequency: 'weekly',  priority: 0.6 },
  { url: `${BASE_URL}/web-stories`,                      changeFrequency: 'daily',   priority: 0.7 },
  { url: `${BASE_URL}/about-us`,                         changeFrequency: 'monthly', priority: 0.5 },
  { url: `${BASE_URL}/careers`,                          changeFrequency: 'monthly', priority: 0.6 },
  { url: `${BASE_URL}/contact-us`,                       changeFrequency: 'monthly', priority: 0.5 },
  { url: `${BASE_URL}/submit-your-story`,                changeFrequency: 'monthly', priority: 0.5 },
  { url: `${BASE_URL}/ai-editorial-policy`,              changeFrequency: 'monthly', priority: 0.4 },
  { url: `${BASE_URL}/ethics`,                           changeFrequency: 'monthly', priority: 0.4 },
  { url: `${BASE_URL}/privacy-policy`,                   changeFrequency: 'monthly', priority: 0.3 },
  { url: `${BASE_URL}/refund-policy`,                    changeFrequency: 'monthly', priority: 0.3 },
  { url: `${BASE_URL}/terms-and-conditions`,             changeFrequency: 'monthly', priority: 0.3 },
];

function buildArticleUrl(article: News): string | null {
  const section = article.sections?.[0];
  if (!section) return null;
  const prefix = SECTION_ROUTE_MAP[section.slug];
  if (!prefix) return null;
  const category = article.subsections?.[0]?.slug ?? section.slug;
  return `${BASE_URL}${prefix}/${category}/${article.slug}`;
}

async function fetchAllPublishedNews(): Promise<News[]> {
  if (!API_URL) return [];
  try {
    const res = await fetch(`${API_URL}/api/news?status=published&limit=5000`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data: AllNewsResponse = await res.json();
    return data.news ?? [];
  } catch {
    return [];
  }
}

async function fetchAllEvents(): Promise<Event[]> {
  if (!API_URL) return [];
  try {
    const res = await fetch(`${API_URL}/api/events?limit=1000`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data: EventsResponse = await res.json();
    return data.events ?? [];
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [news, events] = await Promise.all([
    fetchAllPublishedNews(),
    fetchAllEvents(),
  ]);

  const articleRoutes: MetadataRoute.Sitemap = news
    .filter(a => a.news_type !== 'web_story')
    .flatMap(article => {
      const url = buildArticleUrl(article);
      if (!url) return [];
      return [{
        url,
        lastModified: new Date(article.updated_at),
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      }];
    });

  const eventRoutes: MetadataRoute.Sitemap = events.map(event => ({
    url: `${BASE_URL}/events/${event.id}`,
    lastModified: new Date(event.updated_at),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...STATIC_ROUTES, ...articleRoutes, ...eventRoutes];
}
