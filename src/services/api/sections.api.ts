/**
 * Sections API Service (Axios Version)
 * Updated to use centralized axios instance
 */

import type {
  Section,
  SectionsResponse,
  GetSectionsParams,
} from "@/types/section.types";

import axiosInstance from "@/lib/api/axios";

export class SectionsApiService {
  private endpoint = "/api/sections";

  /**
   * Get all sections with optional subsections
   */
  async getAllSections(
    params?: GetSectionsParams
  ): Promise<SectionsResponse> {
    try {
      console.log("🌐 Fetching sections", params);

      const response = await axiosInstance.get(this.endpoint, {
        params,
      });

      console.log("✅ Sections fetched:", response.data);

      return response.data;
    } catch (error: any) {
      console.error("❌ Failed to fetch sections:", error.message);
      throw error;
    }
  }

  /**
   * Get active sections with subsections
   */
  async getSectionsWithSubsections(): Promise<SectionsResponse> {
    return this.getAllSections({
      include_inactive: false,
      include_subsections: true,
    });
  }

  /**
   * Get active sections without subsections
   */
  async getActiveSections(): Promise<SectionsResponse> {
    return this.getAllSections({
      include_inactive: false,
    });
  }
}

// Export singleton instance
export const sectionsApi = new SectionsApiService();
