/**
 * Web Stories Section - Server Component FIXED
 * Fetches web stories from API WITH content_blocks
 * No subsections - direct links to external CTAs
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import WebStoriesCarousel from '@/components/webstories/WebStoriesCarousel';

interface WebStory {
  id: number;
  title: string;
  image: string;
  ctaUrl: string;
  ctaText: string;
}

export default async function WebStories() {
  console.log('📊 Loading Web Stories section...');

  // Step 1: Get Web Stories section
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: false });
  const webStoriesSection = sectionsResponse.sections.find(
    (s) => s.slug.toLowerCase() === 'web-stories'
  );

  if (!webStoriesSection) {
    console.error('❌ Web Stories section not found');
    return null; // Don't show section if not found
  }

  console.log('✅ Web Stories section found:', webStoriesSection.name, '(id:', webStoriesSection.id + ')');

  // Step 2: Fetch web stories WITH CONTENT BLOCKS
  const webStoriesData = await newsApi.getNewsBySection(webStoriesSection.id, {
    limit: 10, // Get up to 10 stories for carousel
    status: 'published',
    include_content_blocks: true // ← THIS IS THE FIX!
  } as any); // Type cast if TypeScript complains

  const allStories = webStoriesData.news;
  console.log('✅ Fetched', allStories.length, 'web stories');

  // Step 3: Transform data to extract CTA info
  const transformedStories: WebStory[] = allStories
    .map((story) => {
      console.log('\n🔍 Processing Story:', story.id, story.title);
      console.log('Content Blocks:', story.content_blocks?.length || 0);

      // Find CTA block
      const ctaBlock = story.content_blocks?.find(
        (block) => block.block_type === 'cta'
      );

      console.log('CTA Block Found:', !!ctaBlock);

      // Extract CTA URL and button text from metadata
      // Cast metadata to any to access dynamic properties
      const metadata = ctaBlock?.metadata as any;
      console.log(metadata);
      const ctaUrl = metadata?.url || '#';
      const ctaText = metadata?.button_text || 'Read More';

      console.log('✅ Extracted URL:', ctaUrl);
      console.log('✅ Extracted Text:', ctaText);

      // Validate that we have required data
      if (!story.title || !story.hero_image) {
        console.warn('⚠️ Skipping story with missing data:', story.id);
        return null;
      }

      return {
        id: story.id,
        title: story.title,
        image: story.hero_image,
        ctaUrl,
        ctaText
      };
    })
    .filter((story): story is WebStory => story !== null); // Remove null entries

  console.log('📊 Transformed stories:', transformedStories.length);

  if (transformedStories.length === 0) {
    return null; // Don't show section if no stories
  }

  return (
    <section className="bg-[#EBF2F3]">
      <div className="w-full bg-[#333333]/80 px-2 sm:px-4 md:px-12 lg:px-20 py-4 sm:py-6 md:py-8 rounded-[20px] sm:rounded-[40px] md:rounded-[40px]">
        <div>
          {/* Heading */}
          <div className="text-center mb-2 sm:mb-4">
            <h1
              className="text-white text-2xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[52px] font-extrabold tracking-wide"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              WEB STORIES
            </h1>
          </div>

          {/* Carousel */}
          <div className="max-w-6xl mx-auto">
            <WebStoriesCarousel stories={transformedStories} />
          </div>
        </div>
      </div>
    </section>
  );
}