/**
 * Newsletter API Service
 * Path: website/services/api/newsletter.api.ts
 */

import { getApiUrl } from '@/lib/api/config';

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

    console.log('📧 Subscribing to newsletter:', email);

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
        console.error('❌ Subscription failed:', data.message);
        throw new Error(data.message || 'Failed to subscribe');
      }

      console.log('✅ Subscribed successfully:', data.message);
      return data;

    } catch (error) {
      console.error('❌ Newsletter subscription error:', error);
      throw error;
    }
  }

  /**
   * Unsubscribe from newsletter
   */
  async unsubscribe(email: string): Promise<{ message: string }> {
    const url = getApiUrl(`${this.endpoint}/unsubscribe`);

    console.log('📧 Unsubscribing from newsletter:', email);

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
        console.error('❌ Unsubscribe failed:', data.message);
        throw new Error(data.message || 'Failed to unsubscribe');
      }

      console.log('✅ Unsubscribed successfully');
      return data;

    } catch (error) {
      console.error('❌ Newsletter unsubscribe error:', error);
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
      console.error('❌ Newsletter stats error:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const newsletterApi = new NewsletterApiService();