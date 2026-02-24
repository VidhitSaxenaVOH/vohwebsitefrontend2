'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { News } from '@/types/news.types';

interface AuthorStoriesClientProps {
  authorName: string;
  initialStories: News[];
  total: number;
}

export default function AuthorStoriesClient({
  authorName,
  initialStories,
  total,
}: AuthorStoriesClientProps) {
  const [visibleCount, setVisibleCount] = useState(9);

  const visibleStories = initialStories.slice(0, visibleCount);
  const hasMore = visibleCount < initialStories.length;

  return (
    <section className="min-h-screen bg-[#EBF2F3]">
      <div className="bg-white rounded-b-[20px] md:rounded-b-[40px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">

          {/* Author Heading */}
          <div className="mb-8 md:mb-12">
            <p
              className="text-xs font-semibold uppercase tracking-widest text-[#00A7B5] mb-1"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              All stories by
            </p>
            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-black text-[#363030]"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              {authorName}
            </h1>
            <p
              className="mt-2 text-sm text-gray-500"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              {total} {total === 1 ? 'story' : 'stories'} published
            </p>
          </div>

          {/* Stories Grid */}
          {visibleStories.length === 0 ? (
            <p
              className="text-center text-gray-500 py-20"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              No stories found for this author.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {visibleStories.map((story) => {
                const categoryName =
                  story.subsections && story.subsections.length > 0
                    ? story.subsections[0].name
                    : story.sections[0]?.name || 'News';

                const storyUrl = story.slug ? `/${story.slug}` : '#';

                const formattedDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
};


                return (
                  <Link
                    key={story.id}
                    href={story.url || storyUrl}
                    className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    {/* Thumbnail */}
                    <div className="relative w-full aspect-video overflow-hidden">
                      {story.hero_image ? (
                        <Image
                          src={story.hero_image}
                          alt={story.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          unoptimized={story.hero_image.startsWith('http')}
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                          <span className="text-gray-400 text-sm">No image</span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex flex-col gap-2 p-4">
                      {/* Category Badge */}
                      <span
                        className="inline-block w-fit px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded"
                        style={{ fontFamily: 'var(--font-ibm)' }}
                      >
                        {categoryName}
                      </span>

                      {/* Title */}
                      <h3
                        className="text-sm md:text-base font-bold text-[#363030] leading-snug line-clamp-3 group-hover:text-[#00A7B5] transition-colors"
                        style={{ fontFamily: 'var(--font-ibm)' }}
                      >
                        {story.title}
                      </h3>

                      {/* Date */}
                      <p
                        className="text-xs text-gray-500 mt-auto"
                        style={{ fontFamily: 'var(--font-poppins)' }}
                      >
                        {formattedDate(story.created_at)}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Load More */}
          {hasMore && (
            <div className="flex justify-center mt-10 md:mt-14">
              <button
                onClick={() => setVisibleCount((prev) => prev + 9)}
                className="px-8 py-2 bg-[#363030] text-white text-sm font-medium rounded-full hover:bg-[#1e2d3a] transition-all duration-300 hover:scale-105 active:scale-95"
                style={{ fontFamily: 'var(--font-poppins)' }}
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
