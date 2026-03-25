import WhyChooseUs from '@/app/home/components/WhyChooseUs';
import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import InsightsClient from './components/InsightsClient';

export const revalidate = 60;

export const dynamic = 'force-dynamic';

export default async function InsightsPage() {
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  const vohExclusivesSection = (sectionsResponse.sections ?? []).find(
    (s) => s.slug.toLowerCase() === 'voh-exclusives'
  );

  if (!vohExclusivesSection?.subsections) return notFound();

  const insightsSubsection = vohExclusivesSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'insights'
  );

  const insightsData = insightsSubsection
    ? await newsApi.getNewsBySubsection(insightsSubsection.id, { limit: 20, status: 'published' })
    : { news: [] };

  const articles = transformNewsArray(insightsData.news, 'Insights');

  return (
    <>
      <InsightsClient articles={articles} />
      <WhyChooseUs />
    </>
  );
}

export async function generateMetadata() {
  return {
    title: 'Insights | VOH Exclusives | Voice of Healthcare',
    description: 'In-depth healthcare insights, analysis and expert perspectives from Voice of Healthcare.',
  };
}
