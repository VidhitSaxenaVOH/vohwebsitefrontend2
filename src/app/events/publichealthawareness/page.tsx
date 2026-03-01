import PublicHealthAwareness from '@/components/events/EventsComponent';
import { getAPICall } from '@/lib/events/network';

export default async function EventsPublicHealthAwarenessPage() {
  const [eventsData, eventError] = await getAPICall(
    '/events/type?type=Public Health Awareness'
  );

  if (eventError) return <h1>Something went wrong...</h1>;

  return <PublicHealthAwareness eventsData={eventsData} type="Public Health Awareness" />;
}
