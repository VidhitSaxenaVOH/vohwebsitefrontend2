import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import ExpertSpeaksClient from './ExpertSpeaksClient';

export const revalidate = 60;

export const dynamic = 'force-dynamic';

export default async function ExpertSpeaksPage() {
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  const vohTVSection = (sectionsResponse.sections ?? []).find(
    (s) => s.slug.toLowerCase() === 'voh-tv'
  );

  if (!vohTVSection) notFound();
  if (!vohTVSection.subsections || vohTVSection.subsections.length === 0) notFound();

  const expertSpeaksSubsection = vohTVSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'expert-speaks'
  );

  if (!expertSpeaksSubsection) notFound();

  const videosResponse = await newsApi.getNewsBySubsection(expertSpeaksSubsection.id, {
    limit: 50,
    status: 'published',
  });

  const transformedVideos = transformNewsArray(videosResponse.news ?? [], 'Expert Speaks');

  return <ExpertSpeaksClient videos={transformedVideos} />;
}

export async function generateMetadata() {
  return {
    title: 'Expert Speaks - VOH-TV | Voice of Healthcare',
    description: 'Watch expert interviews, thought leadership discussions, and educational sessions from leading healthcare professionals on Voice of Healthcare TV.',
    keywords: 'expert speaks, healthcare experts, medical interviews, healthcare thought leaders',
    openGraph: {
      title: 'Expert Speaks - VOH-TV',
      description: 'Expert healthcare interviews and thought leadership',
    },
  };
}
