// /**
//  * Web Stories Section - Server Component
//  * Fetches web stories directly from /api/news/web-stories
//  */

// import React from 'react';
// import { newsApi } from '@/services/api/news.api';
// import WebStoriesCarousel from '@/components/webstories/WebStoriesCarousel';

// interface WebStory {
//   id: number;
//   title: string;
//   image: string;
//   ctaUrl: string;
//   ctaText: string;
// }

// export default async function WebStories() {

//   // Fetch web stories directly from the dedicated endpoint
//   let allStories: Awaited<ReturnType<typeof newsApi.getWebStories>>['web_stories'] = [];
//   try {
//     const webStoriesData = await newsApi.getWebStories({ status: 'published', limit: 10 });
//     allStories = webStoriesData?.web_stories ?? [];
//   } catch {
//     return null;
//   }

//   // Sort by published_at descending and take only the 5 latest
//   const latestStories = [...allStories]
//     .sort((a, b) => {
//       const dateA = new Date(a.published_at || a.created_at || 0).getTime();
//       const dateB = new Date(b.published_at || b.created_at || 0).getTime();
//       return dateB - dateA;
//     })
//     .slice(0, 5);

//   // Transform data to extract CTA info from content_blocks
//   const transformedStories: WebStory[] = latestStories
//     .map((story) => {
//       // Validate required data
//       if (!story.title || !story.hero_image) {
//         return null;
//       }

//       // Find CTA block
//       const ctaBlock = story.content_blocks?.find(
//         (block) => block.block_type === 'cta'
//       );

//       // Extract CTA URL and button text from metadata
//       const metadata = ctaBlock?.metadata as { url?: string; button_text?: string } | undefined;
//       const ctaUrl = metadata?.url || '#';
//       const ctaText = metadata?.button_text || 'Read More';

//       return {
//         id: story.id,
//         title: story.title,
//         image: story.hero_image as string,
//         ctaUrl,
//         ctaText,
//       };
//     })
//     .filter((story): story is WebStory => story !== null);


//   if (transformedStories.length === 0) {
//     return null;
//   }

//   return (
//     <section className="bg-[#EBF2F3]">
//       <div className="w-full bg-[#333333]/80 px-2 sm:px-4 md:px-12 lg:px-20 py-4 sm:py-6 md:py-8 rounded-[20px] sm:rounded-[40px] md:rounded-[40px]">
//         <div>
//           {/* Heading */}
//           <div className="text-center mb-2 sm:mb-4">
//             <h1
//               className="text-white text-2xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[52px] font-extrabold tracking-wide"
//               style={{ fontFamily: 'var(--font-poppins)' }}
//             >
//               WEB STORIES
//             </h1>
//           </div>

//           {/* Carousel */}
//           <div className="max-w-6xl mx-auto">
//             <WebStoriesCarousel stories={transformedStories} />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


/**
 * Web Stories Section - Server Component
 * Fetches web stories directly from /api/news/web-stories
 */

import React from 'react';
import { newsApi } from '@/services/api/news.api';
import WebStoriesCarousel from '@/components/webstories/WebStoriesCarousel';

interface WebStory {
  id: number;
  title: string;
  image: string;
  ctaUrl: string;
  ctaText: string;
}

export default async function WebStories() {

  // Fetch web stories directly from the dedicated endpoint
  let allStories: Awaited<ReturnType<typeof newsApi.getWebStories>>['web_stories'] = [];
  try {
    const webStoriesData = await newsApi.getWebStories({ status: 'published', limit: 10 });
    allStories = webStoriesData?.web_stories ?? [];
  } catch {
    return null;
  }

  // Sort by published_at descending and take only the 5 latest
  const latestStories = [...allStories]
    .sort((a, b) => {
      const dateA = new Date(a.published_at || a.created_at || 0).getTime();
      const dateB = new Date(b.published_at || b.created_at || 0).getTime();
      return dateB - dateA;
    })
    .slice(0, 5);

  // Transform data to extract CTA info from content_blocks
  const transformedStories: WebStory[] = latestStories
    .map((story) => {
      if (!story.title || !story.hero_image) {
        return null;
      }

      const ctaBlock = story.content_blocks?.find(
        (block) => block.block_type === 'cta'
      );

      const metadata = ctaBlock?.metadata as { url?: string; button_text?: string } | undefined;
      const ctaUrl = metadata?.url || '#';
      const ctaText = metadata?.button_text || 'Read More';

      return {
        id: story.id,
        title: story.title,
        image: story.hero_image as string,
        ctaUrl,
        ctaText,
      };
    })
    .filter((story): story is WebStory => story !== null);


  if (transformedStories.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#EBF2F3]">
      <div className="w-full bg-[#333333]/80 px-2 sm:px-4 md:px-12 lg:px-20 xl:px-24 py-4 sm:py-6 md:py-8 rounded-[20px] sm:rounded-[40px] md:rounded-[40px] overflow-hidden xl:overflow-visible">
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
          <div className="max-w-6xl mx-auto xl:overflow-visible">
            <WebStoriesCarousel stories={transformedStories} />
          </div>
        </div>
      </div>
    </section>
  );
}