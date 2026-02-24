/**
 * The Big Idea Landing Page - Server Component
 * Path: app/podcast/the-big-idea/page.tsx
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import TheBigIdeaClient from './TheBigIdeaClient';

export const dynamic = 'force-dynamic';

export default async function TheBigIdeaPage() {

  // Step 1: Get Podcast section and find The Big Idea subsection
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  const podcastSection = (sectionsResponse.sections ?? []).find(
    (s) => s.slug.toLowerCase() === 'podcast'
  );

  if (!podcastSection) {
    notFound();
  }

  if (!podcastSection.subsections || podcastSection.subsections.length === 0) {
    notFound();
  }

  // Find The Big Idea subsection
  const bigIdeaSubsection = podcastSection.subsections?.find(
    (ss) => ss.slug.toLowerCase() === 'the-big-idea'
  );

  if (!bigIdeaSubsection) {
    notFound();
  }


  // Step 2: Fetch all The Big Idea content
  const contentResponse = await newsApi.getNewsBySubsection(bigIdeaSubsection.id, {
    limit: 20,
    status: 'published'
  });

  const allContent = contentResponse.news ?? [];

  // Step 3: Transform data
  const transformedContent = transformNewsArray(allContent, 'The Big Idea');


  // Pass all content to client component
  return <TheBigIdeaClient episodes={transformedContent} />;
}

// Generate metadata for SEO
export async function generateMetadata() {
  return {
    title: 'The Big Idea - Podcasts | Voice of Healthcare',
    description: 'Explore groundbreaking healthcare ideas and innovations through in-depth discussions with industry thought leaders and experts.',
    keywords: 'the big idea, healthcare innovation, thought leadership, healthcare podcast',
    openGraph: {
      title: 'The Big Idea - Podcasts',
      description: 'Healthcare innovation and thought leadership podcast',
    },
  };
}