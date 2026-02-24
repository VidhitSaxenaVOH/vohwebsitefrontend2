/**
 * useNews Hook
 * Custom hook for fetching news data
 */

'use client';

import { useState, useEffect } from 'react';
import { newsApi } from '@/services/api/news.api';
import type { News, GetNewsParams } from '@/types/news.types';

interface UseNewsReturn {
  news: News[];
  total: number;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

interface UseNewsBySectionReturn extends UseNewsReturn {
  sectionName: string;
}

/**
 * Hook to fetch all news
 */
export const useNews = (params?: GetNewsParams): UseNewsReturn => {
  const [news, setNews] = useState<News[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await newsApi.getAllNews(params);
      setNews(response.news);
      setTotal(response.total);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch news';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.limit, params?.offset, params?.status, params?.trending]);

  return {
    news,
    total,
    loading,
    error,
    refetch: fetchNews,
  };
};

/**
 * Hook to fetch published news only
 */
export const usePublishedNews = (limit?: number): UseNewsReturn => {
  return useNews({ status: 'published', limit });
};

/**
 * Hook to fetch trending news
 */
export const useTrendingNews = (limit: number = 5): UseNewsReturn => {
  return useNews({ 
    trending: true, 
    status: 'published', 
    limit 
  });
};

/**
 * Hook to fetch news by section
 */
export const useNewsBySection = (
  sectionId: number | null,
  params?: GetNewsParams
): UseNewsBySectionReturn => {
  const [news, setNews] = useState<News[]>([]);
  const [total, setTotal] = useState(0);
  const [sectionName, setSectionName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNews = async () => {
    if (!sectionId) {
      setNews([]);
      setTotal(0);
      setSectionName('');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await newsApi.getNewsBySection(sectionId, params);
      setNews(response.news);
      setTotal(response.total);
      setSectionName(response.section.name);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch news by section';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionId, params?.limit, params?.offset]);

  return {
    news,
    total,
    sectionName,
    loading,
    error,
    refetch: fetchNews,
  };
};