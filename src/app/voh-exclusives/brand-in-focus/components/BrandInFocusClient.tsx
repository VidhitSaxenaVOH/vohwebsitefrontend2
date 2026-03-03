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

interface BrandInFocusClientProps {
  articles: NewsItem[];
}

export default function BrandInFocusClient({ articles }: BrandInFocusClientProps) {
  const [displayCount, setDisplayCount] = useState(7); // Initially show 7 (3 top + 4 bottom)

  if (!articles || articles.length === 0) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
          <div className="py-8 md:py-12 max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1.5 h-8 bg-[#00A7B5] rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold text-[#363030] tracking-tight" style={{ fontFamily: 'var(--font-ibm)' }}>
                BRAND IN FOCUS
              </h2>
            </div>
            <p className="text-center text-gray-500 text-xl">No articles available yet.</p>
          </div>
        </div>
      </section>
    );
  }

  // Split articles
  const topRowItems = articles.slice(0, 3); // Top 3 (center one larger)
  const bottomRowItems = articles.slice(3, 7); // Next 4 in grid
  const additionalArticles = articles.slice(7, displayCount); // Additional articles

  const hasMore = articles.length > displayCount;
  const remainingCount = articles.length - displayCount;

  const handleLoadMore = () => {
    setDisplayCount(prev => Math.min(prev + 4, articles.length)); // Load 4 more at a time
  };

  return (
    <section className="bg-[#EBF2F3]">
      <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
        <div className="py-8 md:py-12 max-w-7xl mx-auto">
          {/* Heading */}
          <div className="flex items-center gap-3 mb-8 md:mb-10 px-4 md:px-8">
            <div className="w-1.5 h-8 bg-[#00A7B5] rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-[#363030] tracking-tight" style={{ fontFamily: 'var(--font-ibm)' }}>
              BRAND IN FOCUS
            </h2>
          </div>

          {/* Top Row - 3 Cards with Center Larger */}
          <div className="flex flex-col md:flex-row items-end justify-center align-middle gap-4 md:gap-10 mb-6 md:mb-10">
            {topRowItems.map((item, index) => {
              const isCenter = index === 1;

              return (
                <Link
                  key={item.id}
                  href={item.url}
                  className={`flex flex-col group w-full ${
                    isCenter
                      ? 'md:w-[320px] lg:w-[420px]'
                      : 'md:w-[260px] lg:w-[340px]'
                  }`}
                >
                  {/* Thumbnail */}
                  <div
                    className={`relative w-full rounded-xl md:rounded-2xl overflow-hidden shadow-md ${
                      isCenter ? 'aspect-video' : 'aspect-video md:aspect-video'
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-1 mt-3">
                    {/* Date */}
                    <p
                      className="text-xs md:text-sm text-[#5D5D5D]"
                      style={{ fontFamily: "var(--font-poppins)" }}
                    >
                      <SafeDate dateString={item.date} />
                    </p>

                    {/* Title */}
                    <h3
                      className={`font-bold text-[#363030] leading-snug tracking-wide line-clamp-3 group-hover:text-[#03A8BF] transition-colors ${
                        isCenter ? 'text-base md:text-lg' : 'text-sm md:text-base'
                      }`}
                      style={{ fontFamily: "var(--font-ibm)" }}
                    >
                      {item.title}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Bottom Row - 4 Equal Cards */}
          {bottomRowItems.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
              {bottomRowItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  className="flex flex-col group"
                >
                  {/* Thumbnail */}
                  <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-1 mt-3">
                    {/* Date */}
                    <p
                      className="text-xs md:text-sm text-[#5D5D5D]"
                      style={{ fontFamily: "var(--font-poppins)" }}
                    >
                      <SafeDate dateString={item.date} />
                    </p>

                    {/* Title */}
                    <h3
                      className="text-sm md:text-base font-bold text-[#363030] leading-snug tracking-wider line-clamp-3 group-hover:text-[#03A8BF] transition-colors"
                      style={{ fontFamily: "var(--font-ibm)" }}
                    >
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Additional Articles Grid - 4 columns (Load More items) */}
          {additionalArticles.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 lg:gap-6 mt-6 md:mt-10">
              {additionalArticles.map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  className="flex flex-col group"
                >
                  {/* Thumbnail */}
                  <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-1 mt-3">
                    {/* Date */}
                    <p
                      className="text-xs md:text-sm text-[#5D5D5D]"
                      style={{ fontFamily: "var(--font-poppins)" }}
                    >
                      <SafeDate dateString={item.date} />
                    </p>

                    {/* Title */}
                    <h3
                      className="text-sm md:text-base font-bold text-[#363030] leading-snug tracking-wider line-clamp-3 group-hover:text-[#03A8BF] transition-colors"
                      style={{ fontFamily: "var(--font-ibm)" }}
                    >
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Load More Button */}
          {hasMore && (
            <div className="flex justify-center mt-10 md:mt-14">
              <button
                onClick={handleLoadMore}
                className="px-8 py-1.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
                style={{ fontFamily: "var(--font-poppins)" }}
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