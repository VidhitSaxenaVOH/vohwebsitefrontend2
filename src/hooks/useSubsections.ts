/**
 * useSubsections Hook
 * Fetches subsections for a specific section
 */

'use client';

import { useState, useEffect } from 'react';
import { subsectionsApi } from '@/services/api/subsections.api';
import type { Subsection } from '@/types/section.types';

interface UseSubsectionsReturn {
  subsections: Subsection[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook to fetch subsections for a specific section
 * @param sectionId - The ID of the section to fetch subsections for (null to skip fetch)
 */
export const useSubsections = (sectionId: number | null): UseSubsectionsReturn => {
  const [subsections, setSubsections] = useState<Subsection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSubsections = async () => {
    // If no sectionId provided, don't fetch
    if (!sectionId) {
      setSubsections([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      console.log('🔄 Fetching subsections for section:', sectionId);
      const response = await subsectionsApi.getSubsectionsBySection(sectionId);
      
      console.log('📦 Received subsections:', response.subsections.length);
      
      setSubsections(response.subsections);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch subsections';
      setError(errorMessage);
      console.error('❌ Error fetching subsections:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubsections();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionId]);

  return {
    subsections,
    loading,
    error,
    refetch: fetchSubsections,
  };
};

/**
 * Hook to fetch a single subsection by ID
 */
export const useSubsection = (subsectionId: number | null) => {
  const [subsection, setSubsection] = useState<Subsection | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSubsection = async () => {
      if (!subsectionId) {
        setSubsection(null);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        console.log('🔄 Fetching subsection:', subsectionId);
        const response = await subsectionsApi.getSubsectionById(subsectionId);
        
        console.log('📦 Received subsection:', response.name);
        
        setSubsection(response);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch subsection';
        setError(errorMessage);
        console.error('❌ Error fetching subsection:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSubsection();
  }, [subsectionId]);

  return {
    subsection,
    loading,
    error,
  };
};