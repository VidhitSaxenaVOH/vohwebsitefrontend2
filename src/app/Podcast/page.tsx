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
import Heading from '@/app/podcast/components/Heading';
import Podcast from '@/app/home/components/Podcast';
import BigIdeaPreview from './components/BigIdeaPreview';
import BoldVoicesPreview from './components/BoldVoicesPreview';
import VoiceOfChangePreview from './components/VoiceOfChangePreview';

export default async function PodcastPage() {
  console.log('📊 Loading Podcast page...');

  // Step 1: Get Podcast section with subsections
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  const podcastSection = sectionsResponse.sections.find(
    (s) => s.slug.toLowerCase() === 'podcast'
  );

  if (!podcastSection) {
    console.error('❌ Podcast section not found');
    notFound();
  }

  if (!podcastSection.subsections || podcastSection.subsections.length === 0) {
    console.error('❌ Podcast has no subsections!');
    notFound();
  }

  console.log('✅ Podcast section found:', podcastSection.name, '(id:', podcastSection.id + ')');
  console.log('📋 Subsections available:', podcastSection.subsections.map(ss => ss.slug));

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

  console.log('📋 Subsections found:', {
    bigIdea: bigIdeaSubsection?.name || 'Not found',
    boldVoices: boldVoicesSubsection?.name || 'Not found',
    voiceOfChange: voiceOfChangeSubsection?.name || 'Not found'
  });

  // Step 3: Fetch articles for each subsection separately (in parallel)
  const [bigIdeaData, boldVoicesData, voiceOfChangeData] = await Promise.all([
    bigIdeaSubsection
      ? newsApi.getNewsBySubsection(bigIdeaSubsection.id, { 
          limit: 6, 
          status: 'published' 
        })
      : Promise.resolve({ news: [] }),
    boldVoicesSubsection
      ? newsApi.getNewsBySubsection(boldVoicesSubsection.id, { 
          limit: 6, 
          status: 'published' 
        })
      : Promise.resolve({ news: [] }),
    voiceOfChangeSubsection
      ? newsApi.getNewsBySubsection(voiceOfChangeSubsection.id, { 
          limit: 6, 
          status: 'published' 
        })
      : Promise.resolve({ news: [] })
  ]);

  console.log('✅ Fetched articles:', {
    bigIdea: bigIdeaData.news.length,
    boldVoices: boldVoicesData.news.length,
    voiceOfChange: voiceOfChangeData.news.length
  });

  // Step 4: Transform data
  const bigIdeaArticles = transformNewsArray(bigIdeaData.news, 'The Big Idea');
  const boldVoicesArticles = transformNewsArray(boldVoicesData.news, 'Bold Voices');
  const voiceOfChangeArticles = transformNewsArray(voiceOfChangeData.news, 'Voice of Change');

  return (
    <>
      {/* Page Header */}
      <Heading title="PODCASTS" />
      
      {/* Hero/Banner - If you have one */}
      <Podcast />

      {/* The Big Idea Preview */}
      {bigIdeaArticles.length > 0 && (
        <BigIdeaPreview articles={bigIdeaArticles} />
      )}

      {/* Bold Voices Preview */}
      {boldVoicesArticles.length > 0 && (
        <BoldVoicesPreview articles={boldVoicesArticles} />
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