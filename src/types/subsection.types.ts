/**
 * Subsection API Types
 */

export interface SubsectionWithSection {
  id: number;
  section_id: number;
  name: string;
  slug: string;
  description?: string;
  display_order: number;
  is_active: boolean;
  is_external: boolean;
  external_url?: string;
  created_at: string;
  updated_at: string;
  section_name: string;
  section_slug: string;
}

export interface SubsectionsResponse {
  count: number;
  section_id?: number;
  subsections: SubsectionWithSection[];
}

export interface GetSubsectionsParams {
  include_inactive?: boolean;
}