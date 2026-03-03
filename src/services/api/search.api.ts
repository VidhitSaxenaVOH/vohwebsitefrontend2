/**
 * Search API Service
 * Path: src/services/api/search.api.ts
 */

import axiosInstance from "@/lib/api/axios";
import type { News } from "@/types/news.types";

// ─── Legacy types (keep for backwards compat) ──────────────────────────────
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

// ─── Global search types ───────────────────────────────────────────────────
export interface EventSearchResult {
  id: number;
  name: string;
  event_image: string | null;
  event_date: string;
  location: string;
  tag_name: string | null;
  url: string;         // cta_url if set, else /events/[id]
  is_external: boolean;
}

export interface GlobalSearchResponse {
  news: News[];
  events: EventSearchResult[];
  total: number;
  newsTotal: number;
  query: string;
  limit: number;
  offset: number;
  page: number;
  totalPages: number;
}

// ─── Service ───────────────────────────────────────────────────────────────
export class SearchApiService {
  private newsEndpoint   = "/api/news/search";
  private globalEndpoint = "/api/search";

  /** Legacy — searches news table only */
  async search(params: SearchParams): Promise<SearchResponse> {
    const finalParams = {
      ...params,
      q: params.q.trim(),
      status: params.status ?? "published",
    };
    const response = await axiosInstance.get(this.newsEndpoint, { params: finalParams });
    return response.data;
  }

  /** Legacy convenience */
  async searchNews(query: string, limit = 20): Promise<SearchResponse> {
    return this.search({ q: query, limit, status: "published" });
  }

  /**
   * Global search — searches news (all types/sections) + events table.
   * Returns categorised results ready for SearchPage.
   */
  async globalSearch(
    query: string,
    limit = 40,
    offset = 0
  ): Promise<GlobalSearchResponse> {
    const response = await axiosInstance.get(this.globalEndpoint, {
      params: { q: query.trim(), limit, offset, status: "published" },
    });
    return response.data;
  }
}

export const searchApi = new SearchApiService();
