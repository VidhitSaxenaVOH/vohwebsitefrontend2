/**
 * Voice of Change Landing Page - Server Component
 * Path: app/podcast/voice-of-change/page.tsx
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import VoiceOfChangeClient from './VoiceOfChangeClient';

export default async function VoiceOfChangePage() {
  console.log('📊 Loading Voice of Change page...');

  // Step 1: Get Podcast section and find Voice of Change subsection
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  const podcastSection = sectionsResponse.sections.find(
    (s) => s.slug.toLowerCase() === 'podcast'
  );

  if (!podcastSection) {
    console.error('❌ Podcast section not found');
    notFound();
  }

  if (!podcastSection.subsections || podcastSection.subsections.length === 0) {
    console.error('❌ Podcast has no subsections!');
    notFound();
  }

  // Find Voice of Change subsection
  const voiceOfChangeSubsection = podcastSection.subsections?.find(
    (ss) => ss.slug.toLowerCase() === 'voice-of-change'
  );

  if (!voiceOfChangeSubsection) {
    console.error('❌ Voice of Change subsection not found');
    console.error('   Available subsections:', podcastSection.subsections?.map(ss => ss.slug));
    notFound();
  }

  console.log('✅ Voice of Change subsection found:', voiceOfChangeSubsection.name, '(id:', voiceOfChangeSubsection.id + ')');

  // Step 2: Fetch all Voice of Change content
  const contentResponse = await newsApi.getNewsBySubsection(voiceOfChangeSubsection.id, {
    limit: 20,
    status: 'published'
  });

  const allContent = contentResponse.news;
  console.log('✅ Fetched', allContent.length, 'Voice of Change episodes');

  // Step 3: Transform data
  const transformedContent = transformNewsArray(allContent, 'Voice of Change');

  console.log('📊 Total episodes:', transformedContent.length);

  // Pass all content to client component
  return <VoiceOfChangeClient episodes={transformedContent} />;
}

// Generate metadata for SEO
export async function generateMetadata() {
  return {
    title: 'Voice of Change - Podcasts | Voice of Healthcare',
    description: 'Discover transformative stories and insights from healthcare changemakers who are reshaping the future of medicine and patient care.',
    keywords: 'voice of change, healthcare transformation, healthcare changemakers, healthcare podcast',
    openGraph: {
      title: 'Voice of Change - Podcasts',
      description: 'Healthcare transformation stories and insights',
    },
  };
}