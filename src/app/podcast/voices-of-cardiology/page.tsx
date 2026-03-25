import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import VoicesOfCardiologyClient from './VoicesOfCardiologyClient';
import PartnershipOpportunities from '@/app/home/components/PartnershipOpportunities';

export const revalidate = 60;

export const dynamic = 'force-dynamic';

export default async function VoicesOfCardiologyPage() {
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  const podcastSection = (sectionsResponse.sections ?? []).find(
    (s) => s.slug.toLowerCase() === 'podcast'
  );

  if (!podcastSection) notFound();
  if (!podcastSection.subsections || podcastSection.subsections.length === 0) notFound();

  const subsection = podcastSection.subsections?.find(
    (ss) => ss.slug.toLowerCase() === 'voices-of-cardiology'
  );

  if (!subsection) notFound();

  const contentResponse = await newsApi.getNewsBySubsection(subsection.id, {
    limit: 20,
    status: 'published',
  });

  const transformedContent = transformNewsArray(contentResponse.news ?? [], 'Voices of Cardiology');

  return (
    <>
    <VoicesOfCardiologyClient episodes={transformedContent} />
    <PartnershipOpportunities />
    </>
  );
}

export async function generateMetadata() {
  return {
    title: 'Voices of Cardiology - Podcasts | Voice of Healthcare',
    description: 'Expert cardiologists and heart health professionals share insights, research, and patient stories in this dedicated cardiology podcast series.',
    keywords: 'cardiology podcast, heart health, cardiologist, cardiovascular, healthcare podcast',
    openGraph: {
      title: 'Voices of Cardiology - Podcasts',
      description: 'Expert cardiology insights and discussions',
    },
  };
}
