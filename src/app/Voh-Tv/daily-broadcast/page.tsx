/**
 * Expert Speaks Landing Page - Server Component
 * Path: app/voh-tv/expert-speaks/page.tsx
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import ExpertSpeaksClient from './DailyBroadcastClient'

export default async function ExpertSpeaksPage() {
  console.log('📊 Loading Expert Speaks page...');

  // Step 1: Get VOH-TV section and find Expert Speaks subsection
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  const vohTVSection = sectionsResponse.sections.find(
    (s) => s.slug.toLowerCase() === 'voh-tv'
  );

  if (!vohTVSection) {
    console.error('❌ VOH-TV section not found');
    notFound();
  }

  if (!vohTVSection.subsections || vohTVSection.subsections.length === 0) {
    console.error('❌ VOH-TV has no subsections!');
    notFound();
  }

  // Find Expert Speaks subsection
  const expertSpeaksSubsection = vohTVSection.subsections?.find(
    (ss) => ss.slug.toLowerCase() === 'daily-broadcast'
  );

  if (!expertSpeaksSubsection) {
    console.error('❌ Expert Speaks subsection not found');
    console.error('   Available subsections:', vohTVSection.subsections?.map(ss => ss.slug));
    notFound();
  }

  console.log('✅ Expert Speaks subsection found:', expertSpeaksSubsection.name, '(id:', expertSpeaksSubsection.id + ')');

  // Step 2: Fetch all Expert Speaks videos
  const videosResponse = await newsApi.getNewsBySubsection(expertSpeaksSubsection.id, {
    limit: 20,
    status: 'published'
  });

  const allVideos = videosResponse.news;
  console.log('✅ Fetched', allVideos.length, 'Expert Speaks videos');

  // Step 3: Transform data
  const transformedVideos = transformNewsArray(allVideos, 'Expert Speaks');

  console.log('📊 Total videos:', transformedVideos.length);

  // Pass all videos to client component
  return <ExpertSpeaksClient videos={transformedVideos} />;
}

// Generate metadata for SEO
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
