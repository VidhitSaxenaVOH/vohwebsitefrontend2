'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface WebStory {
  id: number
  title: string
  image: string
  ctaUrl: string
  ctaText: string
}

interface StoriesProps {
  stories: WebStory[]
}

const INITIAL_COUNT = 8
const LOAD_MORE_COUNT = 4

export default function Stories({ stories }: StoriesProps) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT)

  if (!stories.length) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 text-lg">No web stories available yet.</p>
      </div>
    )
  }

  const visible = stories.slice(0, visibleCount)
  const hasMore = visibleCount < stories.length

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {visible.map((story) => (
          <div
            key={story.id}
            className="relative rounded-2xl overflow-hidden shadow-md group"
            style={{ aspectRatio: '9 / 16' }}
          >
            {/* Image */}
            <Image
              src={story.image}
              alt={story.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              unoptimized={story.image.startsWith('http')}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 flex flex-col gap-2">
              <h3
                className="text-white text-xs sm:text-sm font-semibold line-clamp-3 leading-snug"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                {story.title}
              </h3>

              {story.ctaUrl && story.ctaUrl !== '#' ? (
                <Link
                  href={story.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-black text-[10px] sm:text-xs font-semibold py-1.5 rounded-md text-center hover:bg-[#00A7B5] hover:text-white transition-colors"
                >
                  {story.ctaText}
                </Link>
              ) : (
                <span className="bg-white/40 text-white text-[10px] sm:text-xs font-semibold py-1.5 rounded-md text-center">
                  {story.ctaText}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Read More CTA */}
      {hasMore && (
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_COUNT)}
            className="px-8 py-3 bg-[#00A7B5] text-white font-semibold text-sm rounded-full hover:bg-[#008a96] transition-colors shadow-md hover:shadow-lg"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Load More Stories
          </button>
        </div>
      )}
    </section>
  )
}
