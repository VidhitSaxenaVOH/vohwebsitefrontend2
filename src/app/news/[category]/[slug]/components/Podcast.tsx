// import Heading from '@/app/components/heading'
// import React from 'react'

// const Podcast = () => {
//   return (
//     <Heading title="POADCAST" linkText="EXPLORE ALL" linkHref="/Podcast" />
//   )
// }

// export default Podcast


'use client'

import Heading from '@/app/components/heading'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface PodcastItem {
    id: number
    thumbnail: string
    category: string
    categoryColor: string
    date: string
    title: string
    link: string
}

const podcastData: PodcastItem[] = [
    {
        id: 1,
        thumbnail: '/images/podcasts/science-of-heart.jpg',
        category: 'The Big Idea',
        categoryColor: '#03A8BF',
        date: '06, Nov 2025',
        title: 'BEAT 2025 | Episode 6: The Science of the Heart — Insights from a Visionary with Dr. Upendra Kaul',
        link: '/podcast/episode-6-science-of-heart'
    },
    {
        id: 2,
        thumbnail: '/images/podcasts/bold-voices.jpg',
        category: 'BOLD VOICES',
        categoryColor: '#03A8BF',
        date: '06, Nov 2025',
        title: 'Episode 6 Featuring: Mr. Sanjeev Vashishta, Former MD & CEO, Pathkind Diagnostics',
        link: '/podcast/bold-voices-episode-6'
    },
    {
        id: 3,
        thumbnail: '/images/podcasts/ivf-revolution.jpg',
        category: 'The Big Idea',
        categoryColor: '#03A8BF',
        date: '06, Nov 2025',
        title: 'Redefining Fertility. Restoring Hope with Dr. M. Gouri Devi',
        link: '/podcast/ivf-revolution'
    },
    {
        id: 4,
        thumbnail: '/images/podcasts/healthcare-leadership.jpg',
        category: 'The Big Idea',
        categoryColor: '#03A8BF',
        date: '06, Nov 2025',
        title: 'Healthcare Leadership Redefined: Innovation in Modern Medicine',
        link: '/podcast/healthcare-leadership'
    },
    {
        id: 5,
        thumbnail: '/images/podcasts/mental-health.jpg',
        category: 'BOLD VOICES',
        categoryColor: '#03A8BF',
        date: '06, Nov 2025',
        title: 'Mental Health Awareness: Breaking the Stigma in Healthcare',
        link: '/podcast/mental-health'
    }
]

const Podcast = () => {
    const [currentIndex, setCurrentIndex] = useState(1)
    const [isAnimating, setIsAnimating] = useState(false)

    const handlePrev = () => {
        if (isAnimating) return
        setIsAnimating(true)
        setCurrentIndex((prev) => (prev === 0 ? podcastData.length - 1 : prev - 1))
    }

    const handleNext = () => {
        if (isAnimating) return
        setIsAnimating(true)
        setCurrentIndex((prev) => (prev === podcastData.length - 1 ? 0 : prev + 1))
    }

    useEffect(() => {
        if (isAnimating) {
            const timer = setTimeout(() => {
                setIsAnimating(false)
            }, 500)
            return () => clearTimeout(timer)
        }
    }, [isAnimating])

    // Get visible items (5 items for smoother transitions)
    const getVisibleItems = () => {
        const items = []
        for (let i = -2; i <= 2; i++) {
            let index = currentIndex + i
            if (index < 0) index = podcastData.length + index
            if (index >= podcastData.length) index = index % podcastData.length
            items.push({ ...podcastData[index], position: i })
        }
        return items
    }

    const visibleItems = getVisibleItems()

    const getCardStyles = (position: number) => {
        // Define styles for each position
        switch (position) {
            case -2:
                return {
                    transform: 'translateX(-220%) scale(0.75)',
                    opacity: 0,
                    zIndex: 1,
                }
            case -1:
                return {
                    transform: 'translateX(-105%) scale(0.9)',
                    opacity: 1,
                    zIndex: 2,
                }
            case 0:
                return {
                    transform: 'translateX(0%) scale(1)',
                    opacity: 1,
                    zIndex: 3,
                }
            case 1:
                return {
                    transform: 'translateX(105%) scale(0.9)',
                    opacity: 1,
                    zIndex: 2,
                }
            case 2:
                return {
                    transform: 'translateX(220%) scale(0.75)',
                    opacity: 0,
                    zIndex: 1,
                }
            default:
                return {
                    transform: 'translateX(0%) scale(0.7)',
                    opacity: 0,
                    zIndex: 0,
                }
        }
    }

    return (
        <section className='bg-[#EBF2F3]'>
            <div className='py-10 rounded-b-[20px] sm:rounded-b-[40px] bg-white'>
                {/* Header */}
                <Heading title="PODCAST" linkText="EXPLORE ALL" linkHref="/podcast" />

                <div className="max-w-7xl mx-auto">
                    {/* Carousel Container */}
                    <div className="relative mt-2 md:mt-6">
                        {/* Navigation Arrow - Left */}
                        <button
                            onClick={handlePrev}
                            disabled={isAnimating}
                            className="absolute left-2 md:left-4 lg:left-8 top-[120px] md:top-[140px] z-20 w-6 h-6 md:w-8 md:h-8 bg-gray-700 hover:bg-gray-800 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Previous podcast"
                        >
                            <svg
                                className="w-4 h-4 md:w-5 md:h-5 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        {/* Navigation Arrow - Right */}
                        <button
                            onClick={handleNext}
                            disabled={isAnimating}
                            className="absolute right-2 md:right-4 lg:right-8 top-[120px] md:top-[140px] z-20 w-6 h-6 md:w-8 md:h-8 bg-gray-700 hover:bg-gray-800 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Next podcast"
                        >
                            <svg
                                className="w-4 h-4 md:w-5 md:h-5 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        {/* Cards Container */}
                        <div className="relative h-80 sm:h-[350px] md:h-[380px] overflow-hidden">
                            <div className="absolute inset-0 flex items-start justify-center">
                                {visibleItems.map((item) => {
                                    const styles = getCardStyles(item.position)
                                    const isCenter = item.position === 0

                                    return (
                                        <div
                                            key={`${item.id}-${item.position}`}
                                            className="absolute w-[260px] sm:w-[300px] md:w-[340px] lg:w-[380px]"
                                            style={{
                                                transform: styles.transform,
                                                opacity: styles.opacity,
                                                zIndex: styles.zIndex,
                                                transition: 'all 500ms cubic-bezier(0.4, 0, 0.2, 1)',
                                            }}
                                        >
                                            {/* Thumbnail */}
                                            <Link
                                                href={item.link}
                                                className="relative block w-full aspect-16/10 rounded-xl overflow-hidden group shadow-lg"
                                            >
                                                <Image
                                                    src={item.thumbnail}
                                                    alt={item.title}
                                                    fill
                                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                                />
                                            </Link>

                                            {/* Content */}
                                            <div 
                                                className="flex flex-col gap-2 mt-3 px-1"
                                                style={{
                                                    opacity: isCenter ? 1 : 0.7,
                                                    transition: 'opacity 500ms cubic-bezier(0.4, 0, 0.2, 1)',
                                                }}
                                            >
                                                {/* Category Tag and Date Row */}
                                                <div className="flex items-center justify-between gap-2">
                                                    <span
                                                        className="inline-block px-2.5 py-1 text-[10px] md:text-xs font-semibold border"
                                                        style={{
                                                            color: item.categoryColor,
                                                            borderColor: item.categoryColor,
                                                            fontFamily: "var(--font-poppins)",
                                                        }}
                                                    >
                                                        {item.category}
                                                    </span>
                                                    <span
                                                        className="text-xs md:text-sm text-[#404040] whitespace-nowrap"
                                                        style={{ fontFamily: "var(--font-poppins)" }}
                                                    >
                                                        <span className='font-semibold'>Date: </span> {item.date}
                                                    </span>
                                                </div>

                                                {/* Title */}
                                                <h3
                                                    className="text-base md:text-lg font-bold text-[#000000] leading-tight line-clamp-3"
                                                    style={{ fontFamily: "var(--font-ibm)" }}
                                                >
                                                    {item.title}
                                                </h3>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>

                    {/* See More Button */}
                    <div className="flex justify-center mt-1 md:mt-2">
                        <Link
                            href="/podcast"
                            className="px-8 py-2.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
                        >
                            See More
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Podcast