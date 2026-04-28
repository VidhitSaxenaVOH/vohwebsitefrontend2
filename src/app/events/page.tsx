export const revalidate = 30;

import EventComponent from '@/components/events/Home';
import { getAPICall } from '@/lib/events/network';
import PartnershipOpportunities from '../home/components/PartnershipOpportunities';

export default async function EventsPage() {
  const [eventsData, eventError] = await getAPICall('/events/?publish=true');

  if (eventError)
    return (
      <h1 className="text-red-500 text-center mt-4">
        Error loading events data: {eventError.message}
      </h1>
    );

  if (!Array.isArray(eventsData?.data))
    return <h1 className="text-red-500 text-center mt-4">Something went wrong...</h1>;

  return (
    <div className="w-full m-auto">
      <div className='bg-[#EBF2F3]'>
        <div className='rounded-b-[20px] md:rounded-b-[40px] bg-white sm:px-4 md:px-8 lg:px-16 xl:px-20 mt-2'>
          <EventComponent eventGroupData={eventsData.group} eventsData={eventsData.data} />
        </div>
      <PartnershipOpportunities />
      </div>
    </div>
  );
}
