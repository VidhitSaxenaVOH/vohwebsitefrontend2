/**
 * Daily Broadcast Landing Page - Server Component
 * Path: app/voh-tv/daily-broadcast/page.tsx
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import DailyBroadcastClient from './DailyBroadcastClient';

export default async function DailyBroadcastPage() {
  console.log('📊 Loading Daily Broadcast page...');

  // Step 1: Get VOH-TV section and find Daily Broadcast subsection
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

  // Find Daily Broadcast subsection
  const dailyBroadcastSubsection = vohTVSection.subsections?.find(
    (ss) => ss.slug.toLowerCase() === 'daily-broadcast'
  );

  if (!dailyBroadcastSubsection) {
    console.error('❌ Daily Broadcast subsection not found');
    console.error('   Available subsections:', vohTVSection.subsections?.map(ss => ss.slug));
    notFound();
  }

  console.log('✅ Daily Broadcast subsection found:', dailyBroadcastSubsection.name, '(id:', dailyBroadcastSubsection.id + ')');

  // Step 2: Fetch all Daily Broadcast videos
  const videosResponse = await newsApi.getNewsBySubsection(dailyBroadcastSubsection.id, {
    limit: 20,
    status: 'published'
  });

  const allVideos = videosResponse.news;
  console.log('✅ Fetched', allVideos.length, 'Daily Broadcast videos');

  // Step 3: Transform data
  const transformedVideos = transformNewsArray(allVideos, 'Daily Broadcast');

  console.log('📊 Total videos:', transformedVideos.length);

  // Pass all videos to client component
  return <DailyBroadcastClient videos={transformedVideos} />;
}

// Generate metadata for SEO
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