import EventOneUpPageComponent from '@/components/events/OneUp';
import { enCodeEventLink } from '@/lib/events/utils';
import { getAPICall } from '@/lib/events/network';

// Resolve eventId from the URL path segment.
// Supports: "slug~eventId" (primary) and bare "slug" (pass-through).
function extractEventId(rawId: string): string {
  const decoded = decodeURI(rawId);
  if (decoded.includes('~')) return decoded.split('~').at(-1) ?? decoded;
  return decoded;
}

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ eventId?: string }>;
};

export async function generateMetadata({ params, searchParams }: Props) {
  const { id } = await params;
  const { eventId: queryEventId } = await searchParams;
  // Admin preview format: /events/{templateNo}?eventId={nanoid}
  const eventId = queryEventId ?? extractEventId(id);
  const [eventData] = await getAPICall(`/events/publishsection/${eventId}`);

  const event = eventData?.data;

  return {
    metadataBase: new URL('https://voiceofhealthcare.org'),
    title: `${event?.eventName ?? 'Event'} | Voiceofhealthcare`,
    description: event?.eventDescription ?? '',
    alternates: {
      canonical: event ? enCodeEventLink(event.eventName, event.eventId) : '/events',
    },
    openGraph: {
      images: event?.eventBannerImage
        ? [{ url: event.eventBannerImage, width: 400, type: 'image/jpg' }]
        : [],
      title: `${event?.eventName ?? 'Event'} | Voiceofhealthcare`,
      description: event?.eventDescription ?? '',
      type: 'website',
    },
  };
}

export default async function EventOneUpPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { eventId: queryEventId } = await searchParams;
  // Admin preview format: /events/{templateNo}?eventId={nanoid}
  const eventId = queryEventId ?? extractEventId(id);
  const [eventData] = await getAPICall(`/events/publishsection/${eventId}`);

  return <EventOneUpPageComponent event={eventData?.data} />;
}
