// import Heading from '@/app/components/heading'
// import React from 'react'

// const DailyBroadcast = () => {
//   return (
//     <>
//     <Heading title='DAILY BROADCAST'
//     linkText="EXPLORE ALL"
//           linkHref="/events"/>
//     </>
//   )
// }

// export default DailyBroadcast


// 'use client'

// import Heading from '@/app/components/heading'
// import React, { useState, useEffect } from 'react'
// import Image from 'next/image'
// import Link from 'next/link'

// interface BroadcastItem {
//     id: number
//     thumbnail: string
//     date: string
//     title: string
//     slug: string
// }

// const broadcastData: BroadcastItem[] = [
//     {
//         id: 1,
//         thumbnail: '/VSM.png',
//         date: '06. Nov 2025',
//         title: 'The Evolving Role of Diagnostic Testing in Lung Cancer',
//         slug: 'lung-cancer-diagnostic-testing'
//     },
//     {
//         id: 2,
//         thumbnail: '/VSM.png',
//         date: '06. Nov 2025',
//         title: "Virtual Session on Men's Health Awareness Month",
//         slug: 'mens-health-awareness'
//     },
//     {
//         id: 3,
//         thumbnail: '/VSM.png',
//         date: '06. Nov 2025',
//         title: 'Virtual Session on Epilepsy Journey',
//         slug: 'epilepsy-journey'
//     },
//     {
//         id: 4,
//         thumbnail: '/VSM.png',
//         date: '06. Nov 2025',
//         title: 'Innovations in Cardiac Care Treatment',
//         slug: 'cardiac-care-innovations'
//     },
//     {
//         id: 5,
//         thumbnail: '/VSM.png',
//         date: '06. Nov 2025',
//         title: 'Mental Health in Modern Healthcare',
//         slug: 'mental-health-modern'
//     }
// ]

// const DailyBroadcast = () => {
//     const [currentIndex, setCurrentIndex] = useState(1)
//     const [isAnimating, setIsAnimating] = useState(false)

//     const handlePrev = () => {
//         if (isAnimating) return
//         setIsAnimating(true)
//         setCurrentIndex((prev) => (prev === 0 ? broadcastData.length - 1 : prev - 1))
//     }

//     const handleNext = () => {
//         if (isAnimating) return
//         setIsAnimating(true)
//         setCurrentIndex((prev) => (prev === broadcastData.length - 1 ? 0 : prev + 1))
//     }

//     useEffect(() => {
//         if (isAnimating) {
//             const timer = setTimeout(() => {
//                 setIsAnimating(false)
//             }, 400)
//             return () => clearTimeout(timer)
//         }
//     }, [isAnimating])

//     // Get visible items (5 items for smooth transitions)
//     const getVisibleItems = () => {
//         const items = []
//         for (let i = -2; i <= 2; i++) {
//             let index = currentIndex + i
//             if (index < 0) index = broadcastData.length + index
//             if (index >= broadcastData.length) index = index % broadcastData.length
//             items.push({ ...broadcastData[index], position: i })
//         }
//         return items
//     }

//     const visibleItems = getVisibleItems()

//     const getCardStyles = (position: number) => {
//         switch (position) {
//             case -2:
//                 return {
//                     transform: 'translateX(-180%) scale(0.7)',
//                     opacity: 0,
//                     zIndex: 1,
//                 }
//             case -1:
//                 return {
//                     transform: 'translateX(-95%) scale(0.8)',
//                     opacity: 0.85,
//                     zIndex: 2,
//                 }
//             case 0:
//                 return {
//                     transform: 'translateX(0%) scale(1)',
//                     opacity: 1,
//                     zIndex: 3,
//                 }
//             case 1:
//                 return {
//                     transform: 'translateX(95%) scale(0.8)',
//                     opacity: 0.85,
//                     zIndex: 2,
//                 }
//             case 2:
//                 return {
//                     transform: 'translateX(180%) scale(0.7)',
//                     opacity: 0,
//                     zIndex: 1,
//                 }
//             default:
//                 return {
//                     transform: 'translateX(0%) scale(0.75)',
//                     opacity: 0,
//                     zIndex: 0,
//                 }
//         }
//     }

//     return (
//         <section className="py-0 md:py-0">
//             {/* Header */}
//             <Heading 
//                 title='DAILY BROADCAST'
//                 linkText="EXPLORE ALL"
//                 linkHref="/events"
//             />

//             <div className="max-w-6xl mx-auto">
//                 {/* Carousel Container */}
//                 <div className="relative mt-0 md:mt-0">
//                     {/* Navigation Arrow - Left */}
//                     <button
//                         onClick={handlePrev}
//                         disabled={isAnimating}
//                         className="absolute left-50 md:-left-2 lg:left-0 top-[140px] sm:top-40 md:top-36 z-20 w-10 h-10 md:w-8 md:h-8 bg-[#E8E8E8] hover:bg-[#D0D0D0] rounded-full shadow-md flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
//                         aria-label="Previous broadcast"
//                     >
//                         <svg
//                             className="w-5 h-5 md:w-6 md:h-6 text-[#4A4A4A]"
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
//                         disabled={isAnimating}
//                         className="absolute right-0 md:-right-2 lg:right-0 top-[140px] sm:top-40 md:top-36 z-20 w-10 h-10 md:w-8 md:h-8 bg-[#E8E8E8] hover:bg-[#D0D0D0] rounded-full shadow-md flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
//                         aria-label="Next broadcast"
//                     >
//                         <svg
//                             className="w-5 h-5 md:w-5 md:h-5 text-[#4A4A4A]"
//                             fill="none"
//                             stroke="currentColor"
//                             viewBox="0 0 24 24"
//                         >
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                         </svg>
//                     </button>

//                     {/* Cards Container */}
//                     <div className="relative h-80 sm:h-[380px] md:h-[450px] overflow-hidden mx-0 md:mx-0">
//                         <div className="absolute inset-0 flex items-start justify-center pt-4">
//                             {visibleItems.map((item) => {
//                                 const styles = getCardStyles(item.position)
//                                 const isCenter = item.position === 0
//                                 const isHidden = Math.abs(item.position) > 1

//                                 return (
//                                     <div
//                                         key={`${item.id}-${item.position}`}
//                                         className={`absolute flex flex-col w-[260px] sm:w-[320px] md:w-[400px] lg:w-[400px] ${isHidden ? 'hidden md:flex' : ''}`}
//                                         style={{
//                                             transform: styles.transform,
//                                             opacity: styles.opacity,
//                                             zIndex: styles.zIndex,
//                                             transition: 'all 400ms cubic-bezier(0.4, 0, 0.2, 1)',
//                                         }}
//                                     >
//                                         {/* Thumbnail */}
//                                         <Link
//                                             href={`/broadcast/${item.slug}`}
//                                             className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-lg group"
//                                         >
//                                             <Image
//                                                 src={item.thumbnail}
//                                                 alt={item.title}
//                                                 fill
//                                                 className="object-cover transition-transform duration-300 group-hover:scale-105"
//                                             />
//                                         </Link>

//                                         {/* Content - Only visible for center and adjacent cards */}
//                                         <div 
//                                             className="flex flex-col gap-1 mt-3 md:mt-4 px-1"
//                                             style={{
//                                                 opacity: Math.abs(item.position) <= 1 ? 1 : 0,
//                                                 transition: 'opacity 400ms cubic-bezier(0.4, 0, 0.2, 1)',
//                                             }}
//                                         >
//                                             {/* Date */}
//                                             <p 
//                                                 className="text-xs md:text-sm text-[#5D5D5D]"
//                                                 style={{ fontFamily: "var(--font-poppins)" }}
//                                             >
//                                                 <span className="font-semibold">Date</span>  {item.date}
//                                             </p>

//                                             {/* Title */}
//                                             <h3 
//                                                 className={`text-base md:text-lg lg:text-xl font-bold text-[#363030] leading-snug line-clamp-2 ${isCenter ? '' : 'md:text-sm lg:text-base'}`}
//                                                 style={{ fontFamily: "var(--font-ibm)" }}
//                                             >
//                                                 {item.title}
//                                             </h3>
//                                         </div>
//                                     </div>
//                                 )
//                             })}
//                         </div>
//                     </div>
//                 </div>

//                 {/* Read More Button */}
//                 <div className="flex justify-center mt-0 md:-mt-10">
//                     <Link
//                         href="/broadcast"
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

// export default DailyBroadcast


'use client'

import Heading from '@/app/components/heading'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface BroadcastItem {
    id: number
    thumbnail: string
    date: string
    title: string
    slug: string
}

const broadcastData: BroadcastItem[] = [
    {
        id: 1,
        thumbnail: '/VSM.png',
        date: '06. Nov 2025',
        title: 'The Evolving Role of Diagnostic Testing in Lung Cancer',
        slug: 'lung-cancer-diagnostic-testing'
    },
    {
        id: 2,
        thumbnail: '/VSM.png',
        date: '06. Nov 2025',
        title: "Virtual Session on Men's Health Awareness Month",
        slug: 'mens-health-awareness'
    },
    {
        id: 3,
        thumbnail: '/VSM.png',
        date: '06. Nov 2025',
        title: 'Virtual Session on Epilepsy Journey',
        slug: 'epilepsy-journey'
    },
    {
        id: 4,
        thumbnail: '/VSM.png',
        date: '06. Nov 2025',
        title: 'Innovations in Cardiac Care Treatment',
        slug: 'cardiac-care-innovations'
    },
    {
        id: 5,
        thumbnail: '/VSM.png',
        date: '06. Nov 2025',
        title: 'Mental Health in Modern Healthcare',
        slug: 'mental-health-modern'
    }
]

const DailyBroadcast = () => {
    const [currentIndex, setCurrentIndex] = useState(1)
    const [isAnimating, setIsAnimating] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const [isTablet, setIsTablet] = useState(false)
    const [touchStart, setTouchStart] = useState<number | null>(null)
    const [touchEnd, setTouchEnd] = useState<number | null>(null)

    // Minimum swipe distance
    const minSwipeDistance = 50

    // Check screen size
    useEffect(() => {
        const checkScreenSize = () => {
            setIsMobile(window.innerWidth < 640)
            setIsTablet(window.innerWidth >= 640 && window.innerWidth < 1024)
        }

        checkScreenSize()
        window.addEventListener('resize', checkScreenSize)
        return () => window.removeEventListener('resize', checkScreenSize)
    }, [])

    const handlePrev = () => {
        if (isAnimating) return
        setIsAnimating(true)
        setCurrentIndex((prev) => (prev === 0 ? broadcastData.length - 1 : prev - 1))
    }

    const handleNext = () => {
        if (isAnimating) return
        setIsAnimating(true)
        setCurrentIndex((prev) => (prev === broadcastData.length - 1 ? 0 : prev + 1))
    }

    useEffect(() => {
        if (isAnimating) {
            const timer = setTimeout(() => {
                setIsAnimating(false)
            }, 400)
            return () => clearTimeout(timer)
        }
    }, [isAnimating])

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

        if (isLeftSwipe) {
            handleNext()
        } else if (isRightSwipe) {
            handlePrev()
        }
    }

    // Get visible items (5 items for smooth transitions)
    const getVisibleItems = () => {
        const items = []
        for (let i = -2; i <= 2; i++) {
            let index = currentIndex + i
            if (index < 0) index = broadcastData.length + index
            if (index >= broadcastData.length) index = index % broadcastData.length
            items.push({ ...broadcastData[index], position: i })
        }
        return items
    }

    const visibleItems = getVisibleItems()

    // Responsive card styles
    const getCardStyles = (position: number) => {
        // Mobile: Show only center card with subtle side previews
        if (isMobile) {
            switch (position) {
                case -2:
                    return {
                        transform: 'translateX(-120%) scale(0.6)',
                        opacity: 0,
                        zIndex: 1,
                    }
                case -1:
                    return {
                        transform: 'translateX(-75%) scale(0.75)',
                        opacity: 0.5,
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
                        transform: 'translateX(75%) scale(0.75)',
                        opacity: 0.5,
                        zIndex: 2,
                    }
                case 2:
                    return {
                        transform: 'translateX(120%) scale(0.6)',
                        opacity: 0,
                        zIndex: 1,
                    }
                default:
                    return {
                        transform: 'translateX(0%) scale(0.6)',
                        opacity: 0,
                        zIndex: 0,
                    }
            }
        }

        // Tablet: Slightly tighter spacing
        if (isTablet) {
            switch (position) {
                case -2:
                    return {
                        transform: 'translateX(-160%) scale(0.7)',
                        opacity: 0,
                        zIndex: 1,
                    }
                case -1:
                    return {
                        transform: 'translateX(-85%) scale(0.8)',
                        opacity: 0.8,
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
                        transform: 'translateX(85%) scale(0.8)',
                        opacity: 0.8,
                        zIndex: 2,
                    }
                case 2:
                    return {
                        transform: 'translateX(160%) scale(0.7)',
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

        // Desktop: Original styles
        switch (position) {
            case -2:
                return {
                    transform: 'translateX(-180%) scale(0.7)',
                    opacity: 0,
                    zIndex: 1,
                }
            case -1:
                return {
                    transform: 'translateX(-95%) scale(0.8)',
                    opacity: 0.85,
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
                    transform: 'translateX(95%) scale(0.8)',
                    opacity: 0.85,
                    zIndex: 2,
                }
            case 2:
                return {
                    transform: 'translateX(180%) scale(0.7)',
                    opacity: 0,
                    zIndex: 1,
                }
            default:
                return {
                    transform: 'translateX(0%) scale(0.75)',
                    opacity: 0,
                    zIndex: 0,
                }
        }
    }

    return (
        <section className="py-0 md:py-0">
            {/* Header */}
            <Heading 
                title='DAILY BROADCAST'
                linkText="EXPLORE ALL"
                linkHref="/events"
            />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-0">
                {/* Carousel Container */}
                <div className="relative mt-0 md:mt-0">
                    {/* Navigation Arrow - Left */}
                    <button
                        onClick={handlePrev}
                        disabled={isAnimating}
                        className="absolute left-0 sm:left-2 md:-left-2 lg:left-0 top-[100px] sm:top-[130px] md:top-36 z-20 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-[#E8E8E8] hover:bg-[#D0D0D0] rounded-full shadow-md flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Previous broadcast"
                    >
                        <svg
                            className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[#4A4A4A]"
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
                        className="absolute right-0 sm:right-2 md:-right-2 lg:right-0 top-[100px] sm:top-[130px] md:top-36 z-20 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-[#E8E8E8] hover:bg-[#D0D0D0] rounded-full shadow-md flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Next broadcast"
                    >
                        <svg
                            className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[#4A4A4A]"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    {/* Cards Container */}
                    <div 
                        className="relative h-[280px] sm:h-[340px] md:h-[400px] lg:h-[450px] overflow-hidden mx-0 md:mx-0"
                        onTouchStart={onTouchStart}
                        onTouchMove={onTouchMove}
                        onTouchEnd={onTouchEnd}
                    >
                        <div className="absolute inset-0 flex items-start justify-center pt-2 sm:pt-4">
                            {visibleItems.map((item) => {
                                const styles = getCardStyles(item.position)
                                const isCenter = item.position === 0
                                const isHidden = Math.abs(item.position) > 1

                                return (
                                    <div
                                        key={`${item.id}-${item.position}`}
                                        className={`absolute flex flex-col w-[220px] sm:w-[280px] md:w-[350px] lg:w-[400px] ${isHidden ? 'hidden sm:flex' : ''}`}
                                        style={{
                                            transform: styles.transform,
                                            opacity: styles.opacity,
                                            zIndex: styles.zIndex,
                                            transition: 'all 400ms cubic-bezier(0.4, 0, 0.2, 1)',
                                        }}
                                    >
                                        {/* Thumbnail */}
                                        <Link
                                            href={`/broadcast/${item.slug}`}
                                            className="relative w-full aspect-video rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-lg group"
                                        >
                                            <Image
                                                src={item.thumbnail}
                                                alt={item.title}
                                                fill
                                                className="transition-transform duration-300 group-hover:scale-105"
                                            />
                                        </Link>

                                        {/* Content - Only visible for center and adjacent cards */}
                                        <div 
                                            className="flex flex-col gap-0.5 sm:gap-1 mt-2 sm:mt-3 md:mt-4 px-1"
                                            style={{
                                                opacity: Math.abs(item.position) <= 1 ? 1 : 0,
                                                transition: 'opacity 400ms cubic-bezier(0.4, 0, 0.2, 1)',
                                            }}
                                        >
                                            {/* Date */}
                                            <p 
                                                className="text-[10px] sm:text-xs md:text-sm text-[#5D5D5D]"
                                                style={{ fontFamily: "var(--font-poppins)" }}
                                            >
                                                <span className="font-semibold">Date</span>  {item.date}
                                            </p>

                                            {/* Title */}
                                            <h3 
                                                className={`text-sm sm:text-base md:text-lg lg:text-xl font-bold text-[#363030] leading-snug line-clamp-2 ${isCenter ? '' : 'sm:text-sm md:text-base'}`}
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

                    {/* Dot Indicators - Mobile & Tablet Only */}
                    <div className="flex lg:hidden items-center justify-center gap-1.5 sm:gap-2 -mt-4 sm:-mt-2 mb-4">
                        {broadcastData.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    if (!isAnimating) {
                                        setIsAnimating(true)
                                        setCurrentIndex(index)
                                    }
                                }}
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
                <div className="flex justify-center mt-2 sm:mt-0 md:-mt-10">
                    <Link
                        href="/broadcast"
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

export default DailyBroadcast