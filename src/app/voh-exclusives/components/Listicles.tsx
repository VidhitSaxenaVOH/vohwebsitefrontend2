'use client';

import Heading from '@/app/components/heading';
import React, { useState, useEffect, useRef } from 'react';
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

interface ListiclesProps {
  articles: NewsItem[];
}

const Listicles = ({ articles }: ListiclesProps) => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredCenter, setHoveredCenter] = useState(false);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Derived length used by hooks — must be computed before any early return
  const listiclesLength = Math.min(articles?.length ?? 0, 5);

  // Auto-play — must be before early return to satisfy Rules of Hooks
  useEffect(() => {
    if (isPaused || listiclesLength === 0) return;
    const interval = setInterval(() => {
      setIsAnimating(true);
      setCurrentIndex((prev) => (prev === listiclesLength - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, listiclesLength]);

  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => setIsAnimating(false), 400);
      return () => clearTimeout(timer);
    }
  }, [isAnimating]);

  if (!articles || articles.length === 0) return null;

  const listiclesData = articles.slice(0, 5);

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev === 0 ? listiclesData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev === listiclesData.length - 1 ? 0 : prev + 1));
  };


  const getVisibleItems = () => {
    const items = [];
    for (let i = -2; i <= 2; i++) {
      let index = currentIndex + i;
      if (index < 0) index = listiclesData.length + index;
      if (index >= listiclesData.length) index = index % listiclesData.length;
      items.push({ ...listiclesData[index], position: i });
    }
    return items;
  };

  const visibleItems = getVisibleItems();

  const getCardStyles = (position: number) => {
    switch (position) {
      case -2: return { transform: 'translateX(-180%) scale(0.7)', opacity: 0, zIndex: 1 };
      case -1: return { transform: 'translateX(-95%) scale(0.85)', opacity: 0.7, zIndex: 2 };
      case 0:  return { transform: 'translateX(0%) scale(1)', opacity: 1, zIndex: 3 };
      case 1:  return { transform: 'translateX(95%) scale(0.85)', opacity: 0.7, zIndex: 2 };
      case 2:  return { transform: 'translateX(180%) scale(0.7)', opacity: 0, zIndex: 1 };
      default: return { transform: 'translateX(0%) scale(0.7)', opacity: 0, zIndex: 0 };
    }
  };

  const featuredItem = listiclesData[0];
  const smallItems = listiclesData.slice(1, 3);

  return (
    <section className="py-0 md:py-0">
      <Heading title="LISTICLES" linkText="EXPLORE ALL" linkHref="/voh-exclusives/listicles" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-0">

        {/* Mobile & Tablet Layout */}
        <div className="lg:hidden mt-4 md:mt-6">
          <Link href={featuredItem.url} className="block group">
            <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-md">
              <Image
                src={featuredItem.image}
                alt={featuredItem.title}
                fill
                loading="lazy"
                sizes="100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#00A7B5] text-white text-sm font-bold px-5 py-2 rounded-full">
                  Read More
                </span>
              </div>
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {featuredItem.category}
                </span>
                <span className="text-xs text-[#5D5D5D]" style={{ fontFamily: 'var(--font-poppins)' }}>
                  <SafeDate dateString={featuredItem.date} />
                </span>
              </div>
              <h3 className="text-base md:text-lg font-bold text-[#363030] leading-snug group-hover:text-[#03A8BF] transition-colors" style={{ fontFamily: 'var(--font-ibm)' }}>
                {featuredItem.title}
              </h3>
            </div>
          </Link>

          <div className="grid grid-cols-2 gap-3 md:gap-4 mt-5 md:mt-6">
            {smallItems.map((item) => (
              <Link key={item.id} href={item.url} className="flex flex-col group">
                <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-sm">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    loading="lazy"
                    sizes="50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#00A7B5] text-white text-xs font-bold px-4 py-1.5 rounded-full">
                      Read More
                    </span>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="flex flex-col gap-1 mb-1.5">
                    <span className="px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded w-fit" style={{ fontFamily: 'var(--font-poppins)' }}>
                      {item.category}
                    </span>
                    <span className="text-[10px] md:text-xs text-[#5D5D5D]" style={{ fontFamily: 'var(--font-poppins)' }}>
                      <SafeDate dateString={item.date} />
                    </span>
                  </div>
                  <h3 className="text-xs md:text-sm font-bold text-[#363030] leading-snug line-clamp-3 group-hover:text-[#03A8BF] transition-colors" style={{ fontFamily: 'var(--font-ibm)' }}>
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop Carousel Layout */}
        <div
          className="hidden lg:block"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative mt-6 md:mt-10">
            {/* Prev Arrow */}
            <button
              onClick={handlePrev}
              disabled={isAnimating}
              className="absolute left-6 top-[150px] z-20 w-10 h-10 bg-[#E8E8E8] hover:bg-[#00A7B5] hover:text-white rounded-full shadow-md flex items-center justify-center transition-all duration-200 disabled:opacity-50 group"
              aria-label="Previous listicle"
            >
              <svg className="w-5 h-5 text-[#4A4A4A] group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Next Arrow */}
            <button
              onClick={handleNext}
              disabled={isAnimating}
              className="absolute right-6 top-[150px] z-20 w-10 h-10 bg-[#E8E8E8] hover:bg-[#00A7B5] hover:text-white rounded-full shadow-md flex items-center justify-center transition-all duration-200 disabled:opacity-50 group"
              aria-label="Next listicle"
            >
              <svg className="w-5 h-5 text-[#4A4A4A] group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Cards Container */}
            <div className="relative h-[420px] overflow-hidden mx-16">
              <div className="absolute inset-0 flex items-center justify-center">
                {visibleItems.map((item) => {
                  const styles = getCardStyles(item.position);
                  const isCenter = item.position === 0;
                  const isHidden = Math.abs(item.position) > 1;

                  return (
                    <div
                      key={`${item.id}-${item.position}`}
                      className={`absolute flex flex-col w-[400px] ${isHidden ? 'hidden' : ''}`}
                      style={{
                        transform: styles.transform,
                        opacity: styles.opacity,
                        zIndex: styles.zIndex,
                        transition: 'all 400ms cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                      onMouseEnter={() => isCenter && setHoveredCenter(true)}
                      onMouseLeave={() => setHoveredCenter(false)}
                    >
                      <Link
                        href={item.url}
                        className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg group"
                      >
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          loading="lazy"
                          sizes="400px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {/* Hover overlay for center card */}
                        {isCenter && (
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 bg-[#00A7B5] text-white text-sm font-bold px-6 py-2.5 rounded-full">
                              Read More
                            </span>
                          </div>
                        )}
                      </Link>

                      <div
                        className="flex flex-col gap-1 mt-4 px-1"
                        style={{ opacity: Math.abs(item.position) <= 1 ? 1 : 0, transition: 'opacity 400ms cubic-bezier(0.4, 0, 0.2, 1)' }}
                      >
                        <p className="text-sm text-[#5D5D5D]" style={{ fontFamily: 'var(--font-poppins)' }}>
                          <SafeDate dateString={item.date} />
                        </p>
                        <h3
                          className={`font-bold text-[#363030] leading-snug line-clamp-4 ${isCenter ? 'text-xl' : 'text-lg'}`}
                          style={{ fontFamily: 'var(--font-ibm)' }}
                        >
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dot progress indicators */}
            {/* <div className="flex justify-center gap-2 mt-2">
              {listiclesData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  className={`rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-[#00A7B5] w-6 h-2'
                      : 'bg-gray-300 hover:bg-gray-400 w-2 h-2'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div> */}
          </div>
        </div>

        {/* See More Button */}
        <div className="flex justify-center mt-2 lg:mt-4">
          <Link
            href="/voh-exclusives/listicles"
            className="px-4 py-1.5 sm:px-6 sm:py-2 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#00A7B5]  transition-colors"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            See More
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Listicles;
