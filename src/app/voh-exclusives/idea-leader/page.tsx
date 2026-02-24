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

export const dynamic = 'force-dynamic';

export default async function IdeaLeaderPage() {

  // Step 1: Get VOH Exclusives section and find Idea Leader subsection
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  const vohExclusivesSection = (sectionsResponse.sections ?? []).find(
    (s) => s.slug.toLowerCase() === 'voh-exclusives'
  );

  if (!vohExclusivesSection) {
    notFound();
  }

  if (!vohExclusivesSection.subsections || vohExclusivesSection.subsections.length === 0) {
    notFound();
  }

  // Find Idea Leader subsection
  const ideaLeaderSubsection = vohExclusivesSection.subsections?.find(
    (ss) => ss.slug.toLowerCase() === 'idea-leader'
  );

  if (!ideaLeaderSubsection) {
    notFound();
  }


  // Step 2: Fetch all Idea Leader articles
  const articlesResponse = await newsApi.getNewsBySubsection(ideaLeaderSubsection.id, {
    limit: 20,
    status: 'published'
  });

  const allArticles = articlesResponse.news ?? [];

  // Step 3: Transform data
  const transformedArticles = transformNewsArray(allArticles, 'Idea Leader');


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