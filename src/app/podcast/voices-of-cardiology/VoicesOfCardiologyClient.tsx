'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SafeDate from '@/app/components/SafeDate';

interface NewsItem {
  id: number;
  title: string;
  category: string;
  date: string;
  image: string;
  url: string;
}

interface VoicesOfCardiologyClientProps {
  episodes: NewsItem[];
}

export default function VoicesOfCardiologyClient({ episodes }: VoicesOfCardiologyClientProps) {
  const [displayCount, setDisplayCount] = useState(6);

  if (!episodes || episodes.length === 0) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
          <div className="py-8 md:py-12 max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-1.5 h-8 bg-[#C0392B] rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold text-[#363030] tracking-tight" style={{ fontFamily: 'var(--font-ibm)' }}>
                VOICES OF CARDIOLOGY
              </h2>
            </div>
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
    setDisplayCount((prev) => Math.min(prev + 3, episodes.length));
  };

  return (
    <section className="bg-[#EBF2F3]" style={{ fontFamily: 'var(--font-ibm)' }}>
      <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
        <div className="py-8 md:py-12 max-w-6xl mx-auto px-4 md:px-8">
          {/* Heading */}
          <div className="flex items-center gap-3 mb-8 md:mb-10">
            <div className="w-1.5 h-8 bg-[#C0392B] rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-[#363030] tracking-tight">
              VOICES OF CARDIOLOGY
            </h2>
          </div>

          {/* Grid — 3 columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {displayedEpisodes.map((episode) => (
              <Link key={episode.id} href={episode.url} className="group block">
                <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                  {/* Image — 16:9 */}
                  <div className="relative w-full aspect-video overflow-hidden">
                    <Image
                      src={episode.image}
                      alt={episode.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {/* Play button on hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-12 h-12 rounded-full bg-[#C0392B] flex items-center justify-center shadow-lg scale-75 group-hover:scale-100 transition-transform duration-300">
                        <svg className="w-6 h-6 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2.5 py-0.5 text-[10px] font-bold text-[#C0392B] border border-[#C0392B]/30 rounded-full tracking-wider uppercase">
                        {episode.category}
                      </span>
                      <span className="text-xs text-gray-400"><SafeDate dateString={episode.date} /></span>
                    </div>
                    <h3 className="text-sm md:text-base font-bold text-[#363030] line-clamp-2 leading-snug group-hover:text-[#C0392B] transition-colors duration-300">
                      {episode.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-3 text-[#C0392B] font-semibold text-xs group-hover:gap-3 transition-all duration-300">
                      <span>LISTEN NOW</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Load More */}
          {hasMore && (
            <div className="flex justify-center mt-10">
              <button
                onClick={handleLoadMore}
                className="px-8 py-2.5 bg-[#363030] text-white text-sm font-semibold rounded-full hover:bg-[#C0392B] transition-colors shadow-md"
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
