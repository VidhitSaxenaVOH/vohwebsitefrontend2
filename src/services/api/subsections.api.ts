/**
 * Subsections API Service
 * Matches backend routes structure
 */

import { getApiUrl } from '@/lib/api/config';
import type { SubsectionsResponse, SubsectionWithSection, GetSubsectionsParams } from '@/types/subsection.types';

export class SubsectionsApiService {
  // Main sections endpoint for subsection queries
  private sectionsEndpoint = '/api/sections';
  // Dedicated subsections endpoint
  private subsectionsEndpoint = '/api/subsections';

  /**
   * Get subsections by section ID
   * Matches: GET /api/sections/:section_id/subsections
   * This is the main method used by useSubsections hook
   */
  async getSubsectionsBySection(sectionId: number): Promise<SubsectionsResponse> {
    return this.getSubsectionsBySectionId(sectionId);
  }

  /**
   * Get all subsections for a specific section
   * Backend endpoint: GET /api/sections/:section_id/subsections
   */
  async getSubsectionsBySectionId(
    sectionId: number, 
    params?: GetSubsectionsParams
  ): Promise<SubsectionsResponse> {
    try {
      const queryParams = new URLSearchParams();
      
      if (params?.include_inactive !== undefined) {
        queryParams.append('include_inactive', params.include_inactive.toString());
      }

      const url = queryParams.toString() 
        ? `${getApiUrl(`${this.sectionsEndpoint}/${sectionId}/subsections`)}?${queryParams}` 
        : getApiUrl(`${this.sectionsEndpoint}/${sectionId}/subsections`);


      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        next: { revalidate: 300 }, // Cache for 5 minutes
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch subsections: ${response.statusText}`);
      }

      const data = await response.json();
      
      
      return data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get a single subsection by ID
   * Backend endpoint: GET /api/subsections/:id
   */
  async getSubsectionById(subsectionId: number): Promise<SubsectionWithSection> {
    try {
      const url = getApiUrl(`${this.subsectionsEndpoint}/${subsectionId}`);
      

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        next: { revalidate: 300 },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch subsection: ${response.statusText}`);
      }

      const data = await response.json();
      
      
      return data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get all subsections (across all sections)
   * Backend endpoint: GET /api/subsections
   */
  async getAllSubsections(params?: GetSubsectionsParams): Promise<SubsectionsResponse> {
    try {
      const queryParams = new URLSearchParams();
      
      if (params?.include_inactive !== undefined) {
        queryParams.append('include_inactive', params.include_inactive.toString());
      }

      const url = queryParams.toString() 
        ? `${getApiUrl(this.subsectionsEndpoint)}?${queryParams}` 
        : getApiUrl(this.subsectionsEndpoint);


      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        next: { revalidate: 300 },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch subsections: ${response.statusText}`);
      }

      const data = await response.json();
      
      
      return data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get active subsections for a section
   * Convenience method
   */
  async getActiveSubsectionsBySectionId(sectionId: number): Promise<SubsectionsResponse> {
    return this.getSubsectionsBySectionId(sectionId, { include_inactive: false });
  }
}

// Export singleton instance
export const subsectionsApi = new SubsectionsApiService();