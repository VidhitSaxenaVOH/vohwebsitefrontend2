/**
 * Sections API Service
 * Updated to match new backend structure
 */

import type { Section, SectionsResponse, GetSectionsParams } from '@/types/section.types';
import { getApiUrl } from '../../lib/api/config';

export class SectionsApiService {
  private endpoint = '/api/sections';

  /**
   * Get all sections with optional subsections
   */
  async getAllSections(params?: GetSectionsParams): Promise<SectionsResponse> {
    const queryParams = new URLSearchParams();
    
    if (params?.include_inactive !== undefined) {
      queryParams.append('include_inactive', params.include_inactive.toString());
    }

    if (params?.include_subsections !== undefined) {
      queryParams.append('include_subsections', params.include_subsections.toString());
    }

    const url = queryParams.toString() 
      ? `${getApiUrl(this.endpoint)}?${queryParams}` 
      : getApiUrl(this.endpoint);

    console.log('🌐 Fetching sections from:', url);

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store', // Disable cache for development
    });

    if (!response.ok) {
      console.error('❌ Failed to fetch sections:', response.status, response.statusText);
      throw new Error(`Failed to fetch sections: ${response.statusText}`);
    }

    const data = await response.json();
    console.log('✅ Sections fetched:', data);
    
    return data;
  }

  /**
   * Get active sections with subsections
   */
  async getSectionsWithSubsections(): Promise<SectionsResponse> {
    return this.getAllSections({ 
      include_inactive: false,
      include_subsections: true 
    });
  }

  /**
   * Get active sections without subsections
   */
  async getActiveSections(): Promise<SectionsResponse> {
    return this.getAllSections({ include_inactive: false });
  }
}

// Export singleton instance
export const sectionsApi = new SectionsApiService();