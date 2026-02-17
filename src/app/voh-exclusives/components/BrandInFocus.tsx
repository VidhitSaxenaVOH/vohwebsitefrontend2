'use client';

import Heading from '@/app/components/heading';
import React, { useState, useRef, useEffect } from 'react';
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

interface BrandInFocusProps {
  articles: NewsItem[];
}

const BrandInFocus = ({ articles }: BrandInFocusProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // If no articles, return null
  if (!articles || articles.length === 0) {
    return null;
  }

  // Use up to 6 articles for preview
  const brandInFocusData = articles.slice(0, 6);

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const visibleCount = 4;

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    const maxIndex = Math.max(0, brandInFocusData.length - visibleCount);
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < brandInFocusData.length - visibleCount;

  return (
    <section className="py-8 md:py-12">
      {/* Header */}
      <Heading title="BRAND IN FOCUS" linkText="EXPLORE ALL" linkHref="/voh-exclusives/brand-in-focus" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Mobile & Tablet Grid Layout */}
        <div className="lg:hidden mt-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
            {brandInFocusData.map((item) => (
              <Link key={item.id} href={item.url} className="flex flex-col group">
                {/* Thumbnail */}
                <div className="relative w-full aspect-video rounded-lg md:rounded-xl overflow-hidden shadow-sm">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover aspect-video transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col gap-1 mt-2 md:mt-3">
                  {/* Date */}
                  <p className="text-[10px] md:text-xs text-[#5D5D5D]" style={{ fontFamily: 'var(--font-poppins)' }}>
                    <span className="font-semibold">Date</span> {item.date}
                  </p>

                  {/* Title */}
                  <h3
                    className="text-xs md:text-sm font-bold text-[#363030] leading-snug line-clamp-2 group-hover:text-[#03A8BF] transition-colors"
                    style={{ fontFamily: 'var(--font-ibm)' }}
                  >
                    {item.title}
                  </h3>

                  {/* Description */}
                  {item.subtitle && (
                    <p
                      className="text-[10px] md:text-xs text-[#5D5D5D] leading-snug line-clamp-3 mt-1"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      {item.subtitle}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop Carousel Layout */}
        <div className="hidden lg:block">
          <div className="relative mt-6 md:mt-10">
            {/* Navigation Arrow - Left */}
            <button
              onClick={handlePrev}
              disabled={!canGoPrev}
              className={`absolute -left-4 xl:-left-8 top-[100px] z-20 w-9 h-9 rounded-full shadow-md flex items-center justify-center transition-all duration-200 ${
                canGoPrev
                  ? 'bg-[#4A4A4A] hover:bg-[#363030] cursor-pointer'
                  : 'bg-[#4A4A4A] opacity-50 cursor-not-allowed'
              }`}
              aria-label="Previous items"
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Navigation Arrow - Right */}
            <button
              onClick={handleNext}
              disabled={!canGoNext}
              className={`absolute -right-4 xl:-right-8 top-[100px] z-20 w-9 h-9 rounded-full shadow-md flex items-center justify-center transition-all duration-200 ${
                canGoNext
                  ? 'bg-[#4A4A4A] hover:bg-[#363030] cursor-pointer'
                  : 'bg-[#4A4A4A] opacity-50 cursor-not-allowed'
              }`}
              aria-label="Next items"
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Cards Container */}
            <div className="overflow-hidden mx-2">
              <div
                ref={containerRef}
                className="flex gap-5 xl:gap-6"
                style={{
                  transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
                  transition: 'transform 400ms cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                {brandInFocusData.map((item) => (
                  <div key={item.id} className="shrink-0 w-[calc(25%-15px)]">
                    {/* Thumbnail */}
                    <Link
                      href={item.url}
                      className="relative block w-full aspect-video rounded-xl overflow-hidden shadow-md group"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </Link>

                    {/* Content */}
                    <div className="flex flex-col gap-1.5 mt-3">
                      {/* Date */}
                      <p className="text-sm text-[#5D5D5D]" style={{ fontFamily: 'var(--font-poppins)' }}>
                        <span className="font-semibold">Date</span> {item.date}
                      </p>

                      {/* Title */}
                      <h3 className="text-base font-bold text-[#363030] leading-snug line-clamp-2" style={{ fontFamily: 'var(--font-ibm)' }}>
                        {item.title}
                      </h3>

                      {/* Description */}
                      {item.subtitle && (
                        <p className="text-sm text-[#5D5D5D] leading-snug line-clamp-3" style={{ fontFamily: 'var(--font-poppins)' }}>
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* See More Button */}
        <div className="flex justify-center mt-8 md:mt-12">
          <Link
            href="/voh-exclusives/brand-in-focus"
            className="px-8 py-1.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            See More
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BrandInFocus;