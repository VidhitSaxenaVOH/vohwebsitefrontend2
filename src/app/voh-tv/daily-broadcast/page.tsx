import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import DailyBroadcastClient from './DailyBroadcastClient';

export const revalidate = 60;

export const dynamic = 'force-dynamic';

export default async function DailyBroadcastPage() {
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  const vohTVSection = (sectionsResponse.sections ?? []).find(
    (s) => s.slug.toLowerCase() === 'voh-tv'
  );

  if (!vohTVSection) notFound();
  if (!vohTVSection.subsections || vohTVSection.subsections.length === 0) notFound();

  const dailyBroadcastSubsection = vohTVSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'daily-broadcast'
  );

  if (!dailyBroadcastSubsection) notFound();

  const videosResponse = await newsApi.getNewsBySubsection(dailyBroadcastSubsection.id, {
    limit: 50,
    status: 'published',
  });

  const transformedVideos = transformNewsArray(videosResponse.news ?? [], 'Daily Broadcast');

  return <DailyBroadcastClient videos={transformedVideos} />;
}

export async function generateMetadata() {
  return {
    title: 'Daily Broadcast - VOH-TV | Voice of Healthcare',
    description: 'Watch daily healthcare broadcasts, virtual sessions, and expert discussions on the latest healthcare topics from Voice of Healthcare.',
    keywords: 'daily broadcast, healthcare videos, virtual sessions, medical broadcasts',
    openGraph: {
      title: 'Daily Broadcast - VOH-TV',
      description: 'Daily healthcare broadcasts and expert discussions',
    },
  };
}
