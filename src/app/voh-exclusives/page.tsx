/**
 * VOH Exclusives Main Page
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import WhyChooseUs from '@/app/home/components/WhyChooseUs';
import ListiclesPreview from './components/Listicles';
import BrandInFocusPreview from './components/BrandInFocus';
import IdeaLeaderPreview from './components/IdeaLeader';
import EditorialsPreview from './components/Editorials';
import KnowledgeHubPreview from './components/KnowledgeHub';
import InsightsPreview from './components/Insights';
import Heading from '@/app/podcast/components/Heading';
import Exclusives from './components/Exclusive';
export const dynamic = 'force-dynamic';

export default async function VOHExclusivesPage() {
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  const vohExclusivesSection = (sectionsResponse.sections ?? []).find(
    (s) => s.slug.toLowerCase() === 'voh-exclusives'
  );

  if (!vohExclusivesSection) return notFound();
  if (!vohExclusivesSection.subsections || vohExclusivesSection.subsections.length === 0) return notFound();

  const brandInFocusSubsection = vohExclusivesSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'brand-in-focus'
  );
  const ideaLeaderSubsection = vohExclusivesSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'idea-leader'
  );
  const editorialsSubsection = vohExclusivesSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'editorials'
  );
  const listiclesSubsection = vohExclusivesSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'listicles'
  );
  const knowledgeHubSubsection = vohExclusivesSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'knowledge-hub'
  );
  const insightsSubsection = vohExclusivesSection.subsections.find(
    (ss) => ss.slug.toLowerCase() === 'insights'
  );

  const [
    brandInFocusData,
    ideaLeaderData,
    editorialsData,
    listiclesData,
    knowledgeHubData,
    insightsData,
  ] = await Promise.all([
    brandInFocusSubsection
      ? newsApi.getNewsBySubsection(brandInFocusSubsection.id, { limit: 6, status: 'published' })
      : Promise.resolve({ news: [] }),
    ideaLeaderSubsection
      ? newsApi.getNewsBySubsection(ideaLeaderSubsection.id, { limit: 4, status: 'published' })
      : Promise.resolve({ news: [] }),
    editorialsSubsection
      ? newsApi.getNewsBySubsection(editorialsSubsection.id, { limit: 4, status: 'published' })
      : Promise.resolve({ news: [] }),
    listiclesSubsection
      ? newsApi.getNewsBySubsection(listiclesSubsection.id, { limit: 5, status: 'published' })
      : Promise.resolve({ news: [] }),
    knowledgeHubSubsection
      ? newsApi.getNewsBySubsection(knowledgeHubSubsection.id, { limit: 6, status: 'published' })
      : Promise.resolve({ news: [] }),
    insightsSubsection
      ? newsApi.getNewsBySubsection(insightsSubsection.id, { limit: 4, status: 'published' })
      : Promise.resolve({ news: [] }),
  ]);

  const transformedBrandInFocus = transformNewsArray(brandInFocusData.news, 'Brand in Focus');
  const transformedIdeaLeader = transformNewsArray(ideaLeaderData.news, 'Idea Leader');
  const transformedEditorials = transformNewsArray(editorialsData.news, 'Editorials');
  const transformedListicles = transformNewsArray(listiclesData.news, 'Listicles');
  const transformedKnowledgeHub = transformNewsArray(knowledgeHubData.news, 'Knowledge Hub');
  const transformedInsights = transformNewsArray(insightsData.news, 'Insights');

  return (
    <section className='pt-2'>
    <Heading title="VOH-EXCLUSIVES" />
      {/* Hero carousel from Home */}
      <Exclusives />
      {/* Insights */}

      {transformedInsights.length > 0 && (
        <InsightsPreview articles={transformedInsights} />
      )}
      {/* Listicles */}
      <div id="listicles">
        {transformedListicles.length > 0 && (
          <ListiclesPreview articles={transformedListicles} />
        )}
      </div>

         {/* Editorials */}
      <div id="editorials">
        {transformedEditorials.length > 0 && (
          <EditorialsPreview articles={transformedEditorials} />
        )}
      </div>

      {/* Knowledge Hub */}
      <div id="knowledge-hub">
        {transformedKnowledgeHub.length > 0 && (
          <KnowledgeHubPreview articles={transformedKnowledgeHub} />
        )}
      </div>
      {/* Brand in Focus */}
      <div id="brand-in-focus">
        {transformedBrandInFocus.length > 0 && (
          <BrandInFocusPreview articles={transformedBrandInFocus} />
        )}
      </div>

      {/* Idea Leader */}
      <div id="idea-leader">
        {transformedIdeaLeader.length > 0 && (
          <IdeaLeaderPreview articles={transformedIdeaLeader} />
        )}
      </div>

     

      {/* Insights */}
      

      <WhyChooseUs />
    </section>
  );
}

export async function generateMetadata() {
  return {
    title: 'VOH Exclusives | Voice of Healthcare',
    description: 'Explore exclusive healthcare content including brand spotlights, thought leadership, editorials, listicles, and expert knowledge from Voice of Healthcare.',
    keywords: 'voh exclusives, healthcare insights, healthcare brands, healthcare editorials, healthcare thought leadership',
    openGraph: {
      title: 'VOH Exclusives - Voice of Healthcare',
      description: 'Exclusive healthcare content and insights',
    },
  };
}
