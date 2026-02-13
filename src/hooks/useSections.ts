/**
 * useSections Hook
 * Updated to match new backend structure
 */

'use client';

import { useState, useEffect } from 'react';
import { sectionsApi } from '@/services/api/sections.api';
import type { Section, GetSectionsParams } from '@/types/section.types';

interface UseSectionsReturn {
  sections: Section[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useSections = (params?: GetSectionsParams): UseSectionsReturn => {
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSections = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('🔄 Fetching sections with params:', params);
      const response = await sectionsApi.getAllSections(params);
      
      console.log('📦 Received sections:', response.sections);
      console.log('📊 Sections with subsections:', response.sections.filter(s => s.subsections && s.subsections.length > 0));
      
      setSections(response.sections);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch sections';
      setError(errorMessage);
      console.error('❌ Error fetching sections:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSections();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.include_inactive, params?.include_subsections]);

  return {
    sections,
    loading,
    error,
    refetch: fetchSections,
  };
};

/**
 * Hook for active sections only (no subsections)
 */
export const useActiveSections = (): UseSectionsReturn => {
  return useSections({ include_inactive: false });
};

/**
 * Hook for active sections with subsections
 * This is what the Navbar should use
 */
export const useSectionsWithSubsections = (): UseSectionsReturn => {
  return useSections({ 
    include_inactive: false,
    include_subsections: true 
  });
};