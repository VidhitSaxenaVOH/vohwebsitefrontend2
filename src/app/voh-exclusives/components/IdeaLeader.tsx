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
}

interface IdeaLeaderProps {
  articles: NewsItem[];
}

const IdeaLeader = ({ articles }: IdeaLeaderProps) => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  if (!articles || articles.length === 0) return null;

  const ideaLeadersData = articles.slice(0, 4);

  return (
    <section className='bg-[#EBF2F3]'>
      <div className="py-6 rounded-b-[20px] md:rounded-b-[40px] bg-white">
        <Heading title="IDEA LEADER" linkText="EXPLORE ALL" linkHref="/voh-exclusives/idea-leader" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 mt-4 md:mt-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
          {ideaLeadersData.map((leader) => (
            <Link
              key={leader.id}
              href={leader.url}
              className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-[0_2px_15px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,167,181,0.2)] transition-all duration-300"
              onMouseEnter={() => setHoveredId(leader.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                transform: hoveredId === leader.id ? 'translateY(-4px)' : 'translateY(0)',
                transition: 'transform 300ms ease, box-shadow 300ms ease',
              }}
            >
              {/* 16:9 Image */}
              <div className="relative w-full aspect-video overflow-hidden">
                <Image
                  src={leader.image}
                  alt={leader.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Dark overlay on hover */}
                <div
                  className="absolute inset-0 bg-[#00A7B5]/10 flex items-center justify-center transition-opacity duration-300"
                  style={{ opacity: hoveredId === leader.id ? 1 : 0 }}
                >
                  <span className="text-white font-bold text-sm px-4 py-2 border-2 border-white rounded-full">
                    Read Article
                  </span>
                </div>
                {/* Category pill */}
                {/* <div className="absolute top-2 left-2">
                  <span className="px-2 py-0.5 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold rounded">
                    {leader.category}
                  </span>
                </div> */}
              </div>

              {/* Content */}
              <div className="p-3 md:p-4 flex flex-col flex-1">
                <h3
                  className="text-sm md:text-base font-bold text-[#363030] leading-snug line-clamp-3 group-hover:text-[#03A8BF] transition-colors flex-1"
                  style={{ fontFamily: 'var(--font-ibm)' }}
                >
                  {leader.title}
                </h3>

                <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-100">
                  <p className="text-xs text-[#5D5D5D]" style={{ fontFamily: 'var(--font-poppins)' }}>
                    <SafeDate dateString={leader.date} />
                  </p>
                  <span
                    className="text-[#00A7B5] text-xs font-semibold flex items-center gap-1 transition-all duration-300"
                    style={{ opacity: hoveredId === leader.id ? 1 : 0 }}
                  >
                    Read
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex justify-center mt-8 md:mt-12">
          <Link
            href="/voh-exclusives/idea-leader"
            className="px-8 py-2 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#00A7B5] transition-colors"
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

export default IdeaLeader;
