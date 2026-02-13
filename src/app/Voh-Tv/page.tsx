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

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';

// Import components
import PartnershipOpportunities from '@/app/home/components/PartnershipOpportunities';
import Tv from '@/app/home/components/Vohtv';
import DailyBroadcastPreview from './daily-broadcast/page';
import ExpertSpeaksPreview from './expert-speaks/page';

export default async function VOHTVPage() {
  console.log('📊 Loading VOH-TV page...');

  // Step 1: Get VOH-TV section with subsections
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

  console.log('✅ VOH-TV section found:', vohTVSection.name, '(id:', vohTVSection.id + ')');
  console.log('📋 Subsections available:', vohTVSection.subsections.map(ss => ss.slug));

  // Step 2: Find Daily Broadcast subsection
  const dailyBroadcastSubsection = vohTVSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'daily-broadcast'
  );

  // Step 3: Find Expert Speaks subsection
  const expertSpeaksSubsection = vohTVSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'expert-speaks'
  );

  if (!dailyBroadcastSubsection) {
    console.error('❌ Daily Broadcast subsection not found');
  }

  if (!expertSpeaksSubsection) {
    console.error('❌ Expert Speaks subsection not found');
  }

  console.log('📋 Subsections found:', {
    dailyBroadcast: dailyBroadcastSubsection?.name || 'Not found',
    expertSpeaks: expertSpeaksSubsection?.name || 'Not found'
  });

  // Step 4: Fetch articles for each subsection separately (in parallel)
  const [dailyBroadcastData, expertSpeaksData] = await Promise.all([
    dailyBroadcastSubsection
      ? newsApi.getNewsBySubsection(dailyBroadcastSubsection.id, { 
          limit: 5, 
          status: 'published' 
        })
      : Promise.resolve({ news: [] }),
    expertSpeaksSubsection
      ? newsApi.getNewsBySubsection(expertSpeaksSubsection.id, { 
          limit: 6, 
          status: 'published' 
        })
      : Promise.resolve({ news: [] })
  ]);

  console.log('✅ Fetched articles:', {
    dailyBroadcast: dailyBroadcastData.news.length,
    expertSpeaks: expertSpeaksData.news.length
  });

  // Step 5: Transform data
  const dailyBroadcastArticles = transformNewsArray(dailyBroadcastData.news, 'Daily Broadcast');
  const expertSpeaksArticles = transformNewsArray(expertSpeaksData.news, 'Expert Speaks');

  return (
    <>
      {/* VOH-TV Hero/Banner */}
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