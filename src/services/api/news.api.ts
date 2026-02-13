/**
 * News API Service
 * Matches your exact project structure and config
 */

import type { News, NewsBySectionResponse, AllNewsResponse, GetNewsParams, NewsBySubsectionResponse } from '@/types/news.types';
import { getApiUrl } from '../../lib/api/config';

export class NewsApiService {
  private endpoint = '/api/news';

  /**
   * Get all news
   */
  async getAllNews(params?: GetNewsParams): Promise<AllNewsResponse> {
    const queryParams = new URLSearchParams();
    
    if (params?.limit !== undefined) {
      queryParams.append('limit', params.limit.toString());
    }

    if (params?.offset !== undefined) {
      queryParams.append('offset', params.offset.toString());
    }

    if (params?.status) {
      queryParams.append('status', params.status);
    }

    if (params?.trending !== undefined) {
      queryParams.append('trending', params.trending.toString());
    }

    const url = queryParams.toString() 
      ? `${getApiUrl(this.endpoint)}?${queryParams}` 
      : getApiUrl(this.endpoint);

    console.log('🌐 Fetching all news');
    console.log('📍 URL:', url);
    console.log('📋 Params:', params);

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      });

      if (!response.ok) {
        console.error('❌ Response status:', response.status);
        console.error('❌ Response text:', response.statusText);
        throw new Error(`Failed to fetch news: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      console.log('✅ News fetched successfully:', data.count, 'articles');
      
      return data;
    } catch (error) {
      console.error('❌ Error fetching news:', error);
      throw error;
    }
  }

  /**
   * Get news by section ID
   */
  async getNewsBySection(
    sectionId: number, 
    params?: GetNewsParams
  ): Promise<NewsBySectionResponse> {
    const queryParams = new URLSearchParams();
    
    if (params?.limit !== undefined) {
      queryParams.append('limit', params.limit.toString());
    }

    if (params?.offset !== undefined) {
      queryParams.append('offset', params.offset.toString());
    }

    // Build URL properly
    const baseEndpoint = `${this.endpoint}/section/${sectionId}`;
    const url = queryParams.toString() 
      ? `${getApiUrl(baseEndpoint)}?${queryParams}` 
      : getApiUrl(baseEndpoint);

    console.log('🌐 Fetching news by section');
    console.log('📍 Section ID:', sectionId);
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
        console.error('❌ Response status:', response.status);
        console.error('❌ Response text:', response.statusText);
        throw new Error(`Failed to fetch news by section: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      console.log('✅ News fetched for section:', data.section?.name, '-', data.count, 'articles');
      
      return data;
    } catch (error) {
      console.error('❌ Error fetching news by section:', error);
      throw error;
    }
  }

  async getNewsBySubsection(
    subsectionId: number,
    params?: GetNewsParams
  ): Promise<NewsBySubsectionResponse> {
    try {
      const queryParams = new URLSearchParams();
      
      if (params?.limit) queryParams.append('limit', params.limit.toString());
      if (params?.offset) queryParams.append('offset', params.offset.toString());
      if (params?.status) queryParams.append('status', params.status);

      const url = getApiUrl(
        `${this.endpoint}/subsection/${subsectionId}?${queryParams.toString()}`
      );
      
      console.log('🔍 Fetching news by subsection');
      console.log('📍 Subsection ID:', subsectionId);
      console.log('📍 URL:', url);

      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      console.log('✅ News fetched for subsection:', data.subsection.name, '-', data.news.length, 'articles');
      
      return data;
    } catch (error) {
      console.error('❌ Error fetching news by subsection:', error);
      throw error;
    }
  }
  /**
   * Get single news article by slug
   */
  async getNewsBySlug(slug: string): Promise<News> {
    const url = getApiUrl(`${this.endpoint}/slug/${slug}`);

    console.log('🌐 Fetching news article');
    console.log('📍 Slug:', slug);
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
        console.error('❌ Response status:', response.status);
        throw new Error(`Failed to fetch news article: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      console.log('✅ News article fetched:', data.title);
      
      return data;
    } catch (error) {
      console.error('❌ Error fetching news article:', error);
      throw error;
    }
  }

  /**
   * Get published news only
   */
  async getPublishedNews(params?: Omit<GetNewsParams, 'status'>): Promise<AllNewsResponse> {
    return this.getAllNews({ ...params, status: 'published' });
  }

    /**
   * Get latest news sorted by created_at DESC
   */
  async getLatestNews(limit: number): Promise<AllNewsResponse> {
    const queryParams = new URLSearchParams();
    queryParams.append('limit', limit.toString());
    queryParams.append('status', 'published');

    // Using main endpoint with query params
    const url = `${getApiUrl(this.endpoint)}?${queryParams.toString()}`;

    console.log('🆕 Fetching latest news');
    console.log('📍 URL:', url);
    console.log('📍 Limit:', limit);

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      });

      if (!response.ok) {
        console.error('❌ Latest news response status:', response.status);
        throw new Error(
          `Failed to fetch latest news: ${response.status} ${response.statusText}`
        );
      }

      const data = await response.json();

      console.log('✅ Latest news fetched:', data.count, 'articles');
      console.log(
        '📰 Latest articles:',
        data.news?.slice(0, 3).map((item: any) => ({
          id: item.id,
          title: item.title,
          created_at: item.created_at,
        }))
      );

      return data;
    } catch (error) {
      console.error('❌ Error fetching latest news:', error);
      throw error;
    }
  }

  /**
   * Get trending news - FIXED to use correct endpoint
   */
  async getTrendingNews(limit = 5, slug?: string): Promise<AllNewsResponse> {
  const queryParams = new URLSearchParams();
  queryParams.append('limit', limit.toString());

  if (slug) {
    queryParams.append('slug', slug);
  }

  const url = `${getApiUrl(`${this.endpoint}/trending`)}?${queryParams.toString()}`;

  const response = await fetch(url, {
    method: 'GET',
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch trending news');
  }

  return response.json();
}

  
  async getLatestNewsBySectionSlug(
  sectionSlug: string,
  limit: number = 3
): Promise<AllNewsResponse> {
  const queryParams = new URLSearchParams();
  queryParams.append("section_slug", sectionSlug);
  queryParams.append("limit", limit.toString());

  const url = `${getApiUrl(`${this.endpoint}/latest`)}?${queryParams.toString()}`;

  console.log("🆕 Fetching latest news by section slug");
  console.log("📍 URL:", url);

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch latest news");
  }

  return response.json();
}

}
  
// Export singleton instance
export const newsApi = new NewsApiService();