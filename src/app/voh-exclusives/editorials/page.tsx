/**
 * Editorials Landing Page - Dynamic with API Integration
 * Path: app/voh-exclusives/editorials/page.tsx
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import EditorialsClient from './EditorialsClient';

export default async function EditorialsPage() {
  console.log('📊 Loading Editorials page...');

  // Step 1: Get VOH Exclusives section and find Editorials subsection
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

  // Find Editorials subsection
  const editorialsSubsection = vohExclusivesSection.subsections?.find(
    (ss) => ss.slug.toLowerCase() === 'editorials'
  );

  if (!editorialsSubsection) {
    console.error('❌ Editorials subsection not found');
    console.error('   Available subsections:', vohExclusivesSection.subsections?.map(ss => ss.slug));
    notFound();
  }

  console.log('✅ Editorials subsection found:', editorialsSubsection.name, '(id:', editorialsSubsection.id + ')');

  // Step 2: Fetch all Editorials
  const articlesResponse = await newsApi.getNewsBySubsection(editorialsSubsection.id, {
    limit: 20,
    status: 'published'
  });

  const allArticles = articlesResponse.news;
  console.log('✅ Fetched', allArticles.length, 'Editorials');

  // Step 3: Transform data
  const transformedArticles = transformNewsArray(allArticles, 'Editorials');

  console.log('📊 Total editorials:', transformedArticles.length);

  // Pass all articles to client component
  return <EditorialsClient articles={transformedArticles} />;
}

// Generate metadata for SEO
export async function generateMetadata() {
  return {
    title: 'Editorials - VOH Exclusives | Voice of Healthcare',
    description: 'Expert editorial perspectives on healthcare trends, policies, and innovations from the Voice of Healthcare editorial team.',
    keywords: 'healthcare editorials, healthcare opinion, healthcare analysis, VOH team',
    openGraph: {
      title: 'Editorials - VOH Exclusives',
      description: 'Expert editorial perspectives on healthcare',
    },
  };
}