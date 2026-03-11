/**
 * Data transformation utilities for category page
 * Transforms API News type to component NewsItem type
 */

import type { News } from '@/types/news.types';

// The type your components expect
export interface NewsItem {
  id: number;
  title: string;
  category: string;  // Display name (can be "Diagnostics")
  date: string;
  image: string;
  url: string;      // ✅ Relative URL path (e.g. /news/pharma/slug)
}

/**
 * Extract relative URL path from absolute URLs.
 * The backend stores URLs like "http://localhost:3000/news/pharma/slug".
 * This strips the domain so Next.js <Link> works in all environments.
 */
export const getRelativeUrl = (url: string | null | undefined): string | null => {
  if (!url) return null;
  try {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      const parsed = new URL(url);
      return parsed.pathname;
    }
    return url;
  } catch {
    return url;
  }
};



/**
 * Get category name from sections array (for display)
 */
export const getCategory = (item: News): string => {
  // Priority 1: Check subsections first
  if (item.subsections && item.subsections.length > 0) {
    return item.subsections[0].name;  // Display name: "Diagnostics"
  }
  
  // Priority 2: Fall back to section name
  if (item.sections && item.sections.length > 0) {
    return item.sections[0].name;  // Display name: "News"
  }
  
  // Priority 3: Final fallback
  return 'News';
};

/**
 * Get category slug from sections array (for URL building if needed)
 */
export const getCategorySlug = (item: News): string => {
  // Priority 1: Check subsections first
  if (item.subsections && item.subsections.length > 0) {
    return item.subsections[0].slug;  // URL slug: "diagnostics"
  }
  
  // Priority 2: Fall back to section slug
  if (item.sections && item.sections.length > 0) {
    return item.sections[0].slug;  // URL slug: "news"
  }
  
  // Priority 3: Final fallback
  return 'news';
};

/**
 * Build a routable article URL.
 * Backend stores 2-segment URLs for articles with no subsection (e.g. /voh-exclusives/slug).
 * These don't match any [section]/[category]/[slug] route, so we always ensure 3 segments.
 */
export const buildArticleUrl = (item: News): string => {
  const relativeUrl = getRelativeUrl(item.url);
  const segments = relativeUrl?.split('/').filter(Boolean) ?? [];
  if (segments.length >= 3) return relativeUrl!;
  const sectionSlug = item.sections[0]?.slug ?? 'news';
  return `/${sectionSlug}/${getCategorySlug(item)}/${item.slug}`;
};

/**
 * Transform API News to NewsItem for components
 * @param item - News item from API
 * @param categoryName - Optional category name to override (for subsection pages)
 */
export const transformToNewsItem = (item: News, categoryName?: string): NewsItem => {
  const url = buildArticleUrl(item);
  
  return {
    id: item.id,
    title: item.title,
    category: categoryName || getCategory(item), // Display name: "Diagnostics"
    date: item.published_at || item.date,
    image: item.hero_image || '/placeholder-news.png',
    url: url  // ✅ Backend URL with lowercase slugs
  };
};

/**
 * Transform array of News to NewsItem array
 * @param news - Array of news from API
 * @param categoryName - Optional category name to use for all items (for subsection pages)
 */
export const transformNewsArray = (news: News[] | null | undefined, categoryName?: string): NewsItem[] => {
  return (news ?? []).map(item => transformToNewsItem(item, categoryName));
};