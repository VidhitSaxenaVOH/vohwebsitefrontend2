export const formatDate = (date: string, long?: boolean): string => {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: long ? 'long' : 'short',
    year: 'numeric',
  });
};

export function formatFullDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export const enCodeLink = (headLine: string, id: string) => {
  const sanitizedHeadline = headLine.replace(/<[^>]*>/g, '').replace(/\?/g, '');
  const text = sanitizedHeadline.trim().replace(/\s+/g, '-');
  return `/updates/${encodeURI(`${text}~${id}`)}`;
};

export const enCodeEventLink = (eventName: string, eventId: string) => {
  const sanitizedName = eventName.replace(/<[^>]*>/g, '').replace(/\?/g, '');
  const text = sanitizedName.trim().replace(/\s+/g, '-');
  return `/events/${encodeURI(`${text}~${eventId}`)}`;
};
