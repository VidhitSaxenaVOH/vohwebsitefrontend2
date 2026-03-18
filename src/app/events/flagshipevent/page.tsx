import PartnershipOpportunities from '@/app/home/components/PartnershipOpportunities';
import PublicHealthAwareness from '@/components/events/EventsComponent';
import { getAPICall } from '@/lib/events/network';

export default async function FlagShipEventsPage() {
  const [eventsData, eventError] = await getAPICall('/events/type?type=FlagShip Event');

  if (eventError) return <h1>Something went wrong...</h1>;

  return (
    <>
    <div className='mt-2'><PublicHealthAwareness eventsData={eventsData} type="FlagShip Event" /></div>
    <PartnershipOpportunities/>
    </>
  );
}
