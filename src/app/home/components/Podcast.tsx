'use client'

import Heading from '@/app/components/heading'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useNewsBySection } from '@/hooks/useNews'
import SafeDate from '@/app/components/SafeDate'

// Section ID for Podcast
const PODCAST_SECTION_ID = 6;

interface PodcastEpisode {
  id: number
  title: string
  date: string
  image: string
  url: string
}




const Podcast = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  // Fetch podcast episodes from API
  const { news, loading } = useNewsBySection(PODCAST_SECTION_ID);

  // Fallback podcast episodes data (used if API returns no data)
  const fallbackEpisodes: PodcastEpisode[] = [
    {
      id: 1,
      title: 'Pioneering the IVF Revolution in India',
      date: '22 June, 2025',
      image: '/podcast1.jpg',
      url: '/Podcast/ivf-revolution'
    },
    {
      id: 2,
      title: 'Episode 3 Featuring: Dr. Sanjeev Singh, Medical Director, Amrita Institute of Medical Sciences',
      date: '22 June, 2025',
      image: '/podcast2.jpg',
      url: '/Podcast/dr-sanjeev-singh'
    },
    {
      id: 3,
      title: 'Management Diaries: Lessons and Pivots',
      date: '22 June, 2025',
      image: '/podcast1.jpg',
      url: '/Podcast/management-diaries'
    },
    {
      id: 4,
      title: 'Healthcare Innovation Summit 2025',
      date: '22 June, 2025',
      image: '/podcast2.jpg',
      url: '/Podcast/healthcare-summit'
    },
    {
      id: 5,
      title: 'Future of Telemedicine',
      date: '22 June, 2025',
      image: '/podcast1.jpg',
      url: '/Podcast/telemedicine'
    }
  ];

  // Transform API data to PodcastEpisode format
  const apiEpisodes: PodcastEpisode[] = news.map((item) => {
    let url = item.url || '/news';
    if (url.startsWith('http://') || url.startsWith('https://')) {
      try { url = new URL(url).pathname; } catch { /* keep as-is */ }
    }
    return {
      id: item.id,
      title: item.title,
      date: item.published_at || item.date,
      image: item.hero_image || '/podcast1.jpg',
      url,
    };
  });

  // Use API data if available, otherwise use fallback
  const episodes = apiEpisodes.length > 0 ? apiEpisodes : fallbackEpisodes;

  // Auto-change carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % episodes.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [episodes.length])

  // Reset activeIndex if it goes out of bounds
  useEffect(() => {
    if (activeIndex >= episodes.length) {
      setActiveIndex(0);
    }
  }, [episodes.length, activeIndex]);

  const goToSlide = (index: number) => {
    setActiveIndex(index)
  }

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev - 1 + episodes.length) % episodes.length)
  }

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % episodes.length)
  }

  // Get visible slides indices
  const getPreviousIndex = () => (activeIndex - 1 + episodes.length) % episodes.length
  const getNextIndex = () => (activeIndex + 1) % episodes.length

  // Format date for mobile display
  // const formatDateMobile = (dateStr: string) => {
  //   const parts = dateStr.split(' ')
  //   return {
  //     day: parts[0],
  //     monthYear: parts.slice(1).join(' ')
  //   }
  // }

  // const activeDateFormatted = formatDateMobile(episodes[activeIndex].date)

  // Loading state
  if (loading) {
    return (
      <section className=''>
        <div className="py-4 md:py-6 md:pt-4 bg-white">
          <Heading
            title="PODCAST"
            linkText="EXPLORE ALL"
            linkHref="/podcast"
          />
          <div className="container mx-auto px-6">
            <div className="mt-6 animate-pulse">
              {/* Mobile loading skeleton */}
              <div className="lg:hidden">
                <div className="w-full aspect-video bg-gray-200 rounded-2xl mb-4" />
                <div className="h-16 bg-gray-200 rounded-2xl" />
              </div>
              {/* Desktop loading skeleton */}
              <div className="hidden lg:block">
                <div className="flex items-center justify-center gap-4 h-96">
                  <div className="w-96 h-64 bg-gray-200 rounded-xl" />
                  <div className="w-[560px] h-80 bg-gray-200 rounded-2xl" />
                  <div className="w-96 h-64 bg-gray-200 rounded-xl" />
                </div>
                <div className="max-w-4xl mx-auto mt-4">
                  <div className="h-28 bg-gray-200 rounded-3xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className=''>
      <div className="py-6 md:py-8 bg-white">
        {/* Heading */}
        <Heading
          title="PODCAST"
          linkText="EXPLORE ALL"
          linkHref="/podcast"
        />
        <div className="container mx-auto px-4 md:px-6">

          <div className="mt-6 md:mt-8" style={{ fontFamily: "var(--font-ibm)" }}>



            {/* Mobile Carousel */}
            <div className="lg:hidden w-full">

              {/* Slide Image */}
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl mb-4">
                <Image
                  src={episodes[activeIndex].image}
                  alt={episodes[activeIndex].title}
                  fill
                  loading="lazy"
                  sizes="100vw"
                  className="object-cover transition-opacity duration-500"
                />

                {/* Prev Arrow */}
                <button
                  onClick={goToPrevious}
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 transition-colors"
                  aria-label="Previous"
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {/* Next Arrow */}
                <button
                  onClick={goToNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 transition-colors"
                  aria-label="Next"
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Dots */}
              <div className="flex justify-center gap-1.5 mb-4">
                {episodes.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex ? 'bg-[#00A7B5] w-6' : 'bg-gray-300 w-2'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Episode Info Card */}
              <div className="bg-gradient-to-r from-[#00A7B5] to-[#00BCC9] rounded-2xl px-4 py-4 shadow-xl">
                <div className="flex items-center gap-3">
                  {/* Date */}
                  <div className="shrink-0 text-white text-center border-r border-white/30 pr-3 text-sm font-semibold">
  <SafeDate dateString={episodes[activeIndex].date} />
</div>


                  {/* Title */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-white line-clamp-2 leading-relaxed">
                      {episodes[activeIndex].title}
                    </h3>
                  </div>

                  {/* Watch Now */}
                  <Link
                    href={episodes[activeIndex].url}
                    className="shrink-0 flex items-center gap-1 text-white font-bold text-xs whitespace-nowrap hover:opacity-90 transition-opacity"
                  >
                    <span>WATCH</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>

            </div>

            {/* Desktop Carousel */}
            <div className="hidden lg:block">
              {/* Carousel Container */}
              <div className="relative h-[380px] flex items-center justify-center mb-8">
                {/* Previous Slide (Left) */}
                <div
                  className="absolute left-[5%] cursor-pointer transition-all duration-700 ease-in-out transform hover:scale-110 z-10"
                  onClick={goToPrevious}
                  style={{
                    transform: 'perspective(1000px) rotateY(25deg) scale(1.05)',
                    opacity: 0.85
                  }}
                >
                  <div className="relative w-[360px] aspect-video rounded-xl overflow-hidden shadow-2xl">
                    <Image
                      src={episodes[getPreviousIndex()].image}
                      alt={episodes[getPreviousIndex()].title}
                      fill
                      loading="lazy"
                      sizes="360px"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Active Slide (Center) */}
                <div className="relative z-20 transition-all duration-700 ease-in-out">
                  <div className="relative w-[560px] aspect-video rounded-2xl overflow-hidden shadow-2xl ring-2 ring-[#00A7B5]/30">
                    <Image
                      src={episodes[activeIndex].image}
                      alt={episodes[activeIndex].title}
                      fill
                      loading="lazy"
                      sizes="560px"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Next Slide (Right) */}
                <div
                  className="absolute right-[5%] cursor-pointer transition-all duration-700 ease-in-out transform hover:scale-110 z-10"
                  onClick={goToNext}
                  style={{
                    transform: 'perspective(1000px) rotateY(-25deg) scale(1.05)',
                    opacity: 0.85
                  }}
                >
                  <div className="relative w-[360px] aspect-video rounded-xl overflow-hidden shadow-2xl">
                    <Image
                      src={episodes[getNextIndex()].image}
                      alt={episodes[getNextIndex()].title}
                      fill
                      loading="lazy"
                      sizes="360px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Dots Indicator */}
              <div className="flex justify-center gap-2 mb-6">
                {episodes.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === activeIndex
                      ? 'bg-gray-800 w-8'
                      : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Desktop Episode Info Card */}
              <div className="max-w-5xl mx-auto">
                <div className="bg-gradient-to-r from-[#00A7B5] to-[#00BCC9]
                  rounded-3xl px-8 py-6 shadow-xl
                  transition-all duration-500
                  min-h-[120px] flex items-center">

                  <div className="flex w-full items-center justify-between gap-6">

                    {/* Text Section */}
                    <div className="flex-1 text-white">
                      <h3 className="text-2xl font-bold mb-2 line-clamp-2 leading-tight">
                        {episodes[activeIndex].title}
                      </h3>
                      <p className="text-base text-white/90 font-medium">
  <SafeDate dateString={episodes[activeIndex].date} />
</p>

                    </div>

                    {/* Button */}
                    <Link
                      href={episodes[activeIndex].url}
                      className="inline-flex items-center gap-3
                   px-8 py-3
                   bg-white/10 hover:bg-white/20 text-white font-bold
                   rounded-xl transition-all
                   whitespace-nowrap"
                    >
                      WATCH NOW
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 12h14m-7-7l7 7-7 7"
                        />
                      </svg>
                    </Link>

                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Podcast