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

interface VoiceOfChangeProps {
  articles: NewsItem[];
}

export default function VoiceOfChangePreview({ articles }: VoiceOfChangeProps) {
  if (!articles || articles.length === 0) return null;

  const displayArticles = articles.slice(0, 3);

  return (
    <section className="bg-[#EBF2F3]" style={{ fontFamily: 'var(--font-ibm)' }}>
      <div className="max-w-full mx-auto px-4 md:px-8 py-8 md:py-12 rounded-b-[20px] md:rounded-b-[40px] bg-white">
        <div className='max-w-6xl mx-auto'>
          {/* Section Label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1.5 h-8 bg-[#00A7B5] rounded-full" />
          <h2 className="text-2xl md:text-3xl font-bold text-[#363030] tracking-tight">
            VOICE OF CHANGE
          </h2>
        </div>

        {/* 3 equal cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {displayArticles.map((item) => (
            <Link key={item.id} href={item.url} className="group block">
              <div className="bg-[#F6F5F5] rounded-2xl overflow-hidden border border-gray-200">
                {/* Image */}
                <div className="relative w-full aspect-video overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Play button — appears on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 rounded-full bg-[#00A7B5] flex items-center justify-center shadow-lg scale-75 group-hover:scale-100 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 text-[10px] font-bold text-[#00A7B5] border border-[#00A7B5]/30 rounded-full tracking-wider uppercase">
                      {item.category}
                    </span>
                    <span className="text-xs text-gray-400"><SafeDate dateString={item.date} /></span>
                  </div>
                  <h3 className="text-sm md:text-base font-bold text-[#363030] line-clamp-2 leading-snug group-hover:text-[#00A7B5] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-3 text-[#00A7B5] font-semibold text-xs group-hover:gap-3 transition-all duration-300">
                    <span>WATCH NOW</span>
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
        <div className="flex justify-center mt-8">
          <Link
            href="/podcast/voice-of-change"
            className="px-8 py-2.5 bg-[#363030] text-white text-sm font-semibold rounded-full hover:bg-[#00A7B5] transition-colors shadow-md"
          >
            Load More
          </Link>
        </div>
        </div>
      </div>
    </section>
  );
}
