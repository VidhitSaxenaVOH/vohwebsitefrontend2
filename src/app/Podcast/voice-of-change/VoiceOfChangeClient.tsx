'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface NewsItem {
  id: number;
  title: string;
  category: string;
  date: string;
  image: string;
  url: string;
}

interface VoiceOfChangeClientProps {
  episodes: NewsItem[];
}

export default function VoiceOfChangeClient({ episodes }: VoiceOfChangeClientProps) {
  const [displayCount, setDisplayCount] = useState(6); // Initially show 6

  if (!episodes || episodes.length === 0) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
          <div className="py-8 md:py-12 max-w-7xl mx-auto px-4">
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-black text-[#5D5D5D] text-center mb-8 uppercase tracking-wide"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              Voice of Change
            </h2>
            <p className="text-center text-gray-500 text-xl">No episodes available yet.</p>
          </div>
        </div>
      </section>
    );
  }

  const displayedEpisodes = episodes.slice(0, displayCount);
  const hasMore = episodes.length > displayCount;
  const remainingCount = episodes.length - displayCount;

  const handleLoadMore = () => {
    setDisplayCount((prev) => Math.min(prev + 6, episodes.length)); // Load 6 more at a time
  };

  return (
    <section className="bg-[#EBF2F3]">
      <div className="pb-10 rounded-b-[20px] sm:rounded-b-[40px] bg-white">
        <div className="py-8 md:py-12 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto" style={{ fontFamily: 'var(--font-ibm)' }}>
          {/* Heading */}
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-black text-[#5D5D5D] text-center mb-8 md:mb-12 uppercase tracking-wide"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Voice of Change
          </h2>

          {/* Grid Layout - 3 columns on large, 3 on medium, 2 on small, 2 on mobile */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-1 md:gap-5">
            {displayedEpisodes.map((episode) => (
              <Link key={episode.id} href={episode.url} className="flex flex-col lg:flex-row gap-1 lg:gap-3 bg-white rounded-lg overflow-hidden group">
                {/* Thumbnail - Square and smaller */}
                <div className="relative w-full sm:w-[140px] h-[100px] shrink-0 rounded-lg overflow-hidden">
                  <Image src={episode.image} alt={episode.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>

                {/* Content */}
                <div className="flex flex-col justify-start gap-1.5 py-1">
                  {/* Category Tag */}
                  <span className="inline-block w-fit px-2 py-0.5 text-xs font-semibold text-[#03A8BF] border border-[#03A8BF]/50">{episode.category}</span>

                  {/* Title Text */}
                  <p className="text-sm sm:text-base text-[#5D5D5D] font-bold tracking-tighter sm:tracking-normal sm:leading-tight line-clamp-4 group-hover:text-[#03A8BF] transition-colors">
                    {episode.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="flex justify-center mt-8 md:mt-12">
              <button
                onClick={handleLoadMore}
                className="px-4 py-1.5 sm:px-6 sm:py-2 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                Load More ({remainingCount} more)
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}