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

interface TheBigIdeaClientProps {
  episodes: NewsItem[];
}

export default function TheBigIdeaClient({ episodes }: TheBigIdeaClientProps) {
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
              The Big Idea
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
      <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
        <div className="py-8 md:py-12 max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
          {/* Heading */}
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-black text-[#5D5D5D] text-center mb-8 md:mb-12 uppercase tracking-wide"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            The Big Idea
          </h2>

          {/* Grid Layout - 2 columns */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
            {displayedEpisodes.map((episode) => (
              <div key={episode.id} className="flex flex-row gap-2 bg-white rounded-lg overflow-hidden shadow-sm">
                {/* Thumbnail */}
                <div className="relative w-[180px] sm:w-[200px] md:w-[280px] h-[140px] sm:h-[130px] md:h-[180px] shrink-0 rounded-lg overflow-hidden">
                  <Image src={episode.image} alt={episode.title} fill className="object-cover" />
                </div>

                {/* Content */}
                <div className="flex flex-col justify-between py-1">
                  {/* Category Badge */}
                  <span className="inline-block w-fit px-2 py-0.5 text-[10px] font-semibold text-[#03A8BF] border border-[#03A8BF]/50">
                    {episode.category}
                  </span>

                  {/* Title */}
                  <p className="text-xs sm:text-sm md:text-base text-[#5D5D5D] font-bold leading-snug line-clamp-3">{episode.title}</p>

                  {/* Date */}
                  <p className="text-xs sm:text-sm text-[#5D5D5D]">{episode.date}</p>

                  {/* Watch Button */}
                  <Link
                    href={episode.url}
                    className="inline-flex items-center justify-center w-fit px-3 py-1 bg-[#363030] text-white text-xs sm:text-sm font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
                  >
                    Watch now
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="flex justify-center mt-10 md:mt-14">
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