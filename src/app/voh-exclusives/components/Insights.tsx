'use client';

import Heading from '@/app/components/heading';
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

interface InsightsProps {
  articles: NewsItem[];
}

const Insights = ({ articles }: InsightsProps) => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  if (!articles || articles.length === 0) return null;

  const featured = articles[0];
  const sideArticles = articles.slice(1, 4);
  const mobileAll = articles.slice(0, 4);

  return (
    <section id="insights" className="py-6">
      <Heading title="INSIGHTS" linkText="EXPLORE ALL" linkHref="/voh-exclusives/insights" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mt-4 md:mt-6">

        {/* ── MOBILE LAYOUT ── */}
        <div className="lg:hidden space-y-4">
          {mobileAll.map((item, index) => (
            <Link key={item.id} href={item.url} className="group flex gap-3 items-start">
              {/* Number */}
              <span className="shrink-0 text-3xl font-black text-gray-100 leading-none mt-1 w-8 text-right select-none">
                {String(index + 1).padStart(2, '0')}
              </span>

              {/* Thumbnail 16:9 */}
              <div className="relative w-28 aspect-video rounded-lg overflow-hidden shrink-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  loading="lazy"
                  sizes="112px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* <span className="inline-block px-2 py-0.5 bg-[#00A7B5]/10 border border-[#00A7B5]/40 text-[#00A7B5] text-[10px] font-semibold rounded mb-1">
                  {item.category}
                </span> */}
                <h3 className="text-[#363030] text-xs font-bold leading-snug line-clamp-2 group-hover:text-[#03A8BF] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[#5D5D5D] text-[10px] mt-1">
                  <SafeDate dateString={item.date} />
                </p>
              </div>
            </Link>
          ))}

          <div className="flex justify-center pt-2">
            <Link
              href="/voh-exclusives/insights"
              className="px-8 py-2 bg-[#00A7B5] text-white text-sm font-semibold rounded-full hover:bg-[#008a96] transition-colors"
            >
              Explore All Insights
            </Link>
          </div>
        </div>

        {/* ── DESKTOP LAYOUT ── */}
        <div className="hidden lg:grid grid-cols-12 gap-6">

          {/* LEFT — Large Featured Card (image with overlay — text stays white on dark gradient) */}
          <div className="col-span-7">
            <Link
              href={featured.url}
              className="group relative block w-full aspect-video rounded-2xl overflow-hidden"
              onMouseEnter={() => setHoveredId(featured.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                loading="lazy"
                sizes="(max-width: 1280px) 58vw, 700px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              <div className="absolute top-4 left-5 text-7xl font-black text-white/10 leading-none select-none">01</div>

              {/* <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-[#00A7B5]/80 backdrop-blur-sm text-white text-xs font-bold rounded-full">
                  {featured.category}
                </span>
              </div> */}

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h2 className="text-white text-xl lg:text-2xl font-bold leading-snug line-clamp-3 mb-2 group-hover:text-[#00C9D8] transition-colors">
                  {featured.title}
                </h2>
                <p className="text-white/60 text-sm">
                  <SafeDate dateString={featured.date} />
                </p>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{ maxHeight: hoveredId === featured.id ? '48px' : '0px' }}
                >
                  <div className="flex items-center gap-2 mt-3 text-[#00C9D8] font-semibold text-sm">
                    Read Insight
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* RIGHT — 3 Stacked Side Cards */}
          <div className="col-span-5 flex flex-col gap-3">
            {sideArticles.map((item, index) => (
              <Link
                key={item.id}
                href={item.url}
                className="group flex gap-4 items-center p-3 rounded-xl border border-gray-200 hover:border-[#00A7B5]/50 hover:bg-gray-50 transition-all duration-300"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Number */}
                <span className="shrink-0 text-4xl font-black text-gray-100 w-10 text-right leading-none select-none">
                  {String(index + 2).padStart(2, '0')}
                </span>

                {/* Thumbnail 16:9 */}
                <div className="relative w-[160px] aspect-video rounded-lg overflow-hidden shrink-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    loading="lazy"
                    sizes="160px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {/* <span className="inline-block px-2 py-0.5 bg-[#00A7B5]/10 border border-[#00A7B5]/40 text-[#00A7B5] text-[10px] font-semibold rounded mb-1.5">
                    {item.category}
                  </span> */}
                  <h3 className="text-[#363030] text-sm font-bold leading-snug line-clamp-2 group-hover:text-[#03A8BF] transition-colors mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[#5D5D5D] text-xs">
                    <SafeDate dateString={item.date} />
                  </p>
                </div>

                {/* Arrow */}
                <svg
                  className={`shrink-0 w-4 h-4 text-[#00A7B5] transition-all duration-300 ${hoveredId === item.id ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
};

export default Insights;
