/**
 * Insights Client Component - Handles Load More
 * Path: app/insights/InsightsClient.tsx
 */

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Insight {
  id: number;
  title: string;
  date: string;
  image: string;
  url: string;
}

interface InsightsClientProps {
  insights: Insight[];
}

export default function InsightsClient({ insights }: InsightsClientProps) {
  const [visibleCount, setVisibleCount] = useState(7); // Show 7 initially (3 top + 4 bottom)

  const topRowItems = insights.slice(0, 3);
  const bottomRowItems = insights.slice(3, visibleCount);
  const hasMore = visibleCount < insights.length;

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + 4, insights.length)); // Load 4 more
  };

  return (
    <section className="bg-[#EBF2F3]">
      <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
        <div className="py-8 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
          
          {/* Heading */}
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-black text-[#5D5D5D] 
                       text-center mb-8 md:mb-12 uppercase tracking-wide"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Insights
          </h2>

          {/* TOP ROW - Featured 3 */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 md:flex 
                       items-end justify-center gap-4 md:gap-10 
                       mb-6 md:mb-10"
          >
            {topRowItems.map((item, index) => {
              const isCenter = index === 1;

              return (
                <Link
                  key={item.id}
                  href={item.url}
                  className={`flex flex-col group w-full
                    ${isCenter ? 'lg:w-[420px]' : 'lg:w-[340px]'}`}
                >
                  {/* Image */}
                  <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      unoptimized={item.image.startsWith('http')}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-1 mt-3">
                    <p
                      className="text-xs sm:text-sm text-[#5D5D5D]"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      <span className="font-semibold text-[#404040] mr-1">
                        Date
                      </span>
                      {item.date}
                    </p>

                    <h3
                      className={`font-bold text-[#363030] leading-snug 
                                  tracking-wide line-clamp-3 
                                  group-hover:text-[#03A8BF] transition-colors
                                  ${isCenter
                                    ? 'text-sm sm:text-base md:text-lg'
                                    : 'text-sm sm:text-base'}`}
                      style={{ fontFamily: 'var(--font-ibm)' }}
                    >
                      {item.title}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* BOTTOM ROW - Grid */}
          {bottomRowItems.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
                            gap-4 md:gap-5 lg:gap-6">
              {bottomRowItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  className="flex flex-col group"
                >
                  <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      unoptimized={item.image.startsWith('http')}
                    />
                  </div>

                  <div className="flex flex-col gap-1 mt-3">
                    <p
                      className="text-xs sm:text-sm text-[#5D5D5D]"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      <span className="font-semibold text-[#404040] mr-1">
                        Date
                      </span>
                      {item.date}
                    </p>

                    <h3
                      className="text-sm sm:text-base font-bold text-[#363030] 
                                 leading-snug tracking-wide line-clamp-3 
                                 group-hover:text-[#03A8BF] transition-colors"
                      style={{ fontFamily: 'var(--font-ibm)' }}
                    >
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Load More - Show only if there are more items */}
          {hasMore && (
            <div className="flex justify-center mt-10 md:mt-14">
              <button
                onClick={handleLoadMore}
                className="px-8 py-1.5 bg-[#363030] text-white 
                           text-sm md:text-base font-medium rounded-full 
                           hover:bg-[#1e2d3a] transition-all duration-300
                           hover:scale-105 active:scale-95"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                Load More
              </button>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}