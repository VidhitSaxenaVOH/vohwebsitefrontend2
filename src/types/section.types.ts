/**
 * Section Types for Navigation
 */

export interface Subsection {
  id: number;
  name: string;
  slug: string;
  section_id: number;
  description?: string;
  display_order: number;
  is_active: boolean;
  is_external?: boolean;
  external_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Section {
  id: number;
  name: string;
  slug: string;
  description?: string;
  display_order: number;
  is_active: boolean;
  has_subsections?: boolean;
  subsections?: Subsection[];
  created_at: string;
  updated_at: string;
}

export interface SectionsResponse {
  count: number;
  sections: Section[];
}

export interface GetSectionsParams {
  include_inactive?: boolean;
  include_subsections?: boolean;
}

export interface NavSection {
  name: string;
  href: string;
  description?: string;
  isExternal?: boolean;
}