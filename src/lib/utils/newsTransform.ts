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
  url: string;      // ✅ Full URL from backend (lowercase)
}

/**
 * Format date to match existing format: "06, Nov 2025"
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short' });
  const year = date.getFullYear();
  return `${day}, ${month} ${year}`;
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
 * Transform API News to NewsItem for components
 * @param item - News item from API
 * @param categoryName - Optional category name to override (for subsection pages)
 */
export const transformToNewsItem = (item: News, categoryName?: string): NewsItem => {
  // Use backend URL if available, otherwise build it with lowercase slugs
  const url = item.url || `/news/${getCategorySlug(item)}/${item.slug}`;
  
  return {
    id: item.id,
    title: item.title,
    category: categoryName || getCategory(item), // Display name: "Diagnostics"
    date: formatDate(item.date),
    image: item.hero_image || '/placeholder-news.png',
    url: url  // ✅ Backend URL with lowercase slugs
  };
};

/**
 * Transform array of News to NewsItem array
 * @param news - Array of news from API
 * @param categoryName - Optional category name to use for all items (for subsection pages)
 */
export const transformNewsArray = (news: News[], categoryName?: string): NewsItem[] => {
  return news.map(item => transformToNewsItem(item, categoryName));
};