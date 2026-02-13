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
  console.log('📊 Loading Listicles page...');

  // Step 1: Get VOH Exclusives section and find Listicles subsection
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

  // Find Listicles subsection
  const listiclesSubsection = vohExclusivesSection.subsections?.find(
    (ss) => ss.slug.toLowerCase() === 'listicles'
  );

  if (!listiclesSubsection) {
    console.error('❌ Listicles subsection not found');
    console.error('   Available subsections:', vohExclusivesSection.subsections?.map(ss => ss.slug));
    notFound();
  }

  console.log('✅ Listicles subsection found:', listiclesSubsection.name, '(id:', listiclesSubsection.id + ')');

  // Step 2: Fetch all Listicles
  const articlesResponse = await newsApi.getNewsBySubsection(listiclesSubsection.id, {
    limit: 20,
    status: 'published'
  });

  const allArticles = articlesResponse.news;
  console.log('✅ Fetched', allArticles.length, 'Listicles');

  // Step 3: Transform data
  const transformedArticles = transformNewsArray(allArticles, 'Listicles');

  console.log('📊 Total articles:', transformedArticles.length);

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