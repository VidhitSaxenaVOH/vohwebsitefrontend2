import EventOneUpPageComponent from '@/components/events/OneUp';
import { enCodeEventLink } from '@/lib/events/utils';
import { getAPICall } from '@/lib/events/network';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [eventData] = await getAPICall(
    `/events/publishsection/${decodeURI(id).split('~').at(-1)}`
  );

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

export default async function EventOneUpPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [eventData] = await getAPICall(
    `/events/publishsection/${decodeURI(id).split('~').at(-1)}`
  );

  return <EventOneUpPageComponent event={eventData?.data} />;
}
