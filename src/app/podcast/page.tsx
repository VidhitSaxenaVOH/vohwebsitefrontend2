/**
 * Podcast Main Page
 * Path: app/podcast/page.tsx
 * 
 * Podcast section has three subsections:
 * - The Big Idea
 * - Bold Voices
 * - Voice of Change
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';

// Import components
import PartnershipOpportunities from '@/app/home/components/PartnershipOpportunities';
// import Heading from '@/app/podcast/components/Heading';
// import Podcast from '@/app/home/components/Podcast';
import BigIdeaPreview from './components/BigIdeaPreview';
import BoldVoicesPreview from './components/BoldVoicesPreview';
import VoiceOfChangePreview from './components/VoiceOfChangePreview';
import CompassionateVoicesPreview from './components/CompassionateVoicesPreview';
import VoicesOfCardiologyPreview from './components/VoicesOfCardiologyPreview';
import NewsTicker from '../home/components/NewsTicker';
import Podcast from './components/Podcast';

export const dynamic = 'force-dynamic';

export default async function PodcastPage() {

  // Step 1: Get Podcast section with subsections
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


  // Step 2: Find subsections
  const bigIdeaSubsection = podcastSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'the-big-idea'
  );
  
  const boldVoicesSubsection = podcastSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'bold-voices'
  );
  
  const voiceOfChangeSubsection = podcastSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'voice-of-change'
  );

   const compassionateVoicesSubsection = podcastSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'compassionate-voices'
  );

  const voicesOfCardiologySubsection = podcastSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'voices-of-cardiology'
  );

  // Step 3: Fetch articles for each subsection separately (in parallel)
  const [bigIdeaData, boldVoicesData, voiceOfChangeData, compassionateVoicesData, voicesOfCardiologyData] = await Promise.all([
    bigIdeaSubsection
      ? newsApi.getNewsBySubsection(bigIdeaSubsection.id, {
          limit: 3,
          status: 'published'
        })
      : Promise.resolve({ news: [] }),
    boldVoicesSubsection
      ? newsApi.getNewsBySubsection(boldVoicesSubsection.id, {
          limit: 3,
          status: 'published'
        })
      : Promise.resolve({ news: [] }),
    voiceOfChangeSubsection
      ? newsApi.getNewsBySubsection(voiceOfChangeSubsection.id, {
          limit: 3,
          status: 'published'
        })
      : Promise.resolve({ news: [] }),
      compassionateVoicesSubsection
      ? newsApi.getNewsBySubsection(compassionateVoicesSubsection.id, {
          limit: 3,
          status: 'published'
        })
      : Promise.resolve({ news: [] }),
    voicesOfCardiologySubsection
      ? newsApi.getNewsBySubsection(voicesOfCardiologySubsection.id, {
          limit: 3,
          status: 'published'
        })
      : Promise.resolve({ news: [] })
  ]);


  // Step 4: Transform data
  const bigIdeaArticles = transformNewsArray(bigIdeaData.news, 'The Big Idea');
  const boldVoicesArticles = transformNewsArray(boldVoicesData.news, 'Bold Voices');
  const voiceOfChangeArticles = transformNewsArray(voiceOfChangeData.news, 'Voice of Change');
  const compassionateVoicesArticles = transformNewsArray(compassionateVoicesData.news, 'Compassionate Voices');
  const voicesOfCardiologyArticles = transformNewsArray(voicesOfCardiologyData.news, 'Voices of Cardiology');
  return (
    <>
    {/* <NewsTicker /> */}
      {/* Page Header */}
      {/* <Heading title="PODCASTS" /> */}
      
      {/* Hero/Banner - If you have one */}
      {/* <Podcast /> */}
      <Podcast />

      {/* The Big Idea Preview */}
      {bigIdeaArticles.length > 0 && (
        <BigIdeaPreview articles={bigIdeaArticles} />
      )}

      {/* Bold Voices Preview */}
      {boldVoicesArticles.length > 0 && (
        <BoldVoicesPreview articles={boldVoicesArticles} />
      )}

      {compassionateVoicesArticles.length > 0 && (
        <CompassionateVoicesPreview articles={compassionateVoicesArticles} />
      )}
      {/* Voices of Cardiology Preview */}
      {voicesOfCardiologyArticles.length > 0 && (
        <VoicesOfCardiologyPreview articles={voicesOfCardiologyArticles} />
      )}

      {/* Voice of Change Preview */}
      {voiceOfChangeArticles.length > 0 && (
        <VoiceOfChangePreview articles={voiceOfChangeArticles} />
      )}

      {/* Partnership Opportunities */}
      <PartnershipOpportunities />
    </>
  );
}

// Generate metadata for SEO
export async function generateMetadata() {
  return {
    title: 'Podcasts | Voice of Healthcare',
    description: 'Listen to exclusive healthcare podcasts featuring thought leaders, experts, and innovators discussing the latest trends and insights in healthcare.',
    keywords: 'healthcare podcasts, medical podcasts, big idea, bold voices, voice of change',
    openGraph: {
      title: 'Podcasts - Voice of Healthcare',
      description: 'Exclusive healthcare podcasts and discussions',
    },
  };
}