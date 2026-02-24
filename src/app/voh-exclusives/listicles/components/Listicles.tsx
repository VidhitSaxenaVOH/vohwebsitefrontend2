/**
 * Listicles Landing Page - Server Component
 * Path: app/voh-exclusives/listicles/page.tsx
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import ListiclesClient from './ListiclesClient';

export default async function ListiclesPage() {

  // Step 1: Get VOH Exclusives section and find Listicles subsection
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

  // Find Listicles subsection
  const listiclesSubsection = vohExclusivesSection.subsections?.find(
    (ss) => ss.slug.toLowerCase() === 'listicles'
  );

  if (!listiclesSubsection) {
    notFound();
  }


  // Step 2: Fetch all Listicles
  const articlesResponse = await newsApi.getNewsBySubsection(listiclesSubsection.id, {
    limit: 20,
    status: 'published'
  });

  const allArticles = articlesResponse.news ?? [];

  // Step 3: Transform data
  const transformedArticles = transformNewsArray(allArticles, 'Listicles');


  // Pass all articles to client component
  return <ListiclesClient articles={transformedArticles} />;
}

// Generate metadata for SEO
export async function generateMetadata() {
  return {
    title: 'Listicles - VOH Exclusives | Voice of Healthcare',
    description: 'Curated lists and roundups covering healthcare trends, innovations, and industry insights in an easy-to-digest format.',
    keywords: 'healthcare listicles, healthcare lists, healthcare roundups, industry insights',
    openGraph: {
      title: 'Listicles - VOH Exclusives',
      description: 'Curated healthcare lists and roundups',
    },
  };
}