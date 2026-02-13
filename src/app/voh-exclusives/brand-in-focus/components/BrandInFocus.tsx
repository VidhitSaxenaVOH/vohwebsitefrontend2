/**
 * Brand in Focus Landing Page - Server Component
 * Path: app/voh-exclusives/brand-in-focus/page.tsx
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import BrandInFocusClient from './BrandInFocusClient';

export default async function BrandInFocusPage() {
  console.log('📊 Loading Brand in Focus page...');

  // Step 1: Get VOH Exclusives section and find Brand in Focus subsection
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

  // Find Brand in Focus subsection
  const brandInFocusSubsection = vohExclusivesSection.subsections?.find(
    (ss) => ss.slug.toLowerCase() === 'brand-in-focus'
  );

  if (!brandInFocusSubsection) {
    console.error('❌ Brand in Focus subsection not found');
    console.error('   Available subsections:', vohExclusivesSection.subsections?.map(ss => ss.slug));
    notFound();
  }

  console.log('✅ Brand in Focus subsection found:', brandInFocusSubsection.name, '(id:', brandInFocusSubsection.id + ')');

  // Step 2: Fetch all Brand in Focus articles
  const articlesResponse = await newsApi.getNewsBySubsection(brandInFocusSubsection.id, {
    limit: 20,
    status: 'published'
  });

  const allArticles = articlesResponse.news;
  console.log('✅ Fetched', allArticles.length, 'Brand in Focus articles');

  // Step 3: Transform data
  const transformedArticles = transformNewsArray(allArticles, 'Brand in Focus');

  console.log('📊 Total articles:', transformedArticles.length);

  // Pass all articles to client component
  return <BrandInFocusClient articles={transformedArticles} />;
}

// Generate metadata for SEO
export async function generateMetadata() {
  return {
    title: 'Brand in Focus - VOH Exclusives | Voice of Healthcare',
    description: 'Explore featured brands making an impact in healthcare. In-depth coverage of innovative companies and their contributions to the healthcare industry.',
    keywords: 'healthcare brands, brand focus, healthcare companies, industry leaders',
    openGraph: {
      title: 'Brand in Focus - VOH Exclusives',
      description: 'Featured brands making an impact in healthcare',
    },
  };
}