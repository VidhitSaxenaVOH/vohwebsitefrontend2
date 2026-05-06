'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SafeDate from '@/app/components/SafeDate';
import type { Newsletter, NewsletterFrequency } from '@/types/newsletter.types';

type Filter = 'all' | NewsletterFrequency;

const FILTERS: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Daily', value: 'daily' },
  { label: 'Weekly', value: 'weekly' },
  { label: 'Monthly', value: 'monthly' },
];

interface Props {
  newsletters: Newsletter[];
}

export default function NewsletterListClient({ newsletters }: Props) {
  const [activeFilter, setActiveFilter] = useState<Filter>('all');

  const filtered =
    activeFilter === 'all'
      ? newsletters
      : newsletters.filter((n) => n.frequency === activeFilter);

  return (
    <>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8" style={{ fontFamily: 'var(--font-poppins)' }}>
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => setActiveFilter(value)}
            className={`px-5 py-2 rounded-full text-sm font-semibold border transition-colors duration-200 ${
              activeFilter === value
                ? 'bg-[#00A7B5] text-white border-[#00A7B5]'
                : 'bg-white text-gray-600 border-gray-300 hover:border-[#00A7B5] hover:text-[#00A7B5]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-500" style={{ fontFamily: 'var(--font-poppins)' }}>
          No newsletters found for this filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((newsletter) => (
            <NewsletterCard key={newsletter.id} newsletter={newsletter} />
          ))}
        </div>
      )}
    </>
  );
}

function NewsletterCard({ newsletter }: { newsletter: Newsletter }) {
  const description =
    newsletter.description ||
    newsletter.subtitle ||
    '';

  const href = `/newsletter/${newsletter.slug}`;

  const frequencyColors: Record<NewsletterFrequency, string> = {
    daily: 'bg-emerald-100 text-emerald-700',
    weekly: 'bg-blue-100 text-blue-700',
    monthly: 'bg-purple-100 text-purple-700',
  };

  return (
    <article className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col">
      {/* Image */}
      <Link href={href} className="block relative aspect-video overflow-hidden bg-gray-100 shrink-0">
        {newsletter.hero_image ? (
          <Image
            src={newsletter.hero_image}
            alt={newsletter.hero_image_alt || newsletter.title}
            fill
            loading="lazy"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized={newsletter.hero_image.startsWith('http')}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#00A7B5]/10 to-[#1D9AEC]/10">
            <span className="text-4xl text-[#00A7B5]/30">✉</span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1" style={{ fontFamily: 'var(--font-poppins)' }}>
        {/* Frequency badge + date */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide ${
              frequencyColors[newsletter.frequency] || 'bg-gray-100 text-gray-600'
            }`}
          >
            {newsletter.frequency}
          </span>
          <span className="text-gray-500 text-xs">
            <SafeDate dateString={newsletter.published_at || newsletter.date} />
          </span>
        </div>

        {/* Title */}
        <Link href={href}>
          <h2 className="text-gray-900 font-bold text-base leading-snug mb-2 line-clamp-2 group-hover:text-[#00A7B5] transition-colors duration-200">
            {newsletter.title}
          </h2>
        </Link>

        {/* Short description */}
        {description && (
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-4 flex-1">
            {description}
          </p>
        )}

        {/* Read More */}
        <Link
          href={href}
          className="mt-auto inline-flex items-center gap-1 text-[#00A7B5] text-sm font-semibold hover:underline"
        >
          Read More
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
