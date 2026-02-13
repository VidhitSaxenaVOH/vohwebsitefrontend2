/**
 * Search API Service
 * Path: website/services/api/search.api.ts
 */

import { getApiUrl } from '@/lib/api/config';
import type { News } from '@/types/news.types';

export interface SearchParams {
  q: string;
  limit?: number;
  offset?: number;
  news_type?: 'text' | 'video' | 'web_story';
  status?: 'published' | 'draft' | 'submitted';
}

export interface SearchResponse {
  results: News[];
  total: number;
  query: string;
  limit: number;
  offset: number;
  page: number;
  totalPages: number;
}

export class SearchApiService {
  private endpoint = '/api/news/search';

  /**
   * Search news articles
   */
  async search(params: SearchParams): Promise<SearchResponse> {
    const queryParams = new URLSearchParams();

    // Required parameter
    queryParams.append('q', params.q.trim());

    // Optional parameters
    if (params.limit !== undefined) {
      queryParams.append('limit', params.limit.toString());
    }

    if (params.offset !== undefined) {
      queryParams.append('offset', params.offset.toString());
    }

    if (params.news_type) {
      queryParams.append('news_type', params.news_type);
    }

    if (params.status) {
      queryParams.append('status', params.status);
    } else {
      queryParams.append('status', 'published'); // Default to published
    }

    const url = `${getApiUrl(this.endpoint)}?${queryParams.toString()}`;

    console.log('🔍 Searching:', params.q);
    console.log('📍 URL:', url);

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('❌ Search failed:', errorData.message);
        throw new Error(errorData.message || 'Failed to search');
      }

      const data = await response.json();
      console.log('✅ Search results:', data.results.length, 'of', data.total);

      return data;

    } catch (error) {
      console.error('❌ Search error:', error);
      throw error;
    }
  }

  /**
   * Search by type (convenience methods)
   */
  async searchNews(query: string, limit: number = 20): Promise<SearchResponse> {
    return this.search({
      q: query,
      limit,
      status: 'published',
    });
  }

  async searchVideos(query: string, limit: number = 20): Promise<SearchResponse> {
    return this.search({
      q: query,
      news_type: 'video',
      limit,
      status: 'published',
    });
  }

  async searchWebStories(query: string, limit: number = 20): Promise<SearchResponse> {
    return this.search({
      q: query,
      news_type: 'web_story',
      limit,
      status: 'published',
    });
  }
}

// Export singleton instance
export const searchApi = new SearchApiService();