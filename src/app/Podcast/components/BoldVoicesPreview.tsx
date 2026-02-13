'use client';

import Heading from '@/app/components/heading';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface NewsItem {
  id: number;
  title: string;
  category: string;
  date: string;
  image: string;
  url: string;
  subtitle?: string;
}

interface BoldVoicesProps {
  articles: NewsItem[];
}

export default function BoldVoices({ articles }: BoldVoicesProps) {
  if (!articles || articles.length === 0) {
    return null;
  }

  // Show first 6 articles
  const displayArticles = articles.slice(0, 6);

  return (
    <section className="">
      {/* Header */}
      <Heading title="BOLD VOICES" linkText="EXPLORE ALL" linkHref="/podcast/bold-voices" />
      
      <div className="py-2 md:py-4 px-8 md:px-8 lg:px-16 max-w-7xl mx-auto" style={{ fontFamily: 'var(--font-ibm)' }}>
        {/* Grid Layout - 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mt-2 md:mt-4">
          {displayArticles.map((item) => (
            <div key={item.id} className="flex flex-row gap-2 bg-white rounded-lg overflow-hidden">
              {/* Thumbnail */}
              <div className="relative w-[180px] sm:w-[200px] md:w-[280px] h-[140px] sm:h-[130px] md:h-[180px] shrink-0 rounded-lg overflow-hidden">
                <Image src={item.image} alt={item.title} fill className="object-cover" />
              </div>

              {/* Content */}
              <div className="flex flex-col justify-between py-1">
                {/* Category Badge */}
                <span className="inline-block w-fit px-2 py-0.5 text-[10px] font-semibold text-[#03A8BF] border border-[#03A8BF]/50">
                  {item.category}
                </span>

                {/* Title/Featuring */}
                <p className="text-xs sm:text-sm md:text-base text-[#5D5D5D] font-bold leading-snug line-clamp-3">{item.title}</p>

                {/* Date */}
                <p className="text-xs sm:text-sm text-[#5D5D5D]">{item.date}</p>

                {/* Watch Button */}
                <Link
                  href={item.url}
                  className="inline-flex items-center justify-center w-fit px-3 py-1 bg-[#363030] text-white text-xs sm:text-sm font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
                >
                  Watch now
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="flex justify-center mt-10 md:mt-14">
          <Link
            href="/podcast/bold-voices"
            className="px-4 py-1.5 sm:px-6 sm:py-2 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
          >
            Load More
          </Link>
        </div>
      </div>
    </section>
  );
}