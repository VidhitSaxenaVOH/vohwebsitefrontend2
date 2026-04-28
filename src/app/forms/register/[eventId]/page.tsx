import RegistrationClient from '../RegistrationClient';

type Props = {
  params: Promise<{ eventId: string }>;
  searchParams: Promise<{ formId?: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { eventId } = await params;
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_EVENTS_API_URL}/event-forms/event/${eventId}`,
      { headers: { 'api-key': '7wpty85e739cvohb40e615b0e23e9er7' }, next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) }
    );
    const data = await res.json();
    const event = data?.data?.[0]?.eventId;
    return {
      title: event ? `Register — ${event.eventName} | VOH` : 'Register | VOH',
      description: 'Register for this event on Voice of Healthcare.',
    };
  } catch {
    return { title: 'Register | Voice of Healthcare' };
  }
}

export default async function RegisterPage({ params, searchParams }: Props) {
  const { eventId } = await params;
  const { formId } = await searchParams;
  return <RegistrationClient eventId={eventId} formId={formId} />;
}
