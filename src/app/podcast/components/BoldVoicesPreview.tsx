'use client';

import React from 'react';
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
  subtitle?: string;
}

interface BoldVoicesProps {
  articles: NewsItem[];
}

export default function BoldVoicesPreview({ articles }: BoldVoicesProps) {
  if (!articles || articles.length === 0) return null;

  const featured = articles[0];
  const rest = articles.slice(1, 3);

  return (
    <section className="py-8 md:py-12 " style={{ fontFamily: 'var(--font-ibm)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1.5 h-8 bg-[#00A7B5] rounded-full" />
          <h2 className="text-2xl md:text-3xl font-bold text-[#363030] tracking-tight">
            BOLD VOICES
          </h2>
        </div>

        {/* Desktop: Large left + 2 stacked right | Mobile: stacked */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Featured — large card */}
          <Link href={featured.url} className="group block md:w-3/5">
            <div className="rounded-2xl overflow-hidden shadow-xl md:h-full flex flex-col bg-white border border-gray-100">
              {/* Image — 16:9 */}
              <div className="relative w-full aspect-video shrink-0 overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Play button */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#00A7B5] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              {/* Content below image */}
              <div className="flex flex-col justify-center flex-1 p-5 md:p-6">
                <span className="inline-block w-fit px-3 py-1 text-[10px] font-bold text-[#00A7B5] border border-[#00A7B5]/40 rounded-full mb-2 tracking-wider uppercase">
                  {featured.category}
                </span>
                <h3 className="text-lg md:text-xl font-bold text-[#363030] leading-snug mb-2 group-hover:text-[#00A7B5] transition-colors duration-300">
                  {featured.title}
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500"><SafeDate dateString={featured.date} /></p>
                  <div className="flex items-center gap-2 text-[#00A7B5] font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                    <span>WATCH</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </Link>

          {/* 2 stacked cards */}
          {rest.length > 0 && (
            <div className="flex flex-col gap-4 md:w-2/5">
              {rest.map((item) => (
                <Link key={item.id} href={item.url} className="group block flex-1">
                  <div className="relative rounded-xl overflow-hidden shadow-md h-full">
                    <div className="relative w-full aspect-video">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      {/* Play icon */}
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#00A7B5]/80 flex items-center justify-center group-hover:bg-[#00A7B5] transition-colors duration-300">
                        <svg className="w-4 h-4 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <span className="text-[10px] font-semibold text-[#7dd3e0]">{item.category}</span>
                        <h4 className="text-sm font-bold text-white line-clamp-2 mt-1 group-hover:text-[#7dd3e0] transition-colors duration-300">
                          {item.title}
                        </h4>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Load More */}
        <div className="flex justify-center mt-8">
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
