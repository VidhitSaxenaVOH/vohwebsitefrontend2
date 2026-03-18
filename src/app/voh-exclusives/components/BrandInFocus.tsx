'use client';

import Heading from '@/app/components/heading';
import React, { useState, useRef } from 'react';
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

interface BrandInFocusProps {
  articles: NewsItem[];
}

const BrandInFocus = ({ articles }: BrandInFocusProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  if (!articles || articles.length === 0) return null;

  const brandInFocusData = articles.slice(0, 6);
  const visibleCount = 3;

  const handlePrev = () => setCurrentIndex((prev) => Math.max(0, prev - 1));
  const handleNext = () => {
    const maxIndex = Math.max(0, brandInFocusData.length - visibleCount);
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < brandInFocusData.length - visibleCount;

  return (
    <section className="bg-[#EBF2F3]">
      <div className="bg-white pt-6">
        <Heading title="BRAND IN FOCUS" linkText="EXPLORE ALL" linkHref="/voh-exclusives/brand-in-focus" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">

          {/* Mobile & Tablet Grid */}
          <div className="lg:hidden mt-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
              {brandInFocusData.slice(0, 4).map((item) => (
                <Link key={item.id} href={item.url} className="flex flex-col group">
                  <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-sm">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {/* <div className="absolute top-2 left-2">
                      <span className="px-2 py-0.5 bg-black/60 backdrop-blur-sm text-white text-[9px] font-bold rounded">
                        {item.category}
                      </span>
                    </div> */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#00A7B5] text-white text-xs font-bold px-4 py-1.5 rounded-full">
                        Explore
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 mt-2 md:mt-3">
                    <p className="text-[10px] md:text-xs text-[#5D5D5D]" style={{ fontFamily: 'var(--font-poppins)' }}>
                      <SafeDate dateString={item.date} />
                    </p>
                    <h3 className="text-xs md:text-sm font-bold text-[#363030] leading-snug line-clamp-2 group-hover:text-[#03A8BF] transition-colors" style={{ fontFamily: 'var(--font-ibm)' }}>
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop — 3 visible cards */}
          <div className="hidden lg:block">
            <div className="relative mt-8 md:mt-10">
              <button
                onClick={handlePrev}
                disabled={!canGoPrev}
                className={`absolute -left-5 top-[100px] z-20 w-10 h-10 rounded-full shadow-md flex items-center justify-center transition-all duration-200 ${
                  canGoPrev ? 'bg-[#4A4A4A] hover:bg-[#00A7B5] cursor-pointer' : 'bg-[#4A4A4A] opacity-30 cursor-not-allowed'
                }`}
                aria-label="Previous"
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={handleNext}
                disabled={!canGoNext}
                className={`absolute -right-5 top-[100px] z-20 w-10 h-10 rounded-full shadow-md flex items-center justify-center transition-all duration-200 ${
                  canGoNext ? 'bg-[#4A4A4A] hover:bg-[#00A7B5] cursor-pointer' : 'bg-[#4A4A4A] opacity-30 cursor-not-allowed'
                }`}
                aria-label="Next"
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              <div className="overflow-hidden">
                <div
                  ref={containerRef}
                  className="flex gap-6"
                  style={{
                    transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
                    transition: 'transform 400ms cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  {brandInFocusData.map((item) => (
                    <div
                      key={item.id}
                      className="shrink-0 w-[calc(33.333%-16px)]"
                      onMouseEnter={() => setHoveredId(item.id)}
                      onMouseLeave={() => setHoveredId(null)}
                    >
                      <Link href={item.url} className="group block">
                        <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-md">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            loading="lazy"
                            sizes="33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {/* <div className="absolute top-3 left-3">
                            <span className="px-2.5 py-1 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold rounded">
                              {item.category}
                            </span>
                          </div> */}
                          {/* CTA overlay slides up on hover */}
                          <div
                            className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#00A7B5] to-transparent transition-all duration-300"
                            style={{
                              opacity: hoveredId === item.id ? 1 : 0,
                              transform: hoveredId === item.id ? 'translateY(0)' : 'translateY(20px)',
                            }}
                          >
                            <span className="text-white font-bold text-sm flex items-center gap-1.5">
                              Explore Brand
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" />
                              </svg>
                            </span>
                          </div>
                        </div>

                        <div className="mt-3 pb-2 border-b-2 border-transparent group-hover:border-[#00A7B5] transition-colors duration-300">
                          <p className="text-xs text-[#5D5D5D] mb-1" style={{ fontFamily: 'var(--font-poppins)' }}>
                            <SafeDate dateString={item.date} />
                          </p>
                          <h3 className="text-base font-bold text-[#363030] leading-snug line-clamp-2 group-hover:text-[#03A8BF] transition-colors" style={{ fontFamily: 'var(--font-ibm)' }}>
                            {item.title}
                          </h3>
                          {item.subtitle && (
                            <p className="text-sm text-[#5D5D5D] leading-snug line-clamp-2 mt-1" style={{ fontFamily: 'var(--font-poppins)' }}>
                              {item.subtitle}
                            </p>
                          )}
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-6 pb-6">
            <Link
              href="/voh-exclusives/brand-in-focus"
              className="px-8 py-2 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#00A7B5] transition-colors"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              See More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandInFocus;
