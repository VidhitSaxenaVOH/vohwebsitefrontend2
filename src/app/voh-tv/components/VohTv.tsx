'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useNewsBySection } from '@/hooks/useNews'
import SafeDate from '@/app/components/SafeDate'
import Heading from '@/app/podcast/components/Heading'

// Section ID for VOH TV
const VOHTV_SECTION_ID = 5;

// Format API date to "06, Nov 2025"



const Vohtv = () => {
  const [listVisible, setListVisible] = useState(3);
  // Fetch VOH TV videos from API
  const { news, loading } = useNewsBySection(VOHTV_SECTION_ID);

  // Fallback video data (used if API returns no data)
  const fallbackFeatured = {
    id: 1,
    thumbnail: '/vohtv-featured.jpg',
    title: 'Educating for Tomorrow: Building the Future Dental Workforce | Dr. Rekha Gupta | MAIDS',
    category: 'Expert Speaks',
    author: 'VOH Team',
    date: '06, Nov 2025',
    url: '/vohtv/1'
  };

  const fallbackVideoList = [
    {
      id: 2,
      thumbnail: '/vohtv-featured.jpg',
      title: 'Educating for Tomorrow: Building the Future Dental Workforce | Dr. Rekha Gupta | MAIDS',
      category: 'Expert Speaks',
      date: '06, Nov 2025',
      url: '/vohtv/2'
    },
    {
      id: 3,
      thumbnail: '/vohtv-featured.jpg',
      title: 'Educating for Tomorrow: Building the Future Dental Workforce | Dr. Rekha Gupta | MAIDS',
      category: 'Expert Speaks',
      date: '06, Nov 2025',
      url: '/vohtv/3'
    },
    {
      id: 4,
      thumbnail: '/vohtv-featured.jpg',
      title: 'Educating for Tomorrow: Building the Future Dental Workforce | Dr. Rekha Gupta | MAIDS',
      category: 'Expert Speaks',
      date: '06, Nov 2025',
      url: '/vohtv/4'
    }
  ];

  // Transform API data to video format
  const apiVideos = news.map((item) => {
    let url: string | null = item.url ?? null;
    if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
      try { url = new URL(url).pathname; } catch { /* keep as-is */ }
    }
    return {
      id: item.id,
      thumbnail: item.hero_image || '/vohtv-featured.jpg',
      title: item.title,
      category: item.subsections?.[0]?.name || 'VOH TV',
      author: item.author_name || 'VOH Team',
      date: item.published_at || item.date,
      url,
    };
  });

  // Use API data if available, split into featured + list
  const featuredVideo = apiVideos.length > 0 ? apiVideos[0] : fallbackFeatured;
  const videoList = apiVideos.length > 1 ? apiVideos.slice(1, 1 + listVisible) : fallbackVideoList;
  const hasMoreVideos = apiVideos.length > 1 + listVisible;

  // Loading state
  if (loading) {
    return (
      <section className='bg-[#EBF2F3]'>
        <div className="py-0 pb-4 sm:pb-0 md:py-2 rounded-b-[20px] sm:rounded-b-[40px] bg-white">
          {/* <Heading
            title="VOH TV"
            linkText="ALL CONTENT"
            linkHref="/voh-tv"
          /> */}
          <Heading title='VOH TV' />
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2 max-w-6xl mx-auto animate-pulse">
              {/* Featured skeleton */}
              <div>
                <div className="aspect-video bg-gray-200 rounded-lg mb-4" />
                <div className="h-6 bg-gray-200 rounded w-1/4 mb-3" />
                <div className="h-8 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
              </div>
              {/* List skeleton */}
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-48 aspect-video bg-gray-200 rounded" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-1/4" />
                      <div className="h-6 bg-gray-200 rounded w-full" />
                      <div className="h-3 bg-gray-200 rounded w-1/3" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className='bg-[#EBF2F3] '>
      <div className="py-0 pb-4 sm:pb-0 md:py-2 rounded-b-[20px] sm:rounded-b-[40px] bg-white">
        {/* <Heading
          title="VOH TV"
          linkText="ALL CONTENT"
          linkHref="/voh-tv"
        /> */}
        <Heading title='VOH TV' />
        <div className="container mx-auto px-4">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-6 mt-2 max-w-6xl mx-auto" style={{ fontFamily: "var(--font-ibm)" }}>
            {/* Featured Video - Left Side */}
            <Link href={featuredVideo.url || '#'} className="group">
              <div className="relative aspect-video overflow-hidden mb-4">
                <Image
                  src={featuredVideo.thumbnail}
                  alt={featuredVideo.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="transition-transform duration-300 group-hover:scale-105 object-cover"
                  unoptimized={featuredVideo.thumbnail.startsWith('http')}
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                    <svg className="w-8 h-8 text-[#00A7B5] ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <span className="inline-block px-3 py-1 bg-transparent border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-medium rounded mb-3">
                  {featuredVideo.category}
                </span>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 group-hover:text-[#00A7B5] transition-colors">
                  {featuredVideo.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-800">
                  <span>By {featuredVideo.author}</span>
                  <span className="flex items-center gap-1">
  <SafeDate dateString={featuredVideo.date} />
</span>

                </div>
              </div>
            </Link>

            {/* Video List - Right Side */}
            <div className="space-y-4">
              {videoList.map((video) => (
                <Link
                  key={video.id}
                  href={video.url || '#'}
                  className="group flex gap-2 py-3 sm:p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="relative w-40 md:w-48 aspect-video rounded-xs overflow-hidden shrink-0">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 160px, 192px"
                      className="transition-transform duration-300 group-hover:scale-105 object-cover"
                      unoptimized={video.thumbnail.startsWith('http')}
                    />
                    {/* Small Play Button */}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                        <svg className="w-5 h-5 text-[#00A7B5] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="inline-block px-2 py-0.5 border-2 border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-medium rounded mb-0">
                      {video.category}
                    </span>
                    <h4 className="text-xs md:text-base font-bold text-gray-900 mb-1 line-clamp-3 group-hover:text-[#00A7B5] transition-colors">
                      {video.title}
                    </h4>
                    <span className="text-xs text-gray-800">
  <SafeDate dateString={video.date} />
</span>

                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* View More Button */}
          {/* <div className="flex justify-center mt-4">
            {hasMoreVideos ? (
              <button
                onClick={() => setListVisible(v => v + 3)}
                className="group flex items-center gap-2 px-5 py-2 sm:px-7 sm:py-2.5 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-all duration-300 hover:shadow-lg"
              >
                View More
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            ) : (
              <Link
                href="/voh-tv"
                className="group flex items-center gap-2 px-5 py-2 sm:px-7 sm:py-2.5 bg-[#00A7B5] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#008A96] transition-all duration-300 hover:shadow-lg"
              >
                All VOH TV Content
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" />
                </svg>
              </Link>
            )}
          </div> */}
        </div>
      </div>
    </section>
  )
}

export default Vohtv