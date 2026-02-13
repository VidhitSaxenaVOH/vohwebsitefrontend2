/**
 * Insights Landing Page - Dynamic with API Integration
 * Path: app/insights/page.tsx
 * 
 * Features:
 * - Fetches insights from API (section-based)
 * - All insights are text type (no subsections)
 * - Top 3 in hero layout, rest in grid
 * - Working Load More functionality
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import InsightsClient from './InsightsClient';

// Separate component for empty state
function EmptyState() {
  return (
    <section className="bg-[#EBF2F3]">
      <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
        <div className="py-8 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-black text-[#5D5D5D] text-center mb-8 uppercase"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Insights
          </h2>
          <p className="text-center text-gray-500 text-xl">No insights available yet.</p>
        </div>
      </div>
    </section>
  );
}

export default async function InsightsPage() {
  console.log('📊 Loading Insights page...');

  // Step 1: Get Insights section
  const sectionsResponse = await sectionsApi.getAllSections();
  const insightsSection = sectionsResponse.sections.find(
    (s) => s.slug.toLowerCase() === 'insights'
  );

  if (!insightsSection) {
    console.error('❌ Insights section not found');
    notFound();
  }

  console.log('✅ Insights section found:', insightsSection.name);

  // Step 2: Fetch all insights
  const insightsResponse = await newsApi.getNewsBySection(insightsSection.id, {
    limit: 100, // Fetch more initially
    status: 'published'
  });

  const allInsights = insightsResponse.news;
  console.log('✅ Fetched', allInsights.length, 'insights');

  // If no insights found, return empty state
  if (!allInsights || allInsights.length === 0) {
    return <EmptyState />;
  }

  // Step 3: Transform data
  const transformedInsights = transformNewsArray(allInsights, 'Insights');

  console.log('📊 Total insights:', transformedInsights.length);

  // Pass data to client component
  return <InsightsClient insights={transformedInsights} />;
}

// Generate metadata for SEO
export async function generateMetadata() {
  return {
    title: 'Insights - Voice of Healthcare',
    description: 'Explore in-depth insights, analysis, and thought leadership on healthcare trends, innovations, and industry developments.',
    keywords: 'healthcare insights, medical analysis, healthcare trends, industry insights',
    openGraph: {
      title: 'Healthcare Insights - VOH Network',
      description: 'In-depth analysis and thought leadership on healthcare trends and innovations.',
    },
  };
}