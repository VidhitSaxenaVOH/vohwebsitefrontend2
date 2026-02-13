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

interface IdeaLeaderProps {
  articles: NewsItem[];
}

const IdeaLeader = ({ articles }: IdeaLeaderProps) => {
  // If no articles, return null
  if (!articles || articles.length === 0) {
    return null;
  }

  // Show first 4 articles for preview
  const ideaLeadersData = articles.slice(0, 4);

  return (
    <section className="py-8 md:py-12">
      {/* Header */}
      <Heading title="IDEA LEADER" linkText="EXPLORE ALL" linkHref="/voh-exclusives/idea-leader" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 mt-6 md:mt-10">
        {/* Cards Grid - 2 columns on mobile, 3 on medium, 4 on large */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
          {ideaLeadersData.map((leader) => (
            <Link
              key={leader.id}
              href={leader.url}
              className="flex flex-col bg-white rounded-2xl md:rounded-3xl p-4 md:p-5 shadow-[0_2px_15px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-shadow group"
            >
              {/* Top Section - Image and Name */}
              <div className="flex items-center gap-3 md:gap-4">
                {/* Circular Image with Border */}
                <div className="relative w-[70px] h-[70px] md:w-26 md:h-26 rounded-full overflow-hidden shrink-0 border-[3px] border-[#03A8BF]/30">
                  <Image src={leader.image} alt={leader.title} fill className="object-cover" />
                </div>

                {/* Name - Using category */}
                <h3 className="text-sm md:text-base lg:text-lg font-bold text-[#363030] leading-tight" style={{ fontFamily: 'var(--font-ibm)' }}>
                  {leader.category}
                </h3>
              </div>

              {/* Title - Centered */}
              <p
                className="text-sm md:text-base text-[#000000] font-semibold text-center leading-snug mt-4 line-clamp-2"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                {leader.title}
              </p>

              {/* Date - Centered */}
              <p className="text-xs md:text-sm text-[#5D5D5D] text-center mt-2" style={{ fontFamily: 'var(--font-poppins)' }}>
                {leader.date}
              </p>
            </Link>
          ))}
        </div>

        {/* Read More Button */}
        <div className="flex justify-center mt-8 md:mt-12">
          <Link
            href="/voh-exclusives/idea-leader"
            className="px-8 py-2 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Read More
          </Link>
        </div>
      </div>
    </section>
  );
};

export default IdeaLeader;