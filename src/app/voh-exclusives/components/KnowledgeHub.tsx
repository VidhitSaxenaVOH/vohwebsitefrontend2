'use client';

import Heading from '@/app/components/heading';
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

interface KnowledgeHubProps {
  articles: NewsItem[];
}

const KnowledgeHub = ({ articles }: KnowledgeHubProps) => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  if (!articles || articles.length === 0) return null;

  const data = articles.slice(0, 4);

  return (
    <section className="py-6 bg-white">
      <Heading title="KNOWLEDGE HUB" linkText="EXPLORE ALL" linkHref="/voh-exclusives/knowledge-hub" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mt-4 md:mt-6">

        {/* Mobile: vertical thumbnail list */}
        <div className="lg:hidden space-y-4">
          {data.map((item) => (
            <Link key={item.id} href={item.url} className="group flex gap-3 items-start">
              <div className="relative w-28 aspect-video rounded-lg overflow-hidden shrink-0 shadow-sm">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  loading="lazy"
                  sizes="112px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[#00A7B5] text-[10px] font-bold uppercase tracking-wider">
                  {item.category}
                </span>
                <h3 className="text-sm font-bold text-[#363030] leading-snug line-clamp-2 mt-0.5 group-hover:text-[#03A8BF] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[10px] text-[#5D5D5D] mt-1">
                  <SafeDate dateString={item.date} />
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Desktop: 2-column ranked list */}
        <div className="hidden lg:grid grid-cols-2 divide-x divide-gray-100">
          {data.map((item, index) => (
            <Link
              key={item.id}
              href={item.url}
              className={`group flex items-center gap-5 px-6 py-5 border-b border-gray-100 transition-all duration-300 hover:bg-gray-50 ${
                index % 2 === 0 ? 'pl-0' : ''
              }`}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Big decorative number */}
              <span
                className="shrink-0 text-6xl font-black leading-none w-16 text-right select-none transition-colors duration-300"
                style={{
                  color: hoveredId === item.id ? '#00A7B5' : '#E5E7EB',
                  fontFamily: 'var(--font-ibm)',
                }}
              >
                {String(index + 1).padStart(2, '0')}
              </span>

              {/* Thin divider */}
              <div className="w-px self-stretch bg-gray-200 shrink-0" />

              {/* Content */}
              <div className="flex-1 min-w-0">
                <span className="text-[#00A7B5] text-[10px] font-bold uppercase tracking-wider" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {item.category}
                </span>
                <h3
                  className="text-[#363030] text-sm font-bold leading-snug line-clamp-2 mt-1 group-hover:text-[#03A8BF] transition-colors"
                  style={{ fontFamily: 'var(--font-ibm)' }}
                >
                  {item.title}
                </h3>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-[#5D5D5D] text-xs" style={{ fontFamily: 'var(--font-poppins)' }}>
                    <SafeDate dateString={item.date} />
                  </p>
                  <span
                    className="text-[#00A7B5] text-xs font-semibold flex items-center gap-1 transition-opacity duration-300"
                    style={{ opacity: hoveredId === item.id ? 1 : 0 }}
                  >
                    Read
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Thumbnail */}
              <div className="relative w-[120px] aspect-video rounded-lg overflow-hidden shrink-0 shadow-sm">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  loading="lazy"
                  sizes="120px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <Link
            href="/voh-exclusives/knowledge-hub"
            className="px-8 py-1.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#00A7B5] transition-colors"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            See More
          </Link>
        </div>
      </div>
    </section>
  );
};

export default KnowledgeHub;
