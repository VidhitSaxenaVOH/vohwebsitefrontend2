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

export default function Stories({ stories }: StoriesProps) {
  if (!stories.length) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 text-lg">No web stories available yet.</p>
      </div>
    )
  }

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {stories.map((story) => (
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
    </section>
  )
}
