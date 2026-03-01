import PublicHealthAwareness from '@/components/events/EventsComponent';
import { getAPICall } from '@/lib/events/network';

export default async function EventsBrandSolutionPage() {
  const [eventsData, eventError] = await getAPICall('/events/type?type=Brand Solutions');

  if (eventError) return <h1>Something went wrong...</h1>;

  return <PublicHealthAwareness eventsData={eventsData} type="Brand Solutions" />;
}
