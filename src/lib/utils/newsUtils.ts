/**
 * News Utility Functions
 */

import type {
  News,
  NewsArticle,
  TrendingNewsItem,
  NewsSection,
} from '@/types/news.types';

/**
 * Format date to readable string
 */
export const formatNewsDate = (dateString: string): string => {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short' });
  const year = date.getFullYear();
  return `${day}, ${month} ${year}`;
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
    date: formatNewsDate(news.date),
    image: news.hero_image || '/placeholder-news.png',
    url: news.url,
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
    url: news.url,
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
      useCreatedAt ? a.created_at || a.date : a.date
    ).getTime();

    const dateB = new Date(
      useCreatedAt ? b.created_at || b.date : b.date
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
  const sorted = sortNewsByDate(published, true);

  // Trending
  const trending = sorted.filter((news) => news.is_trending);

  // Use ALL for grid
  const allNews = sorted;

  // Transform
  const trendingItems = transformNewsListToTrending(trending).slice(0, 5);
  const leftColumn = transformNewsListToArticles(allNews.slice(0, 2));
  const middleColumn = transformNewsListToArticles(allNews.slice(2, 4));
  const allFeatured = transformNewsListToArticles(allNews.slice(0, 6));

  return {
    trendingNews: trendingItems,
    leftColumnNews: leftColumn,
    middleColumnNews: middleColumn,
    allFeaturedNews: allFeatured,
  };
};
