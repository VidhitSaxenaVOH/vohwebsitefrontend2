/**
 * Main News Page with Subsection API Integration
 * Path: app/news/page.tsx
 * 
 * Fetches news for each News subsection using dedicated API
 */

'use client';

import React, { useEffect, useState } from "react";
import NewsSection from "./components/NewsSection";
import NewsTicker from "../home/components/NewsTicker";
import NewsletterSubscription from "./components/NewsletterSubscription";
import Heading from "./components/Heading";
import LatestNews from "./components/LatestNews";
import WhyChooseUs from "../home/components/WhyChooseUs";
import { useSections } from "@/hooks/useSections";
import { useSubsections } from "@/hooks/useSubsections";
import { newsApi } from "@/services/api/news.api";
import type { News } from "@/types/news.types";

interface SubsectionNewsData {
  subsectionId: number;
  subsectionName: string;
  subsectionSlug: string;
  news: News[];
  loading: boolean;
}

const NewsPage = () => {
  // Step 1: Find the "News" section
  const { sections, loading: sectionsLoading } = useSections();
  const newsSection = sections.find(s => s.name.toLowerCase() === 'news');
  
  // Step 2: Get subsections for the News section
  const { subsections, loading: subsectionsLoading } = useSubsections(newsSection?.id || null);
  const [subsectionsNews, setSubsectionsNews] = useState<SubsectionNewsData[]>([]);

  // Step 3: Fetch news for each subsection
  useEffect(() => {
    const fetchAllSubsectionsNews = async () => {
      if (subsections.length === 0) return;

      console.log('📰 Fetching news for', subsections.length, 'News subsections...');

      // Initialize subsections with loading state
      const initialSubsections: SubsectionNewsData[] = subsections.map((subsection: { id: number; name: string; slug: string; }) => ({
        subsectionId: subsection.id,
        subsectionName: subsection.name,
        subsectionSlug: subsection.slug,
        news: [],
        loading: true
      }));
      setSubsectionsNews(initialSubsections);

      // Fetch news for each subsection in parallel
      const promises = subsections.map(async (subsection: { id: number; name: string; slug: string; }) => {
        try {
          const response = await newsApi.getNewsBySubsection(subsection.id, { 
            limit: 4,  // Get 4 news items per subsection
            status: 'published' 
          });
          
          console.log(`✅ ${subsection.name}:`, response.news.length, 'articles');
          
          return {
            subsectionId: subsection.id,
            subsectionName: subsection.name,
            subsectionSlug: subsection.slug,
            news: response.news,
            loading: false
          };
        } catch (error) {
          console.error(`❌ Error fetching news for ${subsection.name}:`, error);
          return {
            subsectionId: subsection.id,
            subsectionName: subsection.name,
            subsectionSlug: subsection.slug,
            news: [],
            loading: false
          };
        }
      });

      const results = await Promise.all(promises);
      setSubsectionsNews(results);
      
      console.log('✅ All subsections loaded!');
    };

    fetchAllSubsectionsNews();
  }, [subsections]);

  // Loading state
  if (sectionsLoading || subsectionsLoading) {
    return (
      <>
        <NewsTicker />
        <NewsletterSubscription />
        <Heading />
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="animate-pulse space-y-12">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i}>
                <div className="h-8 bg-gray-200 rounded w-1/4 mb-6" />
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((j) => (
                    <div key={j} className="space-y-3">
                      <div className="aspect-video bg-gray-200 rounded" />
                      <div className="h-4 bg-gray-200 rounded" />
                      <div className="h-4 bg-gray-200 rounded w-2/3" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  // If no News section found
  if (!newsSection) {
    return (
      <>
        <NewsTicker />
        <NewsletterSubscription />
        <Heading />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <p className="text-gray-500 text-xl">News section not found.</p>
        </div>
        <WhyChooseUs />
      </>
    );
  }

  // If no subsections found
  if (subsections.length === 0 && !subsectionsLoading) {
    return (
      <>
        <NewsTicker />
        <NewsletterSubscription />
        <Heading />
        <LatestNews />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <p className="text-gray-500 text-xl">No news subsections available.</p>
        </div>
        <WhyChooseUs />
      </>
    );
  }

  return (
    <>
      <NewsTicker />
      <NewsletterSubscription />
      <Heading />
      <LatestNews />

      {/* Render subsections dynamically from API */}
      {subsectionsNews.map((subsectionData) => {
        // Skip if no news for this subsection and not loading
        if (subsectionData.news.length === 0 && !subsectionData.loading) {
          return null;
        }

        return (
          <NewsSection
            key={subsectionData.subsectionId}
            title={subsectionData.subsectionName.toUpperCase()}
            categorySlug={subsectionData.subsectionSlug}
            newsItems={subsectionData.news}
            loading={subsectionData.loading}
            limit={4}
          />
        );
      })}

      <WhyChooseUs />
    </>
  );
};

export default NewsPage;