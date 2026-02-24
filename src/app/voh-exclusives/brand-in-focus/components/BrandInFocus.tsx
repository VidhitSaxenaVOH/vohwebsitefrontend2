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

  // Step 1: Get VOH Exclusives section and find Brand in Focus subsection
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

  // Find Brand in Focus subsection
  const brandInFocusSubsection = vohExclusivesSection.subsections?.find(
    (ss) => ss.slug.toLowerCase() === 'brand-in-focus'
  );

  if (!brandInFocusSubsection) {
    notFound();
  }


  // Step 2: Fetch all Brand in Focus articles
  const articlesResponse = await newsApi.getNewsBySubsection(brandInFocusSubsection.id, {
    limit: 20,
    status: 'published'
  });

  const allArticles = articlesResponse.news ?? [];

  // Step 3: Transform data
  const transformedArticles = transformNewsArray(allArticles, 'Brand in Focus');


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