/**
 * News API Service (Axios Version)
 * Uses centralized axios instance
 */

import type {
  News,
  NewsBySectionResponse,
  AllNewsResponse,
  GetNewsParams,
  NewsBySubsectionResponse,
} from "@/types/news.types";

import axiosInstance from "@/lib/api/axios";

export class NewsApiService {
  private endpoint = "/api/news";

  /**
   * Get all news
   */
  async getAllNews(params?: GetNewsParams): Promise<AllNewsResponse> {
    try {
      const response = await axiosInstance.get(this.endpoint, { params });
      return response.data;
    } catch (error: unknown) {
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
    try {
      const response = await axiosInstance.get(
        `${this.endpoint}/section/${sectionId}`,
        { params }
      );
      return response.data;
    } catch (error: unknown) {
      throw error;
    }
  }

  /**
   * Get news by subsection ID
   */
  async getNewsBySubsection(
    subsectionId: number,
    params?: GetNewsParams
  ): Promise<NewsBySubsectionResponse> {
    try {
      const response = await axiosInstance.get(
        `${this.endpoint}/subsection/${subsectionId}`,
        { params }
      );
      return response.data;
    } catch (error: unknown) {
      throw error;
    }
  }

  /**
   * Get single news article by slug
   */
  async getNewsBySlug(slug: string): Promise<News> {
    try {
      const response = await axiosInstance.get(
        `${this.endpoint}/slug/${slug}`
      );
      return response.data;
    } catch (error: unknown) {
      throw error;
    }
  }

  /**
   * Get published news only
   */
  async getPublishedNews(
    params?: Omit<GetNewsParams, "status">
  ): Promise<AllNewsResponse> {
    return this.getAllNews({ ...params, status: "published" });
  }

  /**
   * Get latest news
   */
  async getLatestNews(limit: number): Promise<AllNewsResponse> {
    try {
      const response = await axiosInstance.get(this.endpoint, {
        params: { limit, status: "published" },
      });
      return response.data;
    } catch (error: unknown) {
      throw error;
    }
  }

  /**
   * Get trending news
   */
  async getTrendingNews(limit = 5, slug?: string): Promise<AllNewsResponse> {
    try {
      const response = await axiosInstance.get(`${this.endpoint}/trending`, {
        params: { limit, slug },
      });
      return response.data;
    } catch (error: unknown) {
      throw error;
    }
  }

  /**
   * Get web stories
   */
  async getWebStories(params?: { status?: string; limit?: number; offset?: number }): Promise<{
    total: number;
    count: number;
    limit: number;
    offset: number;
    web_stories: News[];
  }> {
    try {
      const response = await axiosInstance.get(`${this.endpoint}/web-stories`, { params });
      return response.data;
    } catch (error: unknown) {
      throw error;
    }
  }

  /**
   * Get news by author
   */
  async getNewsByAuthor(params: {
    author_id?: string;
    author_name?: string;
    news_type?: string;
    status?: string;
    limit?: number;
    offset?: number;
  }): Promise<{
    total: number;
    count: number;
    limit: number;
    offset: number;
    filter: object;
    news: News[];
  }> {
    try {
      const response = await axiosInstance.get(`${this.endpoint}/by-author`, { params });
      return response.data;
    } catch (error: unknown) {
      throw error;
    }
  }

  /**
   * Get latest news by section slug
   */
  async getLatestNewsBySectionSlug(
    sectionSlug: string,
    limit: number = 3
  ): Promise<AllNewsResponse> {
    try {
      const response = await axiosInstance.get(`${this.endpoint}/latest`, {
        params: { section_slug: sectionSlug, limit },
      });
      return response.data;
    } catch (error: unknown) {
      throw error;
    }
  }
}

// Singleton export
export const newsApi = new NewsApiService();
