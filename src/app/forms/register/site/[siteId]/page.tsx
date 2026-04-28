import RegistrationClient from '../../RegistrationClient';

type Props = {
  params: Promise<{ siteId: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { siteId } = await params;
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_EVENTS_API_URL}/event-sites/${siteId}`,
      { headers: { 'api-key': '7wpty85e739cvohb40e615b0e23e9er7' }, next: { revalidate: 300 } }
    );
    const data = await res.json();
    const site = data?.data;
    return {
      title: site ? `${site.siteName} — ${site.eventId?.eventName} | VOH` : 'Register | VOH',
      description: site?.metaDescription || 'Register for this event on Voice of Healthcare.',
    };
  } catch {
    return { title: 'Register | Voice of Healthcare' };
  }
}

export default async function RegisterSitePage({ params }: Props) {
  const { siteId } = await params;
  return <RegistrationClient siteId={siteId} />;
}
