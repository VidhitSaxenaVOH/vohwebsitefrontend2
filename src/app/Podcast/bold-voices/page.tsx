/**
 * Bold Voices Landing Page - Server Component
 * Path: app/podcast/bold-voices/page.tsx
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import BoldVoicesClient from './BoldVoicesClient';

export default async function BoldVoicesPage() {
  console.log('📊 Loading Bold Voices page...');

  // Step 1: Get Podcast section and find Bold Voices subsection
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

  // Find Bold Voices subsection
  const boldVoicesSubsection = podcastSection.subsections?.find(
    (ss) => ss.slug.toLowerCase() === 'bold-voices'
  );

  if (!boldVoicesSubsection) {
    console.error('❌ Bold Voices subsection not found');
    console.error('   Available subsections:', podcastSection.subsections?.map(ss => ss.slug));
    notFound();
  }

  console.log('✅ Bold Voices subsection found:', boldVoicesSubsection.name, '(id:', boldVoicesSubsection.id + ')');

  // Step 2: Fetch all Bold Voices content
  const contentResponse = await newsApi.getNewsBySubsection(boldVoicesSubsection.id, {
    limit: 20,
    status: 'published'
  });

  const allContent = contentResponse.news;
  console.log('✅ Fetched', allContent.length, 'Bold Voices episodes');

  // Step 3: Transform data
  const transformedContent = transformNewsArray(allContent, 'Bold Voices');

  console.log('📊 Total episodes:', transformedContent.length);

  // Pass all content to client component
  return <BoldVoicesClient episodes={transformedContent} />;
}

// Generate metadata for SEO
export async function generateMetadata() {
  return {
    title: 'Bold Voices - Podcasts | Voice of Healthcare',
    description: 'Listen to bold perspectives and courageous conversations with healthcare leaders who are driving change and innovation in the industry.',
    keywords: 'bold voices, healthcare leadership, healthcare innovation, healthcare podcast',
    openGraph: {
      title: 'Bold Voices - Podcasts',
      description: 'Bold perspectives in healthcare leadership',
    },
  };
}