import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface RelatedPodcastItem {
    id: number
    thumbnail: string
    category: string
    date: string
    description: string
    watchLink: string
}

const relatedPodcastsData: RelatedPodcastItem[] = [
    {
        id: 1,
        thumbnail: '/aaaaaa.png',
        category: 'Daily Broadcast',
        date: '27 Oct 2025',
        description: 'Episode 5 Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        watchLink: '/podcasts/episode-5'
    },
    {
        id: 2,
        thumbnail: '/aaaaaa.png',
        category: 'Daily Broadcast',
        date: '27 Oct 2025',
        description: 'Episode 5 Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        watchLink: '/podcasts/episode-5'
    },
    {
        id: 3,
        thumbnail: '/aaaaaa.png',
        category: 'Daily Broadcast',
        date: '27 Oct 2025',
        description: 'Episode 5 Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        watchLink: '/podcasts/episode-5'
    },
    {
        id: 4,
        thumbnail: '/aaaaaa.png',
        category: 'Daily Broadcast',
        date: '27 Oct 2025',
        description: 'Episode 5 Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        watchLink: '/podcasts/episode-5'
    }
]

const DailyBroadcasts = () => {
    return (
        <section className="py-10 md:py-16 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
            {/* Header - Centered with underline */}
           {/* Header - Button style with teal background */}
            <div className="flex justify-center mb-8 md:mb-12">
                <h2 className="px-6 py-2 text-base md:text-xl lg:text-2xl font-bold text-white bg-[#02AABB]/50 rounded-md" style={{ fontFamily: "var(--font-poppins)" }}
>
                    Daily Broadcasts
                </h2>
            </div>

            {/* Grid Layout - 4 columns on large, 2 on medium, 1 on mobile */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6" >
                {relatedPodcastsData.map((item) => (
                    <div key={item.id} className="flex flex-col gap-3">
                        {/* Thumbnail with hover overlay */}
                        <Link 
                            href={item.watchLink}
                            className="relative w-full aspect-16/10 rounded-xl overflow-hidden group"
                        >
                            <Image
                                src={item.thumbnail}
                                alt={item.description}
                                fill
                                className="object-cover transition-transform duration-300"
                            />
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-[#333333]/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-white text-lg md:text-xl font-semibold" style={{ fontFamily: "var(--font-poppins)" }}
>
                                    Watch Now
                                </span>
                            </div>
                        </Link>

                        {/* Content */}
                        <div className="flex flex-col gap-1">
                            {/* Category Tag and Date Row */}
                            <div className="flex items-center justify-between">
                                <span className="inline-block px-1.5 py-0.5  sm:px-2.5 sm:py-1 text-[10px] md:text-xs font-semibold text-[#02AABB] border border-[#02AABB]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    {item.category}
                                </span>
                                <span className="text-xs md:text-sm text-[#5D5D5D]" style={{ fontFamily: "var(--font-ibm)" }}
>
                                    {item.date}
                                </span>
                            </div>

                            {/* Description */}
                            <p className="text-sm md:text-base text-[#363030] font-bold leading-snug" style={{ fontFamily: "var(--font-ibm)" }}
>
                                {item.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Load More Button */}
            <div className="flex justify-center mt-10 md:mt-14" style={{ fontFamily: "var(--font-poppins)" }}
>
                <button className="px-4 py-1.5 sm:px-6 sm:py-2 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors">
                    Load More
                </button>
            </div>
        </section>
    )
}

export default DailyBroadcasts