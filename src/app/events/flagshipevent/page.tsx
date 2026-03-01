import PublicHealthAwareness from '@/components/events/EventsComponent';
import { getAPICall } from '@/lib/events/network';

export default async function FlagShipEventsPage() {
  const [eventsData, eventError] = await getAPICall('/events/type?type=FlagShip Event');

  if (eventError) return <h1>Something went wrong...</h1>;

  return <PublicHealthAwareness eventsData={eventsData} type="FlagShip Event" />;
}
