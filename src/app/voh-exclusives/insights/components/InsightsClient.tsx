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
  subtitle?: string;
}

interface InsightsClientProps {
  articles: NewsItem[];
}

export default function InsightsClient({ articles }: InsightsClientProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  if (!articles || articles.length === 0) {
    return (
      <section className="min-h-[60vh] flex items-center justify-center">
        <p className="text-[#5D5D5D] text-lg">No insights available yet. Check back soon.</p>
      </section>
    );
  }

  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <section className="bg-white min-h-screen">
      {/* Hero Banner */}
      <div className="bg-[#EBF2F3] py-10 md:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 bg-[#00A7B5] rounded-full" />
            <h1 className="text-3xl md:text-5xl font-black text-[#363030] tracking-tight">INSIGHTS</h1>
          </div>
          <p className="text-[#5D5D5D] text-base md:text-lg max-w-2xl ml-4">
            In-depth analysis, expert perspectives, and data-driven healthcare narratives.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">

        {/* Featured Article */}
        <Link
          href={featured.url}
          className="group relative block w-full aspect-video rounded-2xl overflow-hidden mb-10"
          onMouseEnter={() => setHoveredId(featured.id)}
          onMouseLeave={() => setHoveredId(null)}
        >
          <Image
            src={featured.image}
            alt={featured.title}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          {/* Featured badge */}
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="px-3 py-1 bg-[#00A7B5] text-white text-xs font-bold rounded-full">
              FEATURED
            </span>
            <span className="px-3 py-1 bg-white/10 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
              {featured.category}
            </span>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold leading-snug mb-2 group-hover:text-[#00C9D8] transition-colors line-clamp-2">
              {featured.title}
            </h2>
            <p className="text-white/60 text-sm md:text-base">
              <SafeDate dateString={featured.date} />
            </p>
            <div
              className="overflow-hidden transition-all duration-300"
              style={{ maxHeight: hoveredId === featured.id ? '48px' : '0px' }}
            >
              <div className="flex items-center gap-2 mt-3 text-[#00C9D8] font-semibold">
                Read Full Insight
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </Link>

        {/* Grid of rest */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {rest.map((item) => (
            <Link
              key={item.id}
              href={item.url}
              className="group flex flex-col rounded-xl overflow-hidden border border-gray-200 hover:border-[#00A7B5]/50 transition-all duration-300 hover:shadow-md"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image 16:9 */}
              <div className="relative w-full aspect-video overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Category overlay */}
                <div className="absolute top-3 left-3">
                  <span className="px-2 py-0.5 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold rounded">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col flex-1 bg-white">
                <h3 className="text-[#363030] text-sm md:text-base font-bold leading-snug line-clamp-2 group-hover:text-[#03A8BF] transition-colors mb-2 flex-1">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="text-[#5D5D5D] text-xs leading-relaxed line-clamp-2 mb-3">
                    {item.subtitle}
                  </p>
                )}
                <div className="flex items-center justify-between mt-auto">
                  <p className="text-[#5D5D5D] text-xs">
                    <SafeDate dateString={item.date} />
                  </p>
                  <span
                    className={`text-[#00A7B5] text-xs font-semibold flex items-center gap-1 transition-all duration-300 ${
                      hoveredId === item.id ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    Read More
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
