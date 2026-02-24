/**
 * Search API Service (Axios Version)
 * Path: website/services/api/search.api.ts
 */

import axiosInstance from "@/lib/api/axios";
import type { News } from "@/types/news.types";

export interface SearchParams {
  q: string;
  limit?: number;
  offset?: number;
  news_type?: "text" | "video" | "web_story";
  status?: "published" | "draft" | "submitted";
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
  private endpoint = "/api/news/search";

  /**
   * Search news articles
   */
  async search(params: SearchParams): Promise<SearchResponse> {
    try {
      const finalParams = {
        ...params,
        q: params.q.trim(),
        status: params.status ?? "published", // default to published
      };


      const response = await axiosInstance.get(this.endpoint, {
        params: finalParams,
      });


      return response.data;
    } catch (error: any) {
      throw error;
    }
  }

  /**
   * Search by type (convenience methods)
   */
  async searchNews(
    query: string,
    limit: number = 20
  ): Promise<SearchResponse> {
    return this.search({
      q: query,
      limit,
      status: "published",
    });
  }

  async searchVideos(
    query: string,
    limit: number = 20
  ): Promise<SearchResponse> {
    return this.search({
      q: query,
      news_type: "video",
      limit,
      status: "published",
    });
  }

  async searchWebStories(
    query: string,
    limit: number = 20
  ): Promise<SearchResponse> {
    return this.search({
      q: query,
      news_type: "web_story",
      limit,
      status: "published",
    });
  }
}

// Export singleton instance
export const searchApi = new SearchApiService();
