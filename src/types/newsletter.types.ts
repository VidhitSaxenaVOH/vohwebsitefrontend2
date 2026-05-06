/**
 * Newsletter Types
 */

export interface NewsletterContentBlock {
  id: number;
  block_type: string;
  content: string | null;
  metadata: Record<string, unknown> | null;
  display_order: number;
}

export interface NewsletterTag {
  id: number;
  name: string;
  slug: string;
}

export type NewsletterFrequency = 'daily' | 'weekly' | 'monthly';

export interface Newsletter {
  id: number;
  title: string;
  subtitle?: string | null;
  description?: string | null;
  author_name?: string | null;
  author_id?: string | null;
  date: string;
  published_at?: string | null;
  hero_image: string | null;
  hero_image_alt?: string | null;
  status: 'published' | 'draft' | 'scheduled';
  frequency: NewsletterFrequency;
  slug: string;
  url?: string | null;
  seo_title?: string | null;
  seo_description?: string | null;
  seo_keywords?: string | null;
  content_blocks?: NewsletterContentBlock[];
  tags?: NewsletterTag[];
}

export interface NewsletterListResponse {
  total: number;
  count: number;
  limit: number;
  offset: number;
  newsletters: Newsletter[];
}

export interface GetNewslettersParams {
  status?: 'published' | 'draft';
  frequency?: NewsletterFrequency;
  limit?: number;
  offset?: number;
}
