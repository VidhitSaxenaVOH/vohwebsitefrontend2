import EventComponent from '@/components/events/Home';
import { getAPICall } from '@/lib/events/network';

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
    <div className="w-[95%] m-auto">
      <EventComponent eventGroupData={eventsData.group} eventsData={eventsData.data} />
    </div>
  );
}
