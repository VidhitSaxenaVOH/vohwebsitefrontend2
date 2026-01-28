// import Heading from '@/app/components/heading'
// import React from 'react'

// const ExpertSpeakers = () => {
//   return (
//     <>
//     <Heading title='EXPERT SPEAKERS'
//     linkText="EXPLORE ALL"
//           linkHref="/events"/>
//     </>
//   )
// }

// export default ExpertSpeakers



// 'use client'

// import Heading from '@/app/components/heading'
// import React, { useState, useRef } from 'react'
// import Image from 'next/image'
// import Link from 'next/link'

// interface ExpertSpeakItem {
//     id: number
//     thumbnail: string
//     date: string
//     title: string
//     slug: string
// }

// const expertSpeaksData: ExpertSpeakItem[] = [
//     {
//         id: 1,
//         thumbnail: '/EFT.png',
//         date: '06. Nov 2025',
//         title: 'The Intelligent Smile: Reimagining Oral Care with Digital, Cosmetic & AI Innovation | Dr. Deepak Rai',
//         slug: 'intelligent-smile-oral-care'
//     },
//     {
//         id: 2,
//         thumbnail: '/EFT.png',
//         date: '06. Nov 2025',
//         title: 'Educating for Tomorrow: Building the Future Dental Workforce | Dr. Rekha Gupta | MAIDS',
//         slug: 'educating-tomorrow-rekha-gupta'
//     },
//     {
//         id: 3,
//         thumbnail: '/EFT.png',
//         date: '06. Nov 2025',
//         title: 'Educating for Tomorrow: Building the Future Dental Workforce | Prof. Keya Sircar | JMI',
//         slug: 'educating-tomorrow-keya-sircar'
//     },
//     {
//         id: 4,
//         thumbnail: '/EFT.png',
//         date: '06. Nov 2025',
//         title: 'Educating for Tomorrow: Building the Future Dental Workforce | Dr. Reena Kumar | IDA',
//         slug: 'educating-tomorrow-reena-kumar'
//     },
//     {
//         id: 5,
//         thumbnail: '/EFT.png',
//         date: '06. Nov 2025',
//         title: 'Innovations in Dental Technology: A New Era of Patient Care',
//         slug: 'dental-innovation'
//     },
//     {
//         id: 6,
//         thumbnail: '/EFT.png',
//         date: '06. Nov 2025',
//         title: 'Oral Health Awareness: Prevention and Early Detection Strategies',
//         slug: 'oral-health-awareness'
//     }
// ]

// const ExpertSpeaks = () => {
//     const [currentIndex, setCurrentIndex] = useState(0)
//     const containerRef = useRef<HTMLDivElement>(null)

//     // Number of visible items based on screen size
//     const getVisibleCount = () => {
//         if (typeof window !== 'undefined') {
//             if (window.innerWidth >= 1024) return 4
//             if (window.innerWidth >= 768) return 3
//             if (window.innerWidth >= 640) return 2
//             return 1
//         }
//         return 4
//     }

//     const handlePrev = () => {
//         setCurrentIndex((prev) => Math.max(0, prev - 1))
//     }

//     const handleNext = () => {
//         const maxIndex = Math.max(0, expertSpeaksData.length - getVisibleCount())
//         setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))
//     }

//     const canGoPrev = currentIndex > 0
//     const canGoNext = currentIndex < expertSpeaksData.length - getVisibleCount()

//     return (
//         <section className="py-8 md:py-12">
//             {/* Header */}
//             <Heading
//                 title='EXPERT SPEAKS'
//                 linkText="EXPLORE ALL"
//                 linkHref="/expert-speaks"
//             />

//             <div className="max-w-6xl mx-auto">
//                 {/* Carousel Container */}
//                 <div className="relative mt-6 md:mt-10">
//                     {/* Navigation Arrow - Left */}
//                     <button
//                         onClick={handlePrev}
//                         disabled={!canGoPrev}
//                         className={`absolute -left-2 md:-left-4 lg:-left-6 top-[100px] sm:top-[110px] md:top-[120px] z-20 w-9 h-9 md:w-8 md:h-8 rounded-full shadow-md flex items-center justify-center transition-all duration-200 ${
//                             canGoPrev 
//                                 ? 'bg-[#4A4A4A] hover:bg-[#363030] cursor-pointer' 
//                                 : 'bg-[#4A4A4A] opacity-50 cursor-not-allowed'
//                         }`}
//                         aria-label="Previous speakers"
//                     >
//                         <svg
//                             className="w-4 h-4 md:w-5 md:h-5 text-white"
//                             fill="none"
//                             stroke="currentColor"
//                             viewBox="0 0 24 24"
//                         >
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//                         </svg>
//                     </button>

//                     {/* Navigation Arrow - Right */}
//                     <button
//                         onClick={handleNext}
//                         disabled={!canGoNext}
//                         className={`absolute -right-2 md:-right-4 lg:-right-6 top-[100px] sm:top-[110px] md:top-[120px] z-20 w-9 h-9 md:w-8 md:h-8 rounded-full shadow-md flex items-center justify-center transition-all duration-200 ${
//                             canGoNext 
//                                 ? 'bg-[#4A4A4A] hover:bg-[#363030] cursor-pointer' 
//                                 : 'bg-[#4A4A4A] opacity-50 cursor-not-allowed'
//                         }`}
//                         aria-label="Next speakers"
//                     >
//                         <svg
//                             className="w-4 h-4 md:w-5 md:h-5 text-white"
//                             fill="none"
//                             stroke="currentColor"
//                             viewBox="0 0 24 24"
//                         >
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                         </svg>
//                     </button>

//                     {/* Cards Container */}
//                     <div className="overflow-hidden mx-4 md:mx-6">
//                         <div
//                             ref={containerRef}
//                             className="flex gap-4 md:gap-5 lg:gap-6 transition-transform duration-400 ease-out"
//                             style={{
//                                 transform: `translateX(-${currentIndex * (100 / 4)}%)`,
//                                 transition: 'transform 400ms cubic-bezier(0.4, 0, 0.2, 1)',
//                             }}
//                         >
//                             {expertSpeaksData.map((item) => (
//                                 <div
//                                     key={item.id}
//                                     className="shrink-0 w-full sm:w-[calc(50%-10px)] md:w-[calc(33.333%-14px)] lg:w-[calc(25%-18px)]"
//                                 >
//                                     {/* Thumbnail */}
//                                     <Link
//                                         href={`/expert-speaks/${item.slug}`}
//                                         className="relative block w-full aspect-4/3 rounded-xl md:rounded-2xl overflow-hidden shadow-md group"
//                                     >
//                                         <Image
//                                             src={item.thumbnail}
//                                             alt={item.title}
//                                             fill
//                                             className="object-cover transition-transform duration-300 group-hover:scale-105"
//                                         />
//                                     </Link>

//                                     {/* Content */}
//                                     <div className="flex flex-col gap-1.5 mt-3 md:mt-4">
//                                         {/* Date */}
//                                         <p
//                                             className="text-xs md:text-sm text-[#5D5D5D]"
//                                             style={{ fontFamily: "var(--font-poppins)" }}
//                                         >
//                                             <span className="font-semibold">Date</span>  {item.date}
//                                         </p>

//                                         {/* Title */}
//                                         <h3
//                                             className="text-sm md:text-base font-bold text-[#363030] leading-snug line-clamp-3"
//                                             style={{ fontFamily: "var(--font-ibm)" }}
//                                         >
//                                             {item.title}
//                                         </h3>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>

//                 {/* Read More Button */}
//                 <div className="flex justify-center mt-8 md:mt-12">
//                     <Link
//                         href="/expert-speaks"
//                         className="px-8 py-1.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
//                         style={{ fontFamily: "var(--font-poppins)" }}
//                     >
//                         Read More
//                     </Link>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default ExpertSpeaks



'use client'

import Heading from '@/app/components/heading'
import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface ExpertSpeakItem {
    id: number
    thumbnail: string
    date: string
    title: string
    slug: string
}

const expertSpeaksData: ExpertSpeakItem[] = [
    {
        id: 1,
        thumbnail: '/EFT.png',
        date: '06. Nov 2025',
        title: 'The Intelligent Smile: Reimagining Oral Care with Digital, Cosmetic & AI Innovation | Dr. Deepak Rai',
        slug: 'intelligent-smile-oral-care'
    },
    {
        id: 2,
        thumbnail: '/EFT.png',
        date: '06. Nov 2025',
        title: 'Educating for Tomorrow: Building the Future Dental Workforce | Dr. Rekha Gupta | MAIDS',
        slug: 'educating-tomorrow-rekha-gupta'
    },
    {
        id: 3,
        thumbnail: '/EFT.png',
        date: '06. Nov 2025',
        title: 'Educating for Tomorrow: Building the Future Dental Workforce | Prof. Keya Sircar | JMI',
        slug: 'educating-tomorrow-keya-sircar'
    },
    {
        id: 4,
        thumbnail: '/EFT.png',
        date: '06. Nov 2025',
        title: 'Educating for Tomorrow: Building the Future Dental Workforce | Dr. Reena Kumar | IDA',
        slug: 'educating-tomorrow-reena-kumar'
    },
    {
        id: 5,
        thumbnail: '/EFT.png',
        date: '06. Nov 2025',
        title: 'Innovations in Dental Technology: A New Era of Patient Care',
        slug: 'dental-innovation'
    },
    {
        id: 6,
        thumbnail: '/EFT.png',
        date: '06. Nov 2025',
        title: 'Oral Health Awareness: Prevention and Early Detection Strategies',
        slug: 'oral-health-awareness'
    }
]

const ExpertSpeaks = () => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [visibleCount, setVisibleCount] = useState(4)
    const containerRef = useRef<HTMLDivElement>(null)
    const [touchStart, setTouchStart] = useState<number | null>(null)
    const [touchEnd, setTouchEnd] = useState<number | null>(null)

    // Minimum swipe distance
    const minSwipeDistance = 50

    // Update visible count on resize
    useEffect(() => {
        const updateVisibleCount = () => {
            if (window.innerWidth >= 1024) {
                setVisibleCount(4)
            } else if (window.innerWidth >= 768) {
                setVisibleCount(3)
            } else if (window.innerWidth >= 640) {
                setVisibleCount(2)
            } else {
                setVisibleCount(1)
            }
        }

        updateVisibleCount()
        window.addEventListener('resize', updateVisibleCount)
        return () => window.removeEventListener('resize', updateVisibleCount)
    }, [])

    // Reset currentIndex when visibleCount changes to prevent overflow
    useEffect(() => {
        const maxIndex = Math.max(0, expertSpeaksData.length - visibleCount)
        if (currentIndex > maxIndex) {
            setCurrentIndex(maxIndex)
        }
    }, [visibleCount, currentIndex])

    const maxIndex = Math.max(0, expertSpeaksData.length - visibleCount)

    const handlePrev = () => {
        setCurrentIndex((prev) => Math.max(0, prev - 1))
    }

    const handleNext = () => {
        setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))
    }

    const goToSlide = (index: number) => {
        setCurrentIndex(Math.min(index, maxIndex))
    }

    // Touch handlers for swipe
    const onTouchStart = (e: React.TouchEvent) => {
        setTouchEnd(null)
        setTouchStart(e.targetTouches[0].clientX)
    }

    const onTouchMove = (e: React.TouchEvent) => {
        setTouchEnd(e.targetTouches[0].clientX)
    }

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return
        const distance = touchStart - touchEnd
        const isLeftSwipe = distance > minSwipeDistance
        const isRightSwipe = distance < -minSwipeDistance

        if (isLeftSwipe && currentIndex < maxIndex) {
            handleNext()
        } else if (isRightSwipe && currentIndex > 0) {
            handlePrev()
        }
    }

    const canGoPrev = currentIndex > 0
    const canGoNext = currentIndex < maxIndex

    // Calculate transform percentage based on visible count
    const getTransformPercentage = () => {
        const itemWidth = 100 / visibleCount
        return currentIndex * itemWidth
    }

    return (
        <section className="py-8 md:py-12">
            {/* Header */}
            <Heading
                title='EXPERT SPEAKS'
                linkText="EXPLORE ALL"
                linkHref="/expert-speaks"
            />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-0">
                {/* Carousel Container */}
                <div className="relative mt-6 md:mt-10">
                    {/* Navigation Arrow - Left */}
                    <button
                        onClick={handlePrev}
                        disabled={!canGoPrev}
                        className={`absolute -left-1 sm:-left-2 md:-left-4 lg:-left-6 top-20 sm:top-[100px] md:top-[110px] lg:top-[110px] z-20 w-8 h-8 sm:w-9 sm:h-9 md:w-8 md:h-8 rounded-full shadow-md flex items-center justify-center transition-all duration-200 ${
                            canGoPrev 
                                ? 'bg-[#4A4A4A] hover:bg-[#363030] cursor-pointer' 
                                : 'bg-[#4A4A4A] opacity-50 cursor-not-allowed'
                        }`}
                        aria-label="Previous speakers"
                    >
                        <svg
                            className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white"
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
                        disabled={!canGoNext}
                        className={`absolute -right-1 sm:-right-2 md:-right-4 lg:-right-6 top-20 sm:top-[100px] md:top-[110px] lg:top-[100px] z-20 w-8 h-8 sm:w-9 sm:h-9 md:w-8 md:h-8 rounded-full shadow-md flex items-center justify-center transition-all duration-200 ${
                            canGoNext 
                                ? 'bg-[#4A4A4A] hover:bg-[#363030] cursor-pointer' 
                                : 'bg-[#4A4A4A] opacity-50 cursor-not-allowed'
                        }`}
                        aria-label="Next speakers"
                    >
                        <svg
                            className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    {/* Cards Container */}
                    <div 
                        className="overflow-hidden mx-6 sm:mx-8 md:mx-6"
                        onTouchStart={onTouchStart}
                        onTouchMove={onTouchMove}
                        onTouchEnd={onTouchEnd}
                    >
                        <div
                            ref={containerRef}
                            className="flex gap-3 sm:gap-4 md:gap-5 lg:gap-6"
                            style={{
                                transform: `translateX(-${getTransformPercentage()}%)`,
                                transition: 'transform 400ms cubic-bezier(0.4, 0, 0.2, 1)',
                            }}
                        >
                            {expertSpeaksData.map((item) => (
                                <div
                                    key={item.id}
                                    className="shrink-0"
                                    style={{
                                        width: `calc(${100 / visibleCount}% - ${((visibleCount - 1) * (visibleCount <= 2 ? 12 : 16)) / visibleCount}px)`,
                                    }}
                                >
                                    {/* Thumbnail */}
                                    <Link
                                        href={`/expert-speaks/${item.slug}`}
                                        className="relative block w-full aspect-video rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-md group"
                                    >
                                        <Image
                                            src={item.thumbnail}
                                            alt={item.title}
                                            fill
                                            className="transition-transform duration-300 group-hover:scale-105"
                                        />
                                    </Link>

                                    {/* Content */}
                                    <div className="flex flex-col gap-1 sm:gap-1.5 mt-2 sm:mt-3 md:mt-4">
                                        {/* Date */}
                                        <p
                                            className="text-[10px] sm:text-xs md:text-sm text-[#5D5D5D]"
                                            style={{ fontFamily: "var(--font-poppins)" }}
                                        >
                                            <span className="font-semibold">Date</span>  {item.date}
                                        </p>

                                        {/* Title */}
                                        <h3
                                            className="text-xs sm:text-sm md:text-base font-bold text-[#363030] leading-snug line-clamp-2 sm:line-clamp-3"
                                            style={{ fontFamily: "var(--font-ibm)" }}
                                        >
                                            {item.title}
                                        </h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Dot Indicators - Mobile & Tablet Only */}
                    <div className="flex lg:hidden items-center justify-center gap-1.5 sm:gap-2 mt-4 sm:mt-6">
                        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                                    currentIndex === index
                                        ? 'w-6 sm:w-8 bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8]'
                                        : 'w-1.5 sm:w-2 bg-gray-300 hover:bg-gray-400'
                                }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Read More Button */}
                <div className="flex justify-center mt-6 sm:mt-8 md:mt-12">
                    <Link
                        href="/expert-speaks"
                        className="px-6 sm:px-8 py-1.5 bg-[#363030] text-white text-xs sm:text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        Read More
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default ExpertSpeaks