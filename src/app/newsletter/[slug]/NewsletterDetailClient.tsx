'use client';

import Image from 'next/image';
import Link from 'next/link';
import SafeDate from '@/app/components/SafeDate';
import ShareButtons from '@/components/content-layouts/TextContentLayout/ShareButtons';
import ContentRenderer from '@/components/content-layouts/TextContentLayout/ContentRenderer';
import type { Newsletter, NewsletterFrequency } from '@/types/newsletter.types';

interface Props {
  newsletter: Newsletter;
}

const frequencyColors: Record<NewsletterFrequency, string> = {
  daily: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  weekly: 'bg-blue-100 text-blue-700 border-blue-200',
  monthly: 'bg-purple-100 text-purple-700 border-purple-200',
};

export default function NewsletterDetailClient({ newsletter }: Props) {
  const pageUrl =
    newsletter.url ||
    (typeof window !== 'undefined' ? window.location.href : '');

  return (
    <section className="bg-[#EBF2F3]">
      <div className="max-w-full rounded-b-[20px] md:rounded-b-[40px] bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">

          {/* Back link */}
          <div className="mb-6">
            <Link
              href="/newsletter"
              className="inline-flex items-center gap-1.5 text-sm text-[#00A7B5] hover:underline font-medium"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Newsletters
            </Link>
          </div>

          {/* Frequency Badge */}
          <div className="mb-3">
            <span
              className={`inline-block px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide border ${
                frequencyColors[newsletter.frequency] || 'bg-gray-100 text-gray-600 border-gray-200'
              }`}
              style={{ fontFamily: 'var(--font-ibm)' }}
            >
              {newsletter.frequency}
            </span>
          </div>

          {/* Title */}
          <h1
            className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-gray-900 mb-3"
            style={{ fontFamily: 'var(--font-ibm)' }}
          >
            {newsletter.title}
          </h1>

          {/* Author */}
          {newsletter.author_name && (
            <div className="mb-3" style={{ fontFamily: 'var(--font-poppins)' }}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 border border-gray-300 text-gray-700 text-sm font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-500 inline-block" />
                {newsletter.author_name}
              </span>
            </div>
          )}

          {/* Metadata row */}
          <div
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 mb-6 border-b border-gray-200"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            <div className="flex items-center gap-1.5 text-sm flex-wrap">
              <span className="font-semibold text-gray-900">Published on:</span>
              <span className="text-gray-600">
                <SafeDate dateString={newsletter.published_at || newsletter.date} />
              </span>
            </div>

            <ShareButtons url={pageUrl} title={newsletter.title} />
          </div>

          {/* Hero Image */}
          {newsletter.hero_image && (
            <>
              <div className="relative w-full aspect-video mb-3 overflow-hidden rounded-lg">
                <Image
                  src={newsletter.hero_image}
                  alt={newsletter.hero_image_alt || newsletter.title}
                  fill
                  className="object-cover"
                  priority
                  unoptimized={newsletter.hero_image.startsWith('http')}
                />
              </div>
              {newsletter.subtitle && (
                <p
                  className="italic text-gray-500 text-sm mb-8"
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {newsletter.subtitle}
                </p>
              )}
            </>
          )}

          {/* Article body */}
          <div className="prose prose-lg max-w-none" style={{ fontFamily: 'var(--font-poppins)' }}>
            {/* ContentRenderer expects block_type, content, metadata, display_order — same shape as NewsletterContentBlock */}
            <ContentRenderer blocks={(newsletter.content_blocks || []) as any} />
          </div>

          {/* Tags */}
          {newsletter.tags && newsletter.tags.length > 0 && (
            <div className="flex flex-wrap gap-3 mt-8" style={{ fontFamily: 'var(--font-poppins)' }}>
              {newsletter.tags.map((tag) => (
                <span
                  key={tag.id}
                  className="px-4 py-2 rounded-lg bg-[#EEF5F6] text-[#4A4A4A] text-sm font-medium border border-[#D6E7EA]"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
