/**
 * Newsletter API Service
 * Path: website/services/api/newsletter.api.ts
 */

import { getApiUrl } from '@/lib/api/config';
import type {
  Newsletter,
  NewsletterListResponse,
  GetNewslettersParams,
} from '@/types/newsletter.types';

export interface NewsletterSubscribeResponse {
  message: string;
  subscriber?: {
    id?: number;
    email: string;
    status: string;
    subscribed_at?: string;
  };
}

export interface NewsletterErrorResponse {
  error: string;
  message: string;
  details?: string;
}

export class NewsletterApiService {
  private endpoint = '/api/newsletter';

  /**
   * Subscribe to newsletter
   */
  async subscribe(email: string): Promise<NewsletterSubscribeResponse> {
    const url = getApiUrl(`${this.endpoint}/subscribe`);


    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to subscribe');
      }

      return data;

    } catch (error) {
      throw error;
    }
  }

  /**
   * Unsubscribe from newsletter
   */
  async unsubscribe(email: string): Promise<{ message: string }> {
    const url = getApiUrl(`${this.endpoint}/unsubscribe`);


    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to unsubscribe');
      }

      return data;

    } catch (error) {
      throw error;
    }
  }

  /**
   * Get newsletter stats (Admin only)
   */
  async getStats(): Promise<{
    stats: {
      active_subscribers: string;
      unsubscribed: string;
      total: string;
      new_this_week: string;
      new_this_month: string;
    };
  }> {
    const url = getApiUrl(`${this.endpoint}/stats`);

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch newsletter stats');
      }

      return await response.json();

    } catch (error) {
      throw error;
    }
  }

  /**
   * Get all published newsletters (with optional frequency filter)
   */
  async getPublishedNewsletters(params?: GetNewslettersParams): Promise<NewsletterListResponse> {
    const query = new URLSearchParams();
    query.set('status', 'published');
    if (params?.frequency) query.set('frequency', params.frequency);
    if (params?.limit) query.set('limit', String(params.limit));
    if (params?.offset) query.set('offset', String(params.offset));

    const url = getApiUrl(`${this.endpoint}/list?${query.toString()}`);

    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch newsletters');
    }

    return response.json();
  }

  /**
   * Get a single newsletter by slug
   */
  async getNewsletterBySlug(slug: string): Promise<Newsletter> {
    const url = getApiUrl(`${this.endpoint}/slug/${slug}`);

    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error('Newsletter not found');
    }

    return response.json();
  }
}

// Export singleton instance
export const newsletterApi = new NewsletterApiService();