/**
 * News Types
 * Imports Section and Subsection from their respective type files
 */

import type { Section, Subsection } from './section.types';

export interface Tag {
  id: number;
  name: string;
  slug: string;
  seo_title?: string | null;
  seo_description?: string | null;
  seo_keywords?: string | null;
}

export interface NewsSection {
  name: string;
  slug: string;
}

export interface NewsArticle {
  id: number;
  title: string;
  category: string;
  date: string;
  image: string;
  url: string | null;
  content_tag?: 'editorial' | 'supported' | 'sponsored' | null;
}

export interface TrendingNewsItem {
  id: number;
  title: string;
  category: string;
  image: string;
  url: string | null;
}

export interface ContentBlock {
  id: number;
  news_id: number;
  block_type: string;
  content: string | null;
  metadata: Record<string, unknown> | null;
  display_order: number;
  created_at?: string;
}

export interface News {
  id: number;
  title: string;
  subtitle?: string | null;
  description?: string | null;
  author_id?: string | null;
  author_name: string;
  date: string;
  published_at?: string | null;
  hero_image: string | null;
  hero_image_alt?: string | null;
  hero_image_caption?: string | null;
  is_trending: boolean;
  status: 'published' | 'draft' | 'submitted' | 'scheduled';
  content_tag?: 'editorial' | 'supported' | 'sponsored' | null;
  seo_title?: string | null;
  seo_description?: string | null;
  seo_keywords?: string | null;
  created_at: string;
  updated_at: string;
  news_type: 'text' | 'video' | 'web_story';
  slug: string;
  url: string | null;
  sections: Section[];           // Imported from section.types
  subsections?: Subsection[];     // Imported from section.types
  tags?: Tag[];
  content_blocks?: ContentBlock[];
}

export interface NewsBySectionResponse {
  section: Section;
  total: number;
  count: number;
  limit: number;
  offset: number;
  news: News[];
}

export interface NewsBySubsectionResponse {
  subsection: Subsection;
  total: number;
  count: number;
  limit: number;
  offset: number;
  news: News[];
}

export interface AllNewsResponse {
  total: number;
  count: number;
  limit?: number;
  offset?: number;
  news: News[];
}

export interface TrendingNewsResponse {
  count: number;
  news: News[];
}

export interface GetNewsParams {
  limit?: number;
  offset?: number;
  status?: 'published' | 'draft' | 'submitted';
  trending?: boolean;
}

// Re-export for convenience (optional)
export type { Section, Subsection };