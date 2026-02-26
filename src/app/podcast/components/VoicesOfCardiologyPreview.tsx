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
}

interface VoicesOfCardiologyPreviewProps {
  articles: NewsItem[];
}

export default function VoicesOfCardiologyPreview({ articles }: VoicesOfCardiologyPreviewProps) {
  if (!articles || articles.length === 0) return null;

  const featured = articles[0];
  const rest = articles.slice(1, 3);

  return (
    <section className="py-8 md:py-12" style={{ fontFamily: 'var(--font-ibm)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Label */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-8 bg-[#C0392B] rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-[#363030] tracking-tight">
              VOICES OF CARDIOLOGY
            </h2>
          </div>
          <Link
            href="/podcast/voices-of-cardiology"
            className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-[#C0392B] hover:gap-3 transition-all duration-300"
          >
            VIEW ALL
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Featured Card — Large hero */}
        <Link href={featured.url} className="group block mb-4">
          <div className="relative bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100">
            <div className="flex flex-col md:flex-row">
              {/* Image */}
              <div className="relative w-full md:w-3/5 aspect-video overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Heart / cardiology accent overlay */}
                <div className="absolute top-3 left-3 bg-[#C0392B]/90 text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-wider uppercase">
                  ❤ Cardiology
                </div>
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#C0392B]/70 group-hover:scale-110 transition-all duration-300">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center p-5 md:p-8 md:w-2/5">
                <span className="inline-block w-fit px-3 py-1 text-[10px] font-bold text-[#C0392B] border border-[#C0392B]/40 rounded-full mb-3 tracking-wider uppercase">
                  {featured.category}
                </span>
                <h3 className="text-lg md:text-xl font-bold text-[#363030] leading-snug mb-3 group-hover:text-[#C0392B] transition-colors duration-300">
                  {featured.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4"><SafeDate dateString={featured.date} /></p>
                <div className="flex items-center gap-2 text-[#C0392B] font-semibold text-sm group-hover:gap-4 transition-all duration-300">
                  <span>LISTEN NOW</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </Link>

        {/* Two smaller cards */}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rest.map((item) => (
              <Link key={item.id} href={item.url} className="group block">
                <div className="flex gap-3 bg-white rounded-xl border border-gray-100 p-3 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="relative w-32 sm:w-36 aspect-video shrink-0 rounded-lg overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-black/30 flex items-center justify-center group-hover:bg-[#C0392B]/70 transition-colors duration-300">
                        <svg className="w-4 h-4 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center min-w-0">
                    <span className="text-[10px] font-semibold text-[#C0392B] mb-1">{item.category}</span>
                    <h4 className="text-sm font-bold text-[#363030] line-clamp-2 group-hover:text-[#C0392B] transition-colors duration-300">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1"><SafeDate dateString={item.date} /></p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Load More */}
        <div className="flex justify-center mt-8">
          <Link
            href="/podcast/voices-of-cardiology"
            className="px-4 py-1.5 sm:px-6 sm:py-2 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#C0392B] transition-colors"
          >
            Load More
          </Link>
        </div>
      </div>
    </section>
  );
}
