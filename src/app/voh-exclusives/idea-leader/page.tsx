/**
 * Idea Leader Landing Page - Server Component
 * Path: app/voh-exclusives/idea-leader/page.tsx
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import IdeaLeaderClient from './IdeaLeaderClient';

export default async function IdeaLeaderPage() {
  console.log('📊 Loading Idea Leader page...');

  // Step 1: Get VOH Exclusives section and find Idea Leader subsection
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  const vohExclusivesSection = sectionsResponse.sections.find(
    (s) => s.slug.toLowerCase() === 'voh-exclusives'
  );

  if (!vohExclusivesSection) {
    console.error('❌ VOH Exclusives section not found');
    notFound();
  }

  if (!vohExclusivesSection.subsections || vohExclusivesSection.subsections.length === 0) {
    console.error('❌ VOH Exclusives has no subsections!');
    notFound();
  }

  // Find Idea Leader subsection
  const ideaLeaderSubsection = vohExclusivesSection.subsections?.find(
    (ss) => ss.slug.toLowerCase() === 'idea-leader'
  );

  if (!ideaLeaderSubsection) {
    console.error('❌ Idea Leader subsection not found');
    console.error('   Available subsections:', vohExclusivesSection.subsections?.map(ss => ss.slug));
    notFound();
  }

  console.log('✅ Idea Leader subsection found:', ideaLeaderSubsection.name, '(id:', ideaLeaderSubsection.id + ')');

  // Step 2: Fetch all Idea Leader articles
  const articlesResponse = await newsApi.getNewsBySubsection(ideaLeaderSubsection.id, {
    limit: 20,
    status: 'published'
  });

  const allArticles = articlesResponse.news;
  console.log('✅ Fetched', allArticles.length, 'Idea Leader articles');

  // Step 3: Transform data
  const transformedArticles = transformNewsArray(allArticles, 'Idea Leader');

  console.log('📊 Total articles:', transformedArticles.length);

  // Pass all articles to client component
  return <IdeaLeaderClient articles={transformedArticles} />;
}

// Generate metadata for SEO
export async function generateMetadata() {
  return {
    title: 'Idea Leader - VOH Exclusives | Voice of Healthcare',
    description: 'Insights and perspectives from healthcare thought leaders and industry innovators shaping the future of healthcare.',
    keywords: 'healthcare leaders, thought leadership, healthcare innovation, industry experts',
    openGraph: {
      title: 'Idea Leader - VOH Exclusives',
      description: 'Insights from healthcare thought leaders and innovators',
    },
  };
}