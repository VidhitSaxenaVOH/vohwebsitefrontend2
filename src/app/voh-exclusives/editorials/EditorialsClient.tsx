'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Heading from '@/app/components/heading';
import SafeDate from '@/app/components/SafeDate';

interface NewsItem {
  id: number;
  title: string;
  category: string;
  date: string;
  image: string;
  url: string;
}

interface EditorialsClientProps {
  articles: NewsItem[];
}

export default function EditorialsClient({ articles }: EditorialsClientProps) {
  const [displayCount, setDisplayCount] = useState(4); // Initially show 4 (1 featured + 3 side)

  if (!articles || articles.length === 0) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="bg-white rounded-b-[30px] md:rounded-b-[50px] pb-10 md:pb-14">
          <Heading
            title='EDITORIALS'
            linkText="EXPLORE ALL"
            linkHref="/voh-exclusives/editorials"
          />
          <div className="max-w-6xl mx-auto px-4 py-20 text-center">
            <p className="text-gray-500 text-xl">No editorials available yet.</p>
          </div>
        </div>
      </section>
    );
  }

  // Split articles
  const featuredEditorial = articles[0];
  const sideEditorials = articles.slice(1, 4); // Next 3 for sidebar
  const additionalArticles = articles.slice(4, displayCount); // Additional articles to show

  const hasMore = articles.length > displayCount;
  const remainingCount = articles.length - displayCount;

  const handleLoadMore = () => {
    setDisplayCount(prev => Math.min(prev + 3, articles.length)); // Load 3 more at a time
  };

  return (
    <section className="bg-[#EBF2F3]">
      <div className="bg-white rounded-b-[30px] md:rounded-b-[50px] pb-10 md:pb-14 py-8 md:py-12">
        {/* Header */}
        <div className="text-center mb-8 md:mb-10">
            <h2
              className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[42px] font-extrabold text-[#5D5D5D] tracking-wide"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              EDITORIALS
            </h2>
          </div>

        <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12 mt-6 md:mt-10">
          {/* Main Content Grid - Featured + Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {/* Left - Featured Card */}
            {featuredEditorial && (
              <Link
                href={featuredEditorial.url}
                className="flex flex-col group"
              >
                {/* Featured Thumbnail */}
                <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
                  <Image
                    src={featuredEditorial.image}
                    alt={featuredEditorial.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Featured Content */}
                <div className="mt-3 md:mt-4">
                  <h2
                    className="text-lg md:text-xl lg:text-2xl font-bold text-[#363030] leading-snug group-hover:text-[#03A8BF] transition-colors"
                    style={{ fontFamily: "var(--font-ibm)" }}
                  >
                    {featuredEditorial.title}
                  </h2>

                  {/* Author and Date */}
                  <div 
                    className="flex items-center gap-4 mt-2 text-sm text-[#5D5D5D]"
                    style={{ fontFamily: "var(--font-poppins)" }}
                  >
                    <span>By VOH Team</span>
                    <SafeDate dateString={featuredEditorial.date} />
                  </div>
                </div>
              </Link>
            )}

            {/* Right - Side Cards Stack */}
            <div className="flex flex-col gap-4 md:gap-8">
              {sideEditorials.map((editorial) => (
                <Link
                  key={editorial.id}
                  href={editorial.url}
                  className="flex items-start gap-4 group"
                >
                  {/* Thumbnail */}
                  <div className="relative w-[120px] sm:w-[140px] md:w-40 aspect-video rounded-lg md:rounded-xl overflow-hidden shrink-0 shadow-sm">
                    <Image
                      src={editorial.image}
                      alt={editorial.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-1 pt-1 flex-1">
                    {/* Title */}
                    <h3
                      className="text-sm md:text-base font-bold text-[#363030] leading-snug line-clamp-3 group-hover:text-[#03A8BF] transition-colors"
                      style={{ fontFamily: "var(--font-ibm)" }}
                    >
                      {editorial.title}
                    </h3>

                    {/* Date */}
                    <p
                      className="text-xs md:text-sm text-[#5D5D5D] mt-1"
                      style={{ fontFamily: "var(--font-poppins)" }}
                    >
                      <SafeDate dateString={editorial.date} />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Additional Articles Grid - 3 columns */}
          {additionalArticles.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-8 md:mt-12">
              {additionalArticles.map((editorial) => (
                <Link
                  key={editorial.id}
                  href={editorial.url}
                  className="flex flex-col group"
                >
                  {/* Thumbnail */}
                  <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
                    <Image
                      src={editorial.image}
                      alt={editorial.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="mt-3">
                    {/* Title */}
                    <h3
                      className="text-base md:text-lg font-bold text-[#363030] leading-snug line-clamp-3 group-hover:text-[#03A8BF] transition-colors"
                      style={{ fontFamily: "var(--font-ibm)" }}
                    >
                      {editorial.title}
                    </h3>

                    {/* Date */}
                    <p
                      className="text-xs md:text-sm text-[#5D5D5D] mt-2"
                      style={{ fontFamily: "var(--font-poppins)" }}
                    >
                      <SafeDate dateString={editorial.date} />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Load More Button */}
          {hasMore && (
            <div className="flex justify-center mt-10 md:mt-14">
              <button
                onClick={handleLoadMore}
                className="px-8 py-1.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
                style={{ fontFamily: "var(--font-poppins)" }}
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}