/**
 * Event Data Transformation Utilities
 */

import type { Event, EventCardData } from '@/types/event.types';

/**
 * Format event date to display format
 * @param dateString - ISO date string
 * @returns Formatted date string (e.g., "22nd - 23rd May, 2025")
 */
export const formatEventDate = (dateString: string): string => {
  const date = new Date(dateString);
  
  const options: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  };
  
  const formatted = date.toLocaleDateString('en-US', options);
  
  // Add ordinal suffix (st, nd, rd, th)
  const day = date.getDate();
  const suffix = getOrdinalSuffix(day);
  
  return formatted.replace(/\b\d+\b/, `${day}${suffix}`);
};

/**
 * Get ordinal suffix for a number
 */
const getOrdinalSuffix = (day: number): string => {
  if (day > 3 && day < 21) return 'th';
  switch (day % 10) {
    case 1: return 'st';
    case 2: return 'nd';
    case 3: return 'rd';
    default: return 'th';
  }
};

/**
 * Transform API event to carousel card data
 */
export const transformEventToCard = (event: Event): EventCardData => {
  return {
    id: event.id,
    title: event.name,
    date: formatEventDate(event.event_date),
    location: event.location,
    shortLabel: event.event_tag_name?.toUpperCase() || 'EVENT',
    image: event.event_image || '/events.jpg', // Fallback image
    registerLink: event.cta_url || '#',
  };
};

/**
 * Transform array of events to carousel cards
 */
export const transformEventsToCards = (events: Event[]): EventCardData[] => {
  return events.map(transformEventToCard);
};

/**
 * Get default fallback image based on event type
 */
export const getEventFallbackImage = (eventTagName?: string): string => {
  const fallbacks: Record<string, string> = {
    'conference': '/events.jpg',
    'summit': '/events1.jpg',
    'expo': '/events2.jpg',
    'awards': '/events3.jpg',
    'workshop': '/events4.jpg',
  };
  
  if (eventTagName) {
    const key = eventTagName.toLowerCase();
    return fallbacks[key] || '/events.jpg';
  }
  
  return '/events.jpg';
};