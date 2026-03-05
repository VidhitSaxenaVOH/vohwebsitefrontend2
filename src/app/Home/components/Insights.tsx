'use client'

import Heading from '@/app/components/heading'
import React, { useCallback, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { useNewsBySection } from '@/hooks/useNews'
import SafeDate from '@/app/components/SafeDate'

const INITIAL_VISIBLE = 4;
const LOAD_MORE_COUNT = 4;

// Section ID for Insights
const INSIGHTS_SECTION_ID = 9;




const Insights = () => {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  // Fetch insights from API
  const { news, loading } = useNewsBySection(INSIGHTS_SECTION_ID);

  // Fallback insights data (used if API returns no data)
  const fallbackInsights = [
    {
      id: 1,
      image: '/insight2.jpg',
      title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
      description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
      date: '06, Nov 2025',
      author: 'Dr. Indu Khosla',
      url: '/insights/1'
    },
    {
      id: 2,
      image: '/insight2.jpg',
      title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
      description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
      date: '06, Nov 2025',
      author: 'Dr. Indu Khosla',
      url: '/insights/2'
    },
    {
      id: 3,
      image: '/insight2.jpg',
      title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
      description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
      date: '06, Nov 2025',
      author: 'Dr. Indu Khosla',
      url: '/insights/3'
    },
    {
      id: 4,
      image: '/insight2.jpg',
      title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
      description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
      date: '06, Nov 2025',
      author: 'Dr. Indu Khosla',
      url: '/insights/4'
    },
    {
      id: 5,
      image: '/insight2.jpg',
      title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
      description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
      date: '06, Nov 2025',
      author: 'Dr. Indu Khosla',
      url: '/insights/5'
    }
  ];

  // Transform API data to insights format
  const apiInsights = news.map((item) => {
    let url: string | null = item.url ?? null;
    if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
      try { url = new URL(url).pathname; } catch { /* keep as-is */ }
    }
    return {
      id: item.id,
      image: item.hero_image || '/insight2.jpg',
      title: item.title,
      description:
        item.subtitle ||
        item.seo_description ||
        'Discover the latest insights and analysis.',
      date: item.published_at || item.date,
      author: item.author_name || 'VOH Network',
      url,
    };
  });


  // Use API data if available, otherwise use fallback
  const insights = apiInsights.length > 0 ? apiInsights : fallbackInsights;

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      slidesToScroll: 1
    },
    [Autoplay({ delay: 3000, stopOnInteraction: false })]
  )

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  // Loading state
  if (loading) {
    return (
      <section className="py-6 md:py-8 lg:py-0 lg:pb-12 bg-[#ECF2F3]">
        <Heading
          title="INSIGHTS"
          linkText="EXPLORE ALL"
          linkHref="/insights"
        />
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-4 animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-3">
                <div className="aspect-video bg-gray-200 rounded-lg" />
                <div className="h-4 bg-gray-200 rounded w-1/3" />
                <div className="h-6 bg-gray-200 rounded" />
                <div className="h-4 bg-gray-200 rounded w-2/3" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-6 md:py-8 lg:py-0 lg:pb-12 bg-[#ECF2F3]">
      <Heading
        title="INSIGHTS"
        linkText="EXPLORE ALL"
        linkHref="/insights"
      />

      <div className="container mx-auto px-4 max-w-7xl" style={{ fontFamily: "var(--font-ibm)" }}>

        {/* Mobile & Tablet Layout - Grid */}
        <div className="lg:hidden">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 mt-4">
            {insights.slice(0, visibleCount).map((insight) => (
              <Link
                key={`mobile-${insight.id}`}
                href={insight.url || '#'}
                className="group block"
              >
                <div className="bg-transparent overflow-hidden">
                  {/* Image */}
                  <div className="rounded-lg shadow-md relative aspect-video overflow-hidden bg-gray-100">
                    <Image
                      src={insight.image}
                      alt={insight.title}
                      fill
                      className="transition-transform duration-300 group-hover:scale-105 object-contain"
                      unoptimized={insight.image.startsWith('http')}
                    />
                  </div>

                  {/* Content */}
                  <div className="py-2 sm:py-3">
                    <div className="flex items-center gap-1 text-xs sm:text-xs text-gray-500 mb-1">
  <SafeDate dateString={insight.date} />
</div>


                    <h3 className="text-sm sm:text-sm md:text-base font-bold text-gray-900 mb-1 sm:mb-2 line-clamp-3 group-hover:text-[#00A7B5] transition-colors leading-tight">
                      {insight.title}
                    </h3>

                    <p className="text-xs sm:text-xs md:text-sm text-gray-600 line-clamp-3 sm:line-clamp-4 leading-snug">
                      {insight.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Load More Button - Mobile/Tablet Only */}
          <div className="flex justify-center mt-6 md:mt-8">
            {visibleCount < insights.length ? (
              <button
                onClick={() => setVisibleCount(v => Math.min(v + LOAD_MORE_COUNT, insights.length))}
                className="group flex items-center gap-2 px-5 py-2 sm:px-7 sm:py-2.5 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-all duration-300 hover:shadow-lg"
              >
                Load More
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            ) : (
              <Link
                href="/insights"
                className="group flex items-center gap-2 px-5 py-2 sm:px-7 sm:py-2.5 bg-[#00A7B5] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#008A96] transition-all duration-300 hover:shadow-lg"
              >
                Explore All Insights
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" />
                </svg>
              </Link>
            )}
          </div>
        </div>

        {/* Desktop Layout - Carousel */}
        <div className="hidden lg:block">
          <div className="relative mt-8 flex items-center gap-4">
            {/* Left Navigation Arrow */}
            <button
              onClick={scrollPrev}
              className="shrink-0 w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-gray-700 transition-colors shadow-lg z-10"
              aria-label="Previous slide"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Carousel Container */}
            <div className="flex-1 overflow-hidden" ref={emblaRef}>
              <div className="flex gap-6">
                {insights.map((insight) => (
                  <div
                    key={`desktop-${insight.id}`}
                    className="flex-[0_0_calc(25%-18px)] min-w-0"
                  >
                    <Link href={insight.url || '#'} className="group block">
                      <div className="bg-transparent overflow-hidden transition-shadow duration-300">
                        {/* Image */}
                        <div className="rounded-lg shadow-md relative aspect-video overflow-hidden bg-gray-100">
                          <Image
                            src={insight.image}
                            alt={insight.title}
                            fill
                            className="transition-transform duration-300 group-hover:scale-105 object-contain"
                            unoptimized={insight.image.startsWith('http')}
                          />
                        </div>

                        {/* Content */}
                        <div className="py-4">
                          <div className="flex items-center gap-2 text-sm text-gray-600 mb-0">
                            <SafeDate dateString={insight.date} />
                          </div>

                          <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-3 group-hover:text-[#00A7B5] transition-colors">
                            {insight.title}
                          </h3>

                          <p className="text-sm text-gray-600 line-clamp-4">
                            {insight.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Navigation Arrow */}
            <button
              onClick={scrollNext}
              className="shrink-0 w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-gray-700 transition-colors shadow-lg z-10"
              aria-label="Next slide"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Insights