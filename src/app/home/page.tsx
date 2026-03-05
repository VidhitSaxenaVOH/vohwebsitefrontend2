import React from 'react'
import dynamic from 'next/dynamic';

// Above-the-fold: loaded immediately (static imports)
import NewsTicker from '@/app/home/components/NewsTicker';
import NewsGridSection from '@/app/home/components/NewsGridSection';

// Below-the-fold: lazy-loaded to reduce initial JS bundle
const Events = dynamic(() => import('@/app/home/components/Events'));
const WhyChooseUs = dynamic(() => import('@/app/home/components/WhyChooseUs'));
const WebStories = dynamic(() => import('@/app/home/components/WebStories'));
const Exclusives = dynamic(() => import('@/app/home/components/VohExclusives'));
const Podcast = dynamic(() => import('@/app/home/components/Podcast'));
const SubmitStory = dynamic(() => import('@/app/home/components/SubmitStory'));
const LeadersVoices = dynamic(() => import('@/app/home/components/LeadersVoices'));
const TrustedLeaders = dynamic(() => import('@/app/home/components/TrustedLeaders'));
const Vohtv = dynamic(() => import('@/app/home/components/Vohtv'));
const PartnershipOpportunities = dynamic(() => import('@/app/home/components/PartnershipOpportunities'));
const VohProducts = dynamic(() => import('@/app/home/components/VohProducts'));

import { newsApi } from '@/services/api/news.api';
import type { News } from '@/types/news.types';

interface TickerNewsItem {
  id: number;
  title: string;
  created_at: string;
  url: string;
  hero_image?: string;
}

const page = async () => {
  // Fetch above-the-fold data server-side to eliminate loading skeletons
  let newsGridData: News[] | undefined;
  let tickerData: TickerNewsItem[] | undefined;

  // Timeout wrapper — don't block HTML delivery more than 2s
  const withTimeout = <T,>(promise: Promise<T>, ms: number): Promise<T> =>
    Promise.race([promise, new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), ms))]);

  try {
    const [gridResult, tickerResult] = await Promise.allSettled([
      withTimeout(newsApi.getNewsBySection(5), 2000),
      withTimeout(newsApi.getLatestNewsBySectionSlug('news', 3), 2000),
    ]);

    if (gridResult.status === 'fulfilled') {
      newsGridData = gridResult.value.news;
    }
    if (tickerResult.status === 'fulfilled') {
      tickerData = tickerResult.value.news.map((item: News) => ({
        id: item.id,
        title: item.title,
        created_at: item.created_at || item.date,
        url: item.url ?? '',
        hero_image: item.hero_image ?? undefined,
      }));
    }
  } catch {
    // Components will fall back to client-side fetching
  }

  return (
    <>
    <NewsTicker initialData={tickerData} />
    <NewsGridSection sectionId={2} initialData={newsGridData} />
    <Events/>
    <WhyChooseUs />
    <WebStories />
    <Exclusives />
    <Podcast />
    <SubmitStory />
    <LeadersVoices />
    <TrustedLeaders />
    <Vohtv />
    <VohProducts />
    <PartnershipOpportunities />
    </>
  )
}

export default page
