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
      console.log("🌐 Fetching all news", params);

      const response = await axiosInstance.get(this.endpoint, {
        params,
      });

      console.log("✅ News fetched:", response.data.count, "articles");

      return response.data;
    } catch (error: any) {
      console.error("❌ Error fetching news:", error.message);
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
      console.log("🌐 Fetching news by section:", sectionId);

      const response = await axiosInstance.get(
        `${this.endpoint}/section/${sectionId}`,
        { params }
      );

      console.log(
        "✅ Section news fetched:",
        response.data.section?.name,
        "-",
        response.data.count,
        "articles"
      );

      return response.data;
    } catch (error: any) {
      console.error("❌ Error fetching section news:", error.message);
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
      console.log("🔍 Fetching news by subsection:", subsectionId);

      const response = await axiosInstance.get(
        `${this.endpoint}/subsection/${subsectionId}`,
        { params }
      );

      console.log(
        "✅ Subsection news fetched:",
        response.data.subsection?.name,
        "-",
        response.data.news?.length,
        "articles"
      );

      return response.data;
    } catch (error: any) {
      console.error("❌ Error fetching subsection news:", error.message);
      throw error;
    }
  }

  /**
   * Get single news article by slug
   */
  async getNewsBySlug(slug: string): Promise<News> {
    try {
      console.log("🌐 Fetching news by slug:", slug);

      const response = await axiosInstance.get(
        `${this.endpoint}/slug/${slug}`
      );

      console.log("✅ News article fetched:", response.data.title);

      return response.data;
    } catch (error: any) {
      console.error("❌ Error fetching news by slug:", error.message);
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
      console.log("🆕 Fetching latest news:", limit);

      const response = await axiosInstance.get(this.endpoint, {
        params: {
          limit,
          status: "published",
        },
      });

      console.log("✅ Latest news fetched:", response.data.count);

      return response.data;
    } catch (error: any) {
      console.error("❌ Error fetching latest news:", error.message);
      throw error;
    }
  }

  /**
   * Get trending news
   */
  async getTrendingNews(
    limit = 5,
    slug?: string
  ): Promise<AllNewsResponse> {
    try {
      console.log("🔥 Fetching trending news");

      const response = await axiosInstance.get(
        `${this.endpoint}/trending`,
        {
          params: {
            limit,
            slug,
          },
        }
      );

      console.log("✅ Trending news fetched:", response.data.count);

      return response.data;
    } catch (error: any) {
      console.error("❌ Error fetching trending news:", error.message);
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
      console.log("🆕 Fetching latest news by section slug:", sectionSlug);

      const response = await axiosInstance.get(
        `${this.endpoint}/latest`,
        {
          params: {
            section_slug: sectionSlug,
            limit,
          },
        }
      );

      console.log("✅ Latest by slug fetched:", response.data.count);

      return response.data;
    } catch (error: any) {
      console.error("❌ Error fetching latest by slug:", error.message);
      throw error;
    }
  }
}

// Singleton export
export const newsApi = new NewsApiService();
