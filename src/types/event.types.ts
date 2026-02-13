/**
 * Event Types for Main Website
 */

export interface Event {
  id: number;
  name: string;
  event_image?: string;
  event_tag_id?: number;
  event_tag_name?: string;
  event_date: string;
  location: string;
  cta_name?: string;
  cta_url?: string;
  description?: string;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  created_by?: number;
  created_by_name?: string;
  created_at: string;
  updated_at: string;
}

export interface EventsResponse {
  total: number;
  count: number;
  events: Event[];
}

export interface GetEventsParams {
  event_tag_id?: number;
  status?: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  upcoming_only?: boolean;
  search?: string;
  limit?: number;
  offset?: number;
}

export interface EventCardData {
  id: number;
  title: string;
  date: string;
  location: string;
  shortLabel: string;
  image: string;
  registerLink: string;
}