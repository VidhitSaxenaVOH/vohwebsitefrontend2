import PartnershipOpportunities from '@/app/home/components/PartnershipOpportunities';
import PublicHealthAwareness from '@/components/events/EventsComponent';
import { getAPICall } from '@/lib/events/network';

export default async function EventsPublicHealthAwarenessPage() {
  const [eventsData, eventError] = await getAPICall(
    '/events/type?type=Public Health Awareness'
  );

  if (eventError) return <h1>Something went wrong...</h1>;

  return (
    <>
    <div className='mt-2'><PublicHealthAwareness eventsData={eventsData} type="Public Health Awareness" /></div>
    <PartnershipOpportunities />
    </>
  );
}
