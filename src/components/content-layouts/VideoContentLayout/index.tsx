"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { News } from '@/types/news.types';

interface VideoContentLayoutProps {
  content: News;
}

// Social share button component
const SocialShareButton = ({ 
  icon, 
  href, 
  bgColor, 
  label 
}: { 
  icon: React.ReactNode; 
  href: string; 
  bgColor: string;
  label: string;
}) => (
  <Link
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-7 h-7 rounded-full flex items-center justify-center transition-transform hover:scale-110"
    style={{ backgroundColor: bgColor }}
    aria-label={label}
  >
    {icon}
  </Link>
);

export default function VideoContentLayout({ content }: VideoContentLayoutProps) {
  const [showVideo, setShowVideo] = useState(false);

  // Get video embed URL from content_blocks with type 'embed'
  const videoEmbedBlock = content.content_blocks?.find(
    block => block.block_type === 'embed'
  );
  
  // Extract video URL from iframe HTML or use direct URL
  const getVideoUrl = () => {
    if (!videoEmbedBlock) return '';
    
    // Check if metadata.url exists (new format with iframe HTML)
    const iframeHtml = videoEmbedBlock.metadata?.url || videoEmbedBlock.content || '';
    
    console.log('🎥 Video embed data:', {
      hasMetadata: !!videoEmbedBlock.metadata,
      metadataUrl: videoEmbedBlock.metadata?.url?.substring(0, 100),
      content: videoEmbedBlock.content?.substring(0, 100)
    });
    
    // Extract src from iframe HTML using regex
    const srcMatch = iframeHtml.match(/src=["']([^"']+)["']/);
    if (srcMatch && srcMatch[1]) {
      console.log('✅ Extracted video URL from iframe:', srcMatch[1]);
      return srcMatch[1];
    }
    
    // If no iframe found, return as-is (might be direct URL)
    console.log('⚠️ No iframe src found, using raw value');
    return iframeHtml;
  };
  
  const videoUrl = getVideoUrl();
  
  console.log('🎥 Final video URL:', videoUrl);

  // Get category info (subsection or section)
  const category = content.subsections && content.subsections.length > 0
    ? content.subsections[0]
    : content.sections[0];

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  // Get tags
  const allTags = content.tags || [];

  return (
    <section className="py-8 md:py-12 md:pb-0 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      {/* Category Badge */}
      <div className="text-center mb-3">
        <Link
          href={`/${content.sections[0]?.slug || 'news'}`}
          className="inline-block w-fit px-2 py-0.5 text-base font-semibold text-[#03A8BF] border border-[#03A8BF]/50 hover:bg-[#03A8BF] hover:text-white transition-colors"
        >
          {category.name}
        </Link>
      </div>

      {/* Title */}
      <h1 
        className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold text-black leading-tight mb-4 md:mb-4"
        style={{ fontFamily: "var(--font-ibm)" }}
      >
        {content.title}
      </h1>

      {/* Description */}
      {content.description && (
        <p
          className="text-sm md:text-lg text-[#5D5D5D] leading-tight mb-6 md:mb-8"
          style={{ fontFamily: "var(--font-ibm)" }}
        >
          {content.description}
        </p>
      )}

      {/* Video Embed Section */}
      <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-6 md:mb-8 group">
        {!showVideo ? (
          <>
            {/* Thumbnail with Play Button */}
            <Image
              src={content.hero_image || '/placeholder.jpg'}
              alt={content.title}
              fill
              className="object-cover"
            />
            
            {/* Play Button Overlay */}
            <button
              onClick={() => setShowVideo(true)}
              className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors"
            >
              <div className="w-14 h-10 md:w-16 md:h-12 bg-[#FF0000] rounded-xl flex items-center justify-center hover:bg-[#CC0000] transition-colors">
                <svg 
                  className="w-6 h-6 md:w-7 md:h-7 text-white ml-1" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </button>
          </>
        ) : (
          /* Video Iframe */
          videoUrl ? (
            <iframe
              src={videoUrl}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={content.title}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <p className="text-gray-500">Video URL not available</p>
            </div>
          )
        )}
      </div>

      {/* Subtitle — below video */}
      {content.subtitle && (
        <p
          className="text-sm md:text-base text-[#363030] font-medium leading-snug mb-6 md:mb-8"
          style={{ fontFamily: "var(--font-ibm)" }}
        >
          {content.subtitle}
        </p>
      )}

      {/* Meta Info Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-gray-200">
        {/* Published Date */}
        <p 
          className="text-sm md:text-base text-[#363030]"
          style={{ fontFamily: "var(--font-ibm)" }}
        >
          <span className="font-semibold">Published on: </span>
          {formatDate(content.date)} | {formatTime(content.date)}
        </p>

        {/* Social Share Icons */}
        <div className="flex items-center gap-2">
          {/* Share Icon */}
          <button 
            className="mr-1 text-gray-500 hover:text-gray-700 transition-colors"
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: content.title,
                  url: window.location.href
                });
              }
            }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>

          {/* Facebook */}
          <SocialShareButton
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
            bgColor="#1877F2"
            label="Share on Facebook"
            icon={
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            }
          />

          {/* X (Twitter) */}
          <SocialShareButton
            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(content.title)}`}
            bgColor="#000000"
            label="Share on X"
            icon={
              <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            }
          />

          {/* LinkedIn */}
          <SocialShareButton
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
            bgColor="#0A66C2"
            label="Share on LinkedIn"
            icon={
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            }
          />

          {/* WhatsApp */}
          <SocialShareButton
            href={`https://wa.me/?text=${encodeURIComponent(content.title + ' ' + window.location.href)}`}
            bgColor="#25D366"
            label="Share on WhatsApp"
            icon={
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            }
          />
        </div>
      </div>

      {/* Tags */}
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4">
          {allTags.map((tag) => (
            <Link
              key={tag.id}
              href={`/tags/${tag.slug}`}
              className="px-4 py-1.5 text-xs md:text-sm text-[#4D4D4D] bg-[#EAF2F3] hover:bg-[#D5E8EA] transition-colors border border-[#E0E0E0] font-semibold"
              style={{ fontFamily: "var(--font-ibm)" }}
            >
              {tag.name}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}