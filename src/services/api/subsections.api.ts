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

      console.log('🔍 Fetching subsections for section:', sectionId);
      console.log('📍 URL:', url);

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
      
      console.log('✅ Subsections fetched:', data.count || data.subsections?.length || 0);
      
      return data;
    } catch (error) {
      console.error('❌ Error fetching subsections:', error);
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
      
      console.log('🔍 Fetching subsection:', subsectionId);
      console.log('📍 URL:', url);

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
      
      console.log('✅ Subsection fetched:', data.name);
      
      return data;
    } catch (error) {
      console.error('❌ Error fetching subsection:', error);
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

      console.log('🔍 Fetching all subsections');
      console.log('📍 URL:', url);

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
      
      console.log('✅ All subsections fetched:', data.count || data.subsections?.length || 0);
      
      return data;
    } catch (error) {
      console.error('❌ Error fetching all subsections:', error);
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