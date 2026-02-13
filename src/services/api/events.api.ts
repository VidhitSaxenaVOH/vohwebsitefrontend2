/**
 * Events API Service for Main Website
 */

import type { Event, EventsResponse, GetEventsParams } from '@/types/event.types';
import { getApiUrl } from '../../lib/api/config';

export class EventsApiService {
  private endpoint = '/api/events';

  /**
   * Get all events with optional filters
   */
  async getAllEvents(params?: GetEventsParams): Promise<EventsResponse> {
    const queryParams = new URLSearchParams();
    
    if (params?.event_tag_id) queryParams.append('event_tag_id', params.event_tag_id.toString());
    if (params?.status) queryParams.append('status', params.status);
    if (params?.upcoming_only) queryParams.append('upcoming_only', 'true');
    if (params?.search) queryParams.append('search', params.search);
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.offset) queryParams.append('offset', params.offset.toString());

    const url = queryParams.toString() 
      ? `${getApiUrl(this.endpoint)}?${queryParams}` 
      : getApiUrl(this.endpoint);

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 }, // Cache for 60 seconds
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch events: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Get single event by ID
   */
  async getEventById(id: number): Promise<Event> {
    const response = await fetch(`${getApiUrl(this.endpoint)}/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch event: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Get upcoming events only
   */
  async getUpcomingEvents(limit: number = 10): Promise<EventsResponse> {
    return this.getAllEvents({
      upcoming_only: true,
      limit,
      offset: 0,
    });
  }
}

// Export singleton instance
export const eventsApi = new EventsApiService();