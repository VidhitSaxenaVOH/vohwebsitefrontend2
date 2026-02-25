"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { News } from '@/types/news.types';
import ShareButtons from '../TextContentLayout/ShareButtons';
import ContentRenderer from '../TextContentLayout/ContentRenderer';
import { newsApi } from '@/services/api/news.api';
import SafeDate from '@/app/components/SafeDate'

interface VideoContentLayoutProps {
  content: News;
}

export default function VideoContentLayout({ content }: VideoContentLayoutProps) {
  const [showVideo, setShowVideo] = useState(false);
  const [relatedPodcasts, setRelatedPodcasts] = useState<News[]>([]);

  // Fetch related podcasts from same section
  useEffect(() => {
    const sectionSlug = content.sections[0]?.slug;
    if (!sectionSlug) return;

    newsApi
      .getLatestNewsBySectionSlug(sectionSlug, 5)
      .then((data) => {
        const filtered = (data.news || []).filter((n) => n.id !== content.id).slice(0, 4);
        setRelatedPodcasts(filtered);
      })
      .catch(() => {});
  }, [content.id, content.sections]);

  // Get video embed URL from content_blocks with type 'embed'
  const videoEmbedBlock = content.content_blocks?.find(
    (block) => block.block_type === 'embed'
  );

  const getVideoUrl = () => {
    if (!videoEmbedBlock) return '';
    const iframeHtml = (videoEmbedBlock.metadata?.url as string | undefined) || videoEmbedBlock.content || '';
    const srcMatch = iframeHtml.match(/src=["']([^"']+)["']/);
    if (srcMatch && srcMatch[1]) return srcMatch[1];
    return iframeHtml;
  };

  const videoUrl = getVideoUrl();

  // Get category info
  const category =
    content.subsections && content.subsections.length > 0
      ? content.subsections[0]
      : content.sections[0];

  


  const allTags = content.tags || [];

  return (
    <>
      <section className="py-8 md:py-12 md:pb-0 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
        {/* Category Badge */}
        <div className="text-center mb-3">
          <Link
            href={`/${content.sections[0]?.slug || 'news'}`}
            className="inline-block w-fit px-3 py-1 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded hover:bg-[#00A7B5] hover:text-white transition-colors"
          >
            {category.name}
          </Link>
        </div>

        {/* Title */}
        <h1
          className="text-xl sm:text-2xl md:text-3xl font-bold text-black leading-tight mb-4 text-center"
          style={{ fontFamily: 'var(--font-ibm)' }}
        >
          {content.title}
        </h1>

       <div className="prose prose-lg max-w-none mb-6" style={{ fontFamily: 'var(--font-poppins)' }}>
          <ContentRenderer
            blocks={(content.content_blocks || []).filter((b) => b.block_type !== 'embed')}
          />
        </div>
        {/* Video Embed */}
        <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-6 md:mb-8 group shadow-md">
          {!showVideo ? (
            <>
              <Image
                src={content.hero_image || '/placeholder.jpg'}
                alt={content.hero_image_alt || content.title}
                fill
                className="object-cover"
                priority
                unoptimized={!!content.hero_image && content.hero_image.startsWith('http')}
              />
              <button
                onClick={() => setShowVideo(true)}
                className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-colors"
              >
                <div className="w-16 h-11 bg-[#FF0000] rounded-xl flex items-center justify-center hover:bg-[#CC0000] transition-colors shadow-lg">
                  <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </button>
            </>
          ) : videoUrl ? (
            <iframe
              src={videoUrl}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={content.title}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <p className="text-gray-500">Video not available</p>
            </div>
          )}
        </div>

        {/* Subtitle */}
        {content.subtitle && (
          <p
            className="text-sm md:text-base text-[#363030] font-medium leading-snug mb-4"
            style={{ fontFamily: 'var(--font-ibm)' }}
          >
            {content.subtitle}
          </p>
        )}

        {/* Article Content (all blocks except embed which is shown above) */}
       

        {/* Meta Info Row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-gray-200">
          <p
  className="text-sm text-[#363030]"
  style={{ fontFamily: 'var(--font-ibm)' }}
>
  <span className="font-semibold">Published on: </span>
  <SafeDate dateString={content.published_at || content.date} withTime />
</p>

          <ShareButtons url={content.url || ''} title={content.title} />
        </div>

        {/* Tags */}
        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-4 mb-2" style={{ fontFamily: 'var(--font-poppins)' }}>
            {allTags.slice(0, 3).map((tag) => (
              <span
                key={tag.id}
                className="px-4 py-2 rounded-lg bg-[#EEF5F6] text-[#4A4A4A] text-sm font-medium border border-[#D6E7EA]"
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Related Podcasts */}
      {relatedPodcasts.length > 0 && (
        <section className="px-4 md:px-8 lg:px-16 max-w-7xl mx-auto py-8">
          {/* Heading */}
          <div className="text-center mb-6">
            <h2
              className="text-xl md:text-2xl font-bold text-gray-900"
              style={{ fontFamily: 'var(--font-ibm)' }}
            >
              Related <span className="text-[#00A7B5]">Podcast</span>
            </h2>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedPodcasts.map((item) => (
              <Link
                key={item.id}
                href={item.url || '#'}
                className="group block"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video rounded-xl overflow-hidden mb-3 shadow-sm">
                  <Image
                    src={item.hero_image || '/placeholder.jpg'}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    unoptimized={!!item.hero_image && item.hero_image.startsWith('http')}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {/* Play overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-colors">
                    <div className="w-10 h-7 bg-[#FF0000] rounded-md flex items-center justify-center">
                      <svg className="w-4 h-4 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <p
                  className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug group-hover:text-[#00A7B5] transition-colors mb-1"
                  style={{ fontFamily: 'var(--font-ibm)' }}
                >
                  {item.title}
                </p>
               <p
  className="text-xs text-gray-500"
  style={{ fontFamily: 'var(--font-poppins)' }}
>
  <SafeDate dateString={item.published_at || item.date} />
</p>

              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
