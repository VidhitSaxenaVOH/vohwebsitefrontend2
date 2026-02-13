import Heading from '@/app/components/heading';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface NewsItem {
  id: number;
  title: string;
  category: string;
  date: string;
  image: string;
  url: string;
}

interface EditorialsProps {
  articles: NewsItem[];
}

const Editorials = ({ articles }: EditorialsProps) => {
  // If no articles, return null
  if (!articles || articles.length === 0) {
    return null;
  }

  // First article is featured, next 3 are side
  const featuredEditorial = articles[0];
  const sideEditorials = articles.slice(1, 4);

  return (
    <section className="bg-[#EBF2F3]">
      <div className="bg-white rounded-b-[30px] md:rounded-b-[50px] pb-10 md:pb-14">
        {/* Header */}
        <Heading title="EDITORIALS" linkText="EXPLORE ALL" linkHref="/voh-exclusives/editorials" />

        <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12 mt-6 md:mt-10">
          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {/* Left - Featured Card */}
            {featuredEditorial && (
              <Link href={featuredEditorial.url} className="flex flex-col group">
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
                    style={{ fontFamily: 'var(--font-ibm)' }}
                  >
                    {featuredEditorial.title}
                  </h2>

                  {/* Author and Date */}
                  <div className="flex items-center gap-4 mt-2 text-sm text-[#5D5D5D]" style={{ fontFamily: 'var(--font-poppins)' }}>
                    <span>By VOH Team</span>
                    <span>
                      <span className="font-semibold">Date</span> {featuredEditorial.date}
                    </span>
                  </div>
                </div>
              </Link>
            )}

            {/* Right - Side Cards Stack */}
            <div className="flex flex-col gap-4 md:gap-8">
              {sideEditorials.map((editorial) => (
                <Link key={editorial.id} href={editorial.url} className="flex items-start gap-4 group">
                  {/* Thumbnail */}
                  <div className="relative w-[120px] sm:w-[140px] md:w-40 h-20 sm:h-[90px] md:h-[100px] rounded-lg md:rounded-xl overflow-hidden shrink-0 shadow-sm aspect-video">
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
                      style={{ fontFamily: 'var(--font-ibm)' }}
                    >
                      {editorial.title}
                    </h3>

                    {/* Date */}
                    <p className="text-xs md:text-sm text-[#5D5D5D] mt-1" style={{ fontFamily: 'var(--font-poppins)' }}>
                      <span className="font-semibold">Date</span> {editorial.date}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Read More Button */}
          <div className="flex justify-center mt-10 md:mt-14">
            <Link
              href="/voh-exclusives/editorials"
              className="px-8 py-1.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              Read More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Editorials;