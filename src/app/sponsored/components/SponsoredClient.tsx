'use client';

import { useState } from 'react';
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

interface SponsoredClientProps {
  articles: NewsItem[];
}

export default function SponsoredClient({ articles }: SponsoredClientProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [marqueeHovered, setMarqueeHovered] = useState(false);

  if (!articles || articles.length === 0) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
          <div className="py-8 md:py-12 max-w-7xl mx-auto px-4">
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-black text-[#5D5D5D] text-center mb-8 uppercase tracking-wide"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              Sponsored Content
            </h2>
            <p className="text-center text-gray-500 text-xl">No content available yet.</p>
          </div>
        </div>
      </section>
    );
  }

  const marqueeArticles = articles.slice(0, 5);
  const gridArticles = articles.length > 5 ? articles.slice(5) : articles;

  // Triple for seamless infinite scroll
  const marqueeItems = [...marqueeArticles, ...marqueeArticles, ...marqueeArticles];

  return (
    <>
      <style>{`
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
        .marquee-track {
          animation: marqueeScroll 28s linear infinite;
          will-change: transform;
        }
        .marquee-track.paused {
          animation-play-state: paused;
        }
      `}</style>

      <section className="bg-[#EBF2F3]">
        <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">

          {/* ── HEADING ── */}
          <div className="pt-8 md:pt-12 pb-6 md:pb-8 max-w-7xl mx-auto px-4">
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-black text-[#5D5D5D] text-center uppercase tracking-wide"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              Sponsored Content
            </h2>
            <p
              className="text-center text-[#5D5D5D]/70 text-sm md:text-base mt-3"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              Curated healthcare stories from our trusted brand partners.
            </p>
          </div>

          {/* ── MARQUEE STRIP ── */}
          <div
            className="overflow-hidden pb-8 md:pb-10"
            onMouseEnter={() => setMarqueeHovered(true)}
            onMouseLeave={() => setMarqueeHovered(false)}
          >
            {/* Fade edges */}
            <div className="relative">
              <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-white to-transparent" />
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-white to-transparent" />

              <div
                className={`marquee-track flex gap-5 px-4${marqueeHovered ? ' paused' : ''}`}
                style={{ width: 'max-content' }}
              >
                {marqueeItems.map((item, index) => (
                  <Link
                    key={`${item.id}-${index}`}
                    href={item.url}
                    className="group shrink-0 w-[260px] md:w-[300px] flex flex-col rounded-xl overflow-hidden border border-gray-100 hover:border-[#00A7B5]/40 hover:shadow-md transition-all duration-300"
                  >
                    {/* 16:9 image */}
                    <div className="relative w-full aspect-video overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        loading="lazy"
                        sizes="300px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Teal overlay on hover */}
                      <div className="absolute inset-0 bg-[#00A7B5]/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-white font-bold text-xs px-4 py-1.5 border-2 border-white rounded-full">
                          Read Story
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-3 bg-white">
                      <h3
                        className="text-[#363030] text-xs font-bold leading-snug line-clamp-2 group-hover:text-[#03A8BF] transition-colors"
                        style={{ fontFamily: 'var(--font-ibm)' }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-[#5D5D5D] text-[10px] mt-1.5" style={{ fontFamily: 'var(--font-poppins)' }}>
                        <SafeDate dateString={item.date} />
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ALL STORIES GRID ── */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
        <h2
          className="text-3xl md:text-4xl lg:text-5xl font-black text-[#5D5D5D] text-center mb-8 md:mb-12 uppercase tracking-wide"
          style={{ fontFamily: 'var(--font-poppins)' }}
        >
          All Stories
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {gridArticles.map((item) => (
            <Link
              key={item.id}
              href={item.url}
              className="group flex flex-col"
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* 16:9 image */}
              <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-md">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Teal overlay */}
                <div
                  className="absolute inset-0 bg-[#00A7B5]/70 flex items-center justify-center transition-opacity duration-300"
                  style={{ opacity: hoveredCard === item.id ? 1 : 0 }}
                >
                  <span className="text-white font-bold text-sm px-5 py-2 border-2 border-white rounded-full">
                    Read Story
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-2 mt-4">
                <p className="text-xs md:text-sm text-[#5D5D5D]" style={{ fontFamily: 'var(--font-poppins)' }}>
                  <SafeDate dateString={item.date} />
                </p>
                <h3
                  className="text-base md:text-lg font-bold text-[#363030] leading-snug line-clamp-2 group-hover:text-[#03A8BF] transition-colors"
                  style={{ fontFamily: 'var(--font-ibm)' }}
                >
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
