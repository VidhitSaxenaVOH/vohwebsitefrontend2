/**
 * VOH-TV Main Page
 * Path: app/voh-tv/page.tsx
 * 
 * VOH-TV has two subsections:
 * - Daily Broadcast
 * - Expert Speaks
 * 
 * Both use video content (VideoContentLayout)
 */

import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import PartnershipOpportunities from '@/app/home/components/PartnershipOpportunities';
// import Tv from '@/app/home/components/Vohtv';
import Tv from './components/VohTv'
import DailyBroadcastPreview from './components/DailyBroadcastPreview';
import ExpertSpeaksPreview from './components/ExpertSpeaksPreview';
import Heading from '@/app/podcast/components/Heading'; 
import Vohtv from './components/Tv';
export const dynamic = 'force-dynamic';

export default async function VOHTVPage() {

  // Step 1: Get VOH-TV section with subsections
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  const vohTVSection = (sectionsResponse.sections ?? []).find(
    (s) => s.slug.toLowerCase() === 'voh-tv'
  );

  if (!vohTVSection) {
    notFound();
  }

  if (!vohTVSection.subsections || vohTVSection.subsections.length === 0) {
    notFound();
  }


  // Step 2: Find Daily Broadcast subsection
  const dailyBroadcastSubsection = vohTVSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'daily-broadcast'
  );

  // Step 3: Find Expert Speaks subsection
  const expertSpeaksSubsection = vohTVSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'expert-speaks'
  );

  if (!dailyBroadcastSubsection) {
  }

  if (!expertSpeaksSubsection) {
  }


  // Step 4: Fetch only 3 articles per subsection for landing page preview
  const [dailyBroadcastData, expertSpeaksData] = await Promise.all([
    dailyBroadcastSubsection
      ? newsApi.getNewsBySubsection(dailyBroadcastSubsection.id, { limit: 3, status: 'published' })
      : Promise.resolve({ news: [] }),
    expertSpeaksSubsection
      ? newsApi.getNewsBySubsection(expertSpeaksSubsection.id, { limit: 3, status: 'published' })
      : Promise.resolve({ news: [] }),
  ]);


  // Step 5: Transform data
  const dailyBroadcastArticles = transformNewsArray(dailyBroadcastData.news, 'Daily Broadcast');
  const expertSpeaksArticles = transformNewsArray(expertSpeaksData.news, 'Expert Speaks');

  return (
    <>
    {/* <Heading title="VOH-TV" /> */}
      {/* VOH-TV Hero/Banner */}
      {/* <Tv /> */}
      <Tv />

      {/* Daily Broadcast Preview */}
      {dailyBroadcastArticles.length > 0 && (
        <DailyBroadcastPreview articles={dailyBroadcastArticles} />
      )}

      {/* Expert Speaks Preview */}
      {expertSpeaksArticles.length > 0 && (
        <ExpertSpeaksPreview articles={expertSpeaksArticles} />
      )}

      {/* Partnership Opportunities */}
      <PartnershipOpportunities />
    </>
  );
}

// Generate metadata for SEO
export async function generateMetadata() {
  return {
    title: 'VOH-TV | Voice of Healthcare',
    description: 'Watch exclusive healthcare content, expert interviews, daily broadcasts, and educational videos from Voice of Healthcare TV.',
    keywords: 'voh tv, healthcare videos, medical broadcasts, expert speaks, healthcare interviews',
    openGraph: {
      title: 'VOH-TV - Voice of Healthcare',
      description: 'Exclusive healthcare video content and expert interviews',
    },
  };
}