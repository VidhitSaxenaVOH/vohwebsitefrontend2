/**
 * VOH Exclusives Main Page
 * Path: app/voh-exclusives/page.tsx
 * 
 * Shows all subsections with data from API
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import { notFound } from 'next/navigation';
import WhyChooseUs from '@/app/home/components/WhyChooseUs';
import Heading from '@/app/components/heading';
import Exclusives from '../Home/components/VohExclusives'
// Import preview components
import ListiclesPreview from './components/Listicles';
import BrandInFocusPreview from './components/BrandInFocus';
import IdeaLeaderPreview from './components/IdeaLeader';
import EditorialsPreview from './components/Editorials';

export default async function VOHExclusivesPage() {
  console.log('📊 Loading VOH Exclusives main page...');

  // Step 1: Get VOH Exclusives section with all subsections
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

  console.log('✅ VOH Exclusives section found with', vohExclusivesSection.subsections.length, 'subsections');

  // Step 2: Find each subsection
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

  // Step 3: Fetch articles for each subsection (in parallel)
  const [
    brandInFocusData,
    ideaLeaderData,
    editorialsData,
    listiclesData,
    knowledgeHubData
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
      ? newsApi.getNewsBySubsection(knowledgeHubSubsection.id, { limit: 5, status: 'published' })
      : Promise.resolve({ news: [] })
  ]);

  console.log('✅ Fetched articles:', {
    brandInFocus: brandInFocusData.news.length,
    ideaLeader: ideaLeaderData.news.length,
    editorials: editorialsData.news.length,
    listicles: listiclesData.news.length,
    knowledgeHub: knowledgeHubData.news.length
  });

  // Step 4: Transform data
  const transformedBrandInFocus = transformNewsArray(brandInFocusData.news, 'Brand in Focus');
  const transformedIdeaLeader = transformNewsArray(ideaLeaderData.news, 'Idea Leader');
  const transformedEditorials = transformNewsArray(editorialsData.news, 'Editorials');
  const transformedListicles = transformNewsArray(listiclesData.news, 'Listicles');
  const transformedKnowledgeHub = transformNewsArray(knowledgeHubData.news, 'Knowledge Hub');

  return (
    <>
      {/* Page Header */}
      {/* <Heading title="VOH EXCLUSIVES" /> */}
    <Exclusives />
      {/* Hero/Banner Section - You can add a banner here if needed */}
      {/* <section className="bg-gradient-to-br from-[#03A8BF]/10 to-[#EBF2F3] py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p 
            className="text-gray-700 text-base md:text-lg max-w-3xl mx-auto"
            style={{ fontFamily: 'var(--font-ibm)' }}
          >
            Exclusive insights, thought leadership, and curated content from Voice of Healthcare
          </p>
        </div>
      </section> */}

      {/* Listicles Preview */}
      {transformedListicles.length > 0 && (
        <ListiclesPreview articles={transformedListicles} />
      )}

      {/* Brand in Focus Preview */}
      {transformedBrandInFocus.length > 0 && (
        <BrandInFocusPreview articles={transformedBrandInFocus} />
      )}

      {/* Idea Leader Preview */}
      {transformedIdeaLeader.length > 0 && (
        <IdeaLeaderPreview articles={transformedIdeaLeader} />
      )}

      {/* Editorials Preview */}
      {transformedEditorials.length > 0 && (
        <EditorialsPreview articles={transformedEditorials} />
      )}

      {/* Knowledge Hub Preview - TODO: Create component when design is available */}
      {/* {transformedKnowledgeHub.length > 0 && (
        <KnowledgeHubPreview articles={transformedKnowledgeHub} />
      )} */}

      {/* Why Choose Us */}
      <WhyChooseUs />
    </>
  );
}

// Generate metadata for SEO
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