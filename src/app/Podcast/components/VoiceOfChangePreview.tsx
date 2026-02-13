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

interface VoiceOfChangeProps {
  articles: NewsItem[];
}

export default function VoiceOfChange({ articles }: VoiceOfChangeProps) {
  if (!articles || articles.length === 0) {
    return null;
  }

  // Show first 6 articles
  const displayArticles = articles.slice(0, 6);

  return (
    <section className="bg-[#EBF2F3]">
      <div className="pb-10 rounded-b-[20px] sm:rounded-b-[40px] bg-white">
        {/* Header */}
        <Heading title="VOICE OF CHANGE" linkText="EXPLORE ALL" linkHref="/podcast/voice-of-change" />

        <div className="py-2 md:py-4 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto" style={{ fontFamily: 'var(--font-ibm)' }}>
          {/* Grid Layout - 3 columns on large, 3 on medium, 2 on small, 2 on mobile */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-1 md:gap-5 mt-4 md:mt-6">
            {displayArticles.map((item) => (
              <Link key={item.id} href={item.url} className="flex flex-col lg:flex-row gap-1 lg:gap-3 bg-white rounded-lg overflow-hidden group">
                {/* Thumbnail - Square and smaller */}
                <div className="relative w-full sm:w-[140px] h-[100px] shrink-0 rounded-lg overflow-hidden">
                  <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>

                {/* Content */}
                <div className="flex flex-col justify-start gap-1.5 py-1">
                  {/* Category Tag */}
                  <span className="inline-block w-fit px-2 py-0.5 text-xs font-semibold text-[#03A8BF] border border-[#03A8BF]/50">{item.category}</span>

                  {/* Title Text */}
                  <p className="text-sm sm:text-base text-[#5D5D5D] font-bold tracking-tighter sm:tracking-normal sm:leading-tight line-clamp-4 group-hover:text-[#03A8BF] transition-colors">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Load More Button */}
          <div className="flex justify-center mt-8 md:mt-12">
            <Link
              href="/podcast/voice-of-change"
              className="px-4 py-1.5 sm:px-6 sm:py-2 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
            >
              Load More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}