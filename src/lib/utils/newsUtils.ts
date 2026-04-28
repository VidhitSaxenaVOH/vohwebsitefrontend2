/**
 * News Utility Functions
 */

import type {
  News,
  NewsArticle,
  TrendingNewsItem,
  NewsSection,
} from '@/types/news.types';
import { getRelativeUrl, buildArticleUrl } from './newsTransform';

/**
 * Format date to readable string
 */
export const formatNewsDateTime = (dateString: string): string => {
  return new Date(dateString).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};


/**
 * Resolve category name + slug
 * Priority:
 * 1) Subsection
 * 2) Section
 * 3) Fallback -> News
 */
export const getNewsCategoryAndSlug = (
  sections: NewsSection[],
  subsections?: { name: string; slug: string }[]
) => {
  if (subsections && subsections.length > 0) {
    return {
      name: subsections[0].name,
      slug: subsections[0].slug,
    };
  }

  if (sections.length > 0) {
    return {
      name: sections[0].name,
      slug: sections[0].slug,
    };
  }

  return {
    name: 'News',
    slug: 'news',
  };
};

/**
 * Transform API News -> NewsArticle
 */
export const transformToNewsArticle = (news: News): NewsArticle => {
  const categoryData = getNewsCategoryAndSlug(
    news.sections,
    news.subsections
  );

  return {
    id: news.id,
    title: news.title,
    category: categoryData.name,
    date: news.published_at || news.date,
    image: news.hero_image || '/placeholder-news.png',
    url: buildArticleUrl(news),
    content_tag: news.content_tag || null,
  };
};

/**
 * Transform API News -> TrendingNewsItem
 */
export const transformToTrendingItem = (news: News): TrendingNewsItem => {
  const categoryData = getNewsCategoryAndSlug(
    news.sections,
    news.subsections
  );

  return {
    id: news.id,
    title: news.title,
    category: categoryData.name,
    image: news.hero_image || '/placeholder-news.png',
    url: buildArticleUrl(news),
  };
};

/**
 * Filter published news
 */
export const filterPublishedNews = (newsList: News[]): News[] => {
  return newsList.filter((news) => news.status === 'published');
};

/**
 * Sort news by date (newest first)
 */
export const sortNewsByDate = (
  newsList: News[],
  useCreatedAt: boolean = false
): News[] => {
  return [...newsList].sort((a, b) => {
    const dateA = new Date(
      useCreatedAt ? a.created_at || a.date : a.published_at || a.date
    ).getTime();

    const dateB = new Date(
      useCreatedAt ? b.created_at || b.date : b.published_at || b.date
    ).getTime();

    return dateB - dateA;
  });
};

/**
 * Separate trending and non-trending news
 */
export const separateTrendingNews = (newsList: News[]) => {
  const trending = newsList.filter((news) => news.is_trending);
  const nonTrending = newsList.filter((news) => !news.is_trending);

  return { trending, nonTrending };
};

/**
 * Get fallback image if hero_image is null
 */
export const getNewsImage = (
  news: News,
  fallback: string = '/placeholder-news.png'
): string => {
  return news.hero_image || fallback;
};

/**
 * Transform news list to article cards
 */
export const transformNewsListToArticles = (
  newsList: News[]
): NewsArticle[] => {
  return newsList.map(transformToNewsArticle);
};

/**
 * Transform news list to trending items
 */
export const transformNewsListToTrending = (
  newsList: News[]
): TrendingNewsItem[] => {
  return newsList.map(transformToTrendingItem);
};

/**
 * Prepare news for grid display
 * Trending news ALSO appears in grid
 */
export const prepareNewsForGrid = (newsList: News[]) => {
  // Filter + sort
  const published = filterPublishedNews(newsList);
  const sorted = sortNewsByDate(published, false); // sort by published_at

  // Trending
  const trending = sorted.filter((news) => news.is_trending);

  // Use ALL for grid
  const allNews = sorted;

  // Transform
  const trendingItems = transformNewsListToTrending(trending).slice(0, 5);

  // Rearranged layout:
  // - Latest (index 0) → Middle column center (large card)
  // - 2nd latest (index 1) → Left column top
  // - 3rd latest (index 2) → Left column bottom
  // - 4th latest (index 3) → Middle column small card
  const leftColumn = transformNewsListToArticles(allNews.slice(1, 3)); // 2nd & 3rd latest
  const middleColumn = allNews.length >= 4
    ? [transformToNewsArticle(allNews[0]), transformToNewsArticle(allNews[3])] // 1st & 4th latest
    : transformNewsListToArticles(allNews.slice(0, 2)); // fallback if less than 4 articles
  const allFeatured = transformNewsListToArticles(allNews.slice(0, 6));

  return {
    trendingNews: trendingItems,
    leftColumnNews: leftColumn,
    middleColumnNews: middleColumn,
    allFeaturedNews: allFeatured,
  };
};
