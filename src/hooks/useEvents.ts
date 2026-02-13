/**
 * useEvents Hook
 * Custom hook for fetching and managing events data
 */

'use client';

import { useState, useEffect } from 'react';
import { eventsApi } from '@/services/api/events.api';
import type { EventCardData, GetEventsParams } from '@/types/event.types';
import { transformEventsToCards } from '@/lib/utils/eventUtils';

interface UseEventsReturn {
  events: EventCardData[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useEvents = (params?: GetEventsParams): UseEventsReturn => {
  const [events, setEvents] = useState<EventCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await eventsApi.getAllEvents(params);
      const transformedEvents = transformEventsToCards(response.events);
      
      setEvents(transformedEvents);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch events';
      setError(errorMessage);
      console.error('Error fetching events:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [params?.event_tag_id, params?.status, params?.upcoming_only, params?.limit]);

  return {
    events,
    loading,
    error,
    refetch: fetchEvents,
  };
};

/**
 * Hook specifically for upcoming events
 */
export const useUpcomingEvents = (limit: number = 10): UseEventsReturn => {
  return useEvents({
    upcoming_only: true,
    limit,
    offset: 0,
  });
};