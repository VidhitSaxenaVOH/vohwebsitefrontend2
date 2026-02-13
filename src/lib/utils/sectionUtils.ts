/**
 * Section Transformation Utilities for Navbar
 */

import type { Section, NavSection } from '@/types/section.types';

/**
 * Transform API section to navbar dropdown item
 */
export const transformSectionToNavItem = (section: Section): NavSection => {
  return {
    name: section.name,
    href: `/news/${section.slug}`,
    description: section.description,
  };
};

/**
 * Transform array of sections to navbar dropdown items
 */
export const transformSectionsToNavItems = (sections: Section[]): NavSection[] => {
  return sections
    .filter(section => section.is_active) // Only active sections
    .sort((a, b) => a.display_order - b.display_order) // Sort by display order
    .map(transformSectionToNavItem);
};

/**
 * Group sections by category (if you have categories)
 */
export const groupSectionsByCategory = (sections: Section[]): Record<string, Section[]> => {
  // If you add category field later, implement grouping logic here
  return {
    'All': sections
  };
};