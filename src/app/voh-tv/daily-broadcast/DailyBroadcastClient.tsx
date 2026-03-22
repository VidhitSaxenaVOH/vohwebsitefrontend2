'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SafeDate from '@/app/components/SafeDate';
import PartnershipOpportunities from '@/app/home/components/PartnershipOpportunities';

interface NewsItem {
  id: number;
  title: string;
  category: string;
  date: string;
  image: string;
  url: string;
}

interface DailyBroadcastClientProps {
  videos: NewsItem[];
}

export default function DailyBroadcastClient({ videos }: DailyBroadcastClientProps) {
  const [displayCount, setDisplayCount] = useState(6);

  if (!videos || videos.length === 0) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
          <div className="py-8 md:py-12 max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1.5 h-8 bg-[#00A7B5] rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold text-[#363030] tracking-tight" style={{ fontFamily: 'var(--font-ibm)' }}>
                DAILY BROADCAST
              </h2>
            </div>
            <p className="text-center text-gray-500 text-xl">No videos available yet.</p>
          </div>
        </div>
      </section>
    );
  }

  const displayedVideos = videos.slice(0, displayCount);
  const hasMore = videos.length > displayCount;
  const remainingCount = videos.length - displayCount;

  const handleLoadMore = () => {
    setDisplayCount((prev) => Math.min(prev + 3, videos.length));
  };

  return (
    <>
    <section className="bg-[#EBF2F3]">
      <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
        <div className="py-8 md:py-12 max-w-7xl mx-auto px-4">
          {/* Heading */}
          <div className="text-center mb-8 md:mb-10">
            <h2
              className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[42px] font-extrabold text-[#5D5D5D] tracking-wide"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              DAILY BROADCAST
            </h2>
          </div>

          {/* Video Grid - 3 columns on desktop, 2 on tablet, 1 on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {displayedVideos.map((video) => (
              <Link key={video.id} href={video.url} className="flex flex-col group">
                {/* Video Thumbnail with Play Button */}
                <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-md">
                  <Image src={video.image} alt={video.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-[#FF0000] rounded-full flex items-center justify-center group-hover:bg-[#CC0000] transition-colors">
                      <svg className="w-5 h-5 md:w-6 md:h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2 mt-4">
                  {/* Date */}
                  <p className="text-xs md:text-sm text-[#5D5D5D]" style={{ fontFamily: 'var(--font-poppins)' }}>
                    <SafeDate dateString={video.date} />
                  </p>

                  {/* Title */}
                  <h3
                    className="text-base md:text-lg font-bold text-[#363030] leading-snug line-clamp-2 group-hover:text-[#03A8BF] transition-colors"
                    style={{ fontFamily: 'var(--font-ibm)' }}
                  >
                    {video.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="flex justify-center mt-10 md:mt-14">
              <button
                onClick={handleLoadMore}
                className="px-4 py-1.5 sm:px-6 sm:py-2 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#00A7B5] transition-colors"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                Load More 
              </button>
            </div>
          )}
        </div>
      </div>
    </section>

    <PartnershipOpportunities />
    </>
  );
}