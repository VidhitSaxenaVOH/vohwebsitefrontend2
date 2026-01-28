// import Heading from '@/app/components/heading'
// import React from 'react'

// const Listicles = () => {
//   return (
//     <>
//          <Heading
//                 title='LISTICLES'
//                 linkText="EXPLORE ALL"
//                 linkHref="/listicles"
//             />
//     </>
//   )
// }

// export default Listicles


// 'use client'

// import Heading from '@/app/components/heading'
// import React, { useState, useEffect } from 'react'
// import Image from 'next/image'
// import Link from 'next/link'

// interface ListicleItem {
//     id: number
//     thumbnail: string
//     date: string
//     title: string
//     slug: string
// }

// const listiclesData: ListicleItem[] = [
//     {
//         id: 1,
//         thumbnail: '/images/listicles/patient-safety-champions.jpg',
//         date: '06. Nov 2025',
//         title: 'Patient Safety Champions 2025: Protecting Every Life',
//         slug: 'patient-safety-champions-2025'
//     },
//     {
//         id: 2,
//         thumbnail: '/images/listicles/onco-minds-2025.jpg',
//         date: '06. Nov 2025',
//         title: 'OncoMinds 2025: Marketing Leaders Powering Cancer Care',
//         slug: 'onco-minds-2025'
//     },
//     {
//         id: 3,
//         thumbnail: '/images/listicles/multiple-sclerosis.jpg',
//         date: '06. Nov 2025',
//         title: 'Voices for Multiple sclerosis: United Organizations Advancing Equity, Access & Empowerment.',
//         slug: 'voices-multiple-sclerosis'
//     },
//     {
//         id: 4,
//         thumbnail: '/images/listicles/guardians-of-hope.jpg',
//         date: '06. Nov 2025',
//         title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
//         slug: 'protecting-young-lungs'
//     },
//     {
//         id: 5,
//         thumbnail: '/images/listicles/champions-of-change.jpg',
//         date: '06. Nov 2025',
//         title: 'Champions of Change: Healthcare Innovation Leaders',
//         slug: 'champions-of-change'
//     }
// ]

// const Listicles = () => {
//     const [currentIndex, setCurrentIndex] = useState(1)
//     const [isAnimating, setIsAnimating] = useState(false)

//     const handlePrev = () => {
//         if (isAnimating) return
//         setIsAnimating(true)
//         setCurrentIndex((prev) => (prev === 0 ? listiclesData.length - 1 : prev - 1))
//     }

//     const handleNext = () => {
//         if (isAnimating) return
//         setIsAnimating(true)
//         setCurrentIndex((prev) => (prev === listiclesData.length - 1 ? 0 : prev + 1))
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
//             if (index < 0) index = listiclesData.length + index
//             if (index >= listiclesData.length) index = index % listiclesData.length
//             items.push({ ...listiclesData[index], position: i })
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
//                     transform: 'translateX(-95%) scale(0.85)',
//                     opacity: 0.8,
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
//                     transform: 'translateX(95%) scale(0.85)',
//                     opacity: 0.8,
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
//                     transform: 'translateX(0%) scale(0.7)',
//                     opacity: 0,
//                     zIndex: 0,
//                 }
//         }
//     }

//     return (
//         <section className="py-0 md:py-0">
//             {/* Header */}
//             <Heading
//                 title='LISTICLES'
//                 linkText="ALL LISTICLES"
//                 linkHref="/listicles"
//             />

//             <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-0">
//                 {/* Carousel Container */}
//                 <div className="relative mt-6 md:mt-10">
//                     {/* Navigation Arrow - Left */}
//                     <button
//                         onClick={handlePrev}
//                         disabled={isAnimating}
//                         className="absolute left-0 md:left-2 lg:left-6 top-[120px] sm:top-[140px] md:top-[150px] z-20 w-9 h-9 md:w-10 md:h-10 bg-[#E8E8E8] hover:bg-[#D0D0D0] rounded-full shadow-md flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
//                         aria-label="Previous listicle"
//                     >
//                         <svg
//                             className="w-4 h-4 md:w-5 md:h-5 text-[#4A4A4A]"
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
//                         className="absolute right-0 md:right-2 lg:right-6 top-[120px] sm:top-[140px] md:top-[150px] z-20 w-9 h-9 md:w-10 md:h-10 bg-[#E8E8E8] hover:bg-[#D0D0D0] rounded-full shadow-md flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
//                         aria-label="Next listicle"
//                     >
//                         <svg
//                             className="w-4 h-4 md:w-5 md:h-5 text-[#4A4A4A]"
//                             fill="none"
//                             stroke="currentColor"
//                             viewBox="0 0 24 24"
//                         >
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                         </svg>
//                     </button>

//                     {/* Cards Container */}
//                     <div className="relative h-[300px] sm:h-[340px] md:h-[380px] lg:h-[420px] overflow-hidden mx-8 md:mx-14 lg:mx-16">
//                         <div className="absolute inset-0 flex items-start justify-center pt-2">
//                             {visibleItems.map((item) => {
//                                 const styles = getCardStyles(item.position)
//                                 const isCenter = item.position === 0
//                                 const isHidden = Math.abs(item.position) > 1

//                                 return (
//                                     <div
//                                         key={`${item.id}-${item.position}`}
//                                         className={`absolute flex flex-col w-60 sm:w-[280px] md:w-[340px] lg:w-[400px] ${isHidden ? 'hidden md:flex' : ''}`}
//                                         style={{
//                                             transform: styles.transform,
//                                             opacity: styles.opacity,
//                                             zIndex: styles.zIndex,
//                                             transition: 'all 400ms cubic-bezier(0.4, 0, 0.2, 1)',
//                                         }}
//                                     >
//                                         {/* Thumbnail */}
//                                         <Link
//                                             href={`/listicles/${item.slug}`}
//                                             className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-lg group"
//                                         >
//                                             <Image
//                                                 src={item.thumbnail}
//                                                 alt={item.title}
//                                                 fill
//                                                 className="object-cover transition-transform duration-300 group-hover:scale-105"
//                                             />
//                                         </Link>

//                                         {/* Content */}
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
//                                                 <span className="font-semibold text-[#D97706]">Date</span>  {item.date}
//                                             </p>

//                                             {/* Title */}
//                                             <h3
//                                                 className={`font-bold text-[#363030] leading-snug line-clamp-2 ${
//                                                     isCenter
//                                                         ? 'text-sm sm:text-base md:text-lg'
//                                                         : 'text-xs sm:text-sm md:text-base'
//                                                 }`}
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
//                 <div className="flex justify-center mt-0 md:mt-0 ">
//                     <Link
//                         href="/listicles"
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

// export default Listicles



'use client'

import Heading from '@/app/components/heading'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface ListicleItem {
    id: number
    thumbnail: string
    category: string
    date: string
    title: string
    slug: string
}

const listiclesData: ListicleItem[] = [
    {
        id: 1,
        thumbnail: '/images/listicles/hidden-crisis.jpg',
        category: 'DAILY BROADCAST',
        date: '06. Nov 2025',
        title: "Virtual Session on Men's Health Awareness Month",
        slug: 'mens-health-awareness'
    },
    {
        id: 2,
        thumbnail: '/images/listicles/educating-tomorrow.jpg',
        category: 'Expert Speaks',
        date: '06. Nov 2025',
        title: 'Educating for Tomorrow: Building the Future Dental Workforce | Dr. Rekha Gupta | MAIDS',
        slug: 'educating-tomorrow'
    },
    {
        id: 3,
        thumbnail: '/images/listicles/blood-cancer.jpg',
        category: 'Expert Speaks',
        date: '06. Nov 2025',
        title: 'Virtual Session on Blood Cancer Care',
        slug: 'blood-cancer-care'
    },
    {
        id: 4,
        thumbnail: '/images/listicles/patient-safety-champions.jpg',
        category: 'DAILY BROADCAST',
        date: '06. Nov 2025',
        title: 'Patient Safety Champions 2025: Protecting Every Life',
        slug: 'patient-safety-champions-2025'
    },
    {
        id: 5,
        thumbnail: '/images/listicles/onco-minds-2025.jpg',
        category: 'Expert Speaks',
        date: '06. Nov 2025',
        title: 'Voices for Multiple sclerosis: United Organizations Advancing Equity, Access & Empowerment.',
        slug: 'onco-minds-2025'
    }
]

const Listicles = () => {
    const [currentIndex, setCurrentIndex] = useState(1)
    const [isAnimating, setIsAnimating] = useState(false)

    const handlePrev = () => {
        if (isAnimating) return
        setIsAnimating(true)
        setCurrentIndex((prev) => (prev === 0 ? listiclesData.length - 1 : prev - 1))
    }

    const handleNext = () => {
        if (isAnimating) return
        setIsAnimating(true)
        setCurrentIndex((prev) => (prev === listiclesData.length - 1 ? 0 : prev + 1))
    }

    useEffect(() => {
        if (isAnimating) {
            const timer = setTimeout(() => {
                setIsAnimating(false)
            }, 400)
            return () => clearTimeout(timer)
        }
    }, [isAnimating])

    // Get visible items for carousel
    const getVisibleItems = () => {
        const items = []
        for (let i = -2; i <= 2; i++) {
            let index = currentIndex + i
            if (index < 0) index = listiclesData.length + index
            if (index >= listiclesData.length) index = index % listiclesData.length
            items.push({ ...listiclesData[index], position: i })
        }
        return items
    }

    const visibleItems = getVisibleItems()

    const getCardStyles = (position: number) => {
        switch (position) {
            case -2:
                return {
                    transform: 'translateX(-180%) scale(0.7)',
                    opacity: 0,
                    zIndex: 1,
                }
            case -1:
                return {
                    transform: 'translateX(-95%) scale(0.85)',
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
                    transform: 'translateX(95%) scale(0.85)',
                    opacity: 0.8,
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
                    transform: 'translateX(0%) scale(0.7)',
                    opacity: 0,
                    zIndex: 0,
                }
        }
    }

    // Split data for mobile layout
    const featuredItem = listiclesData[0]
    const smallItems = listiclesData.slice(1, 3)

    return (
        <section className="py-0 md:py-0">
            {/* Header */}
            <Heading
                title='LISTICLES'
                linkText="EXPLORE ALL"
                linkHref="/listicles"
            />

            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-0">
                
                {/* Mobile & Tablet Layout */}
                <div className="lg:hidden mt-4 md:mt-6">
                    {/* Featured Card */}
                    <Link
                        href={`/listicles/${featuredItem.slug}`}
                        className="block group"
                    >
                        {/* Featured Thumbnail */}
                        <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-md">
                            <Image
                                src={featuredItem.thumbnail}
                                alt={featuredItem.title}
                                fill
                                className="transition-transform duration-300 group-hover:scale-105"
                            />
                        </div>

                        {/* Featured Content */}
                        <div className="mt-3">
                            {/* Category Tag and Date */}
                            <div className="flex items-center justify-between gap-2 mb-2">
                                <span
                                    className="px-2 py-0.5 text-[10px] md:text-xs font-semibold text-[#03A8BF] border border-[#03A8BF] rounded"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    {featuredItem.category}
                                </span>
                                <span
                                    className="text-xs text-[#5D5D5D]"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    <span className="font-semibold">Date:</span> {featuredItem.date}
                                </span>
                            </div>

                            {/* Title */}
                            <h3
                                className="text-base md:text-lg font-bold text-[#363030] leading-snug group-hover:text-[#03A8BF] transition-colors"
                                style={{ fontFamily: "var(--font-ibm)" }}
                            >
                                {featuredItem.title}
                            </h3>
                        </div>
                    </Link>

                    {/* Small Cards Grid */}
                    <div className="grid grid-cols-2 gap-3 md:gap-4 mt-5 md:mt-6">
                        {smallItems.map((item) => (
                            <Link
                                key={item.id}
                                href={`/listicles/${item.slug}`}
                                className="flex flex-col group"
                            >
                                {/* Thumbnail */}
                                <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-sm">
                                    <Image
                                        src={item.thumbnail}
                                        alt={item.title}
                                        fill
                                        className="transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>

                                {/* Content */}
                                <div className="mt-2">
                                    {/* Category and Date */}
                                    <div className="flex flex-col gap-1 mb-1.5">
                                        <span
                                            className="px-2 py-0.5 text-[10px] md:text-xs font-semibold text-[#03A8BF] border border-[#03A8BF] rounded"
                                            style={{ fontFamily: "var(--font-poppins)" }}
                                        >
                                            {item.category}
                                        </span>
                                        <span
                                            className="text-[10px] md:text-xs text-[#5D5D5D]"
                                            style={{ fontFamily: "var(--font-poppins)" }}
                                        >
                                            <span className="font-semibold">Date:</span> {item.date}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3
                                        className="text-xs md:text-sm font-bold text-[#363030] leading-snug line-clamp-3 group-hover:text-[#03A8BF] transition-colors"
                                        style={{ fontFamily: "var(--font-ibm)" }}
                                    >
                                        {item.title}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Desktop Carousel Layout */}
                <div className="hidden lg:block">
                    <div className="relative mt-6 md:mt-10">
                        {/* Navigation Arrow - Left */}
                        <button
                            onClick={handlePrev}
                            disabled={isAnimating}
                            className="absolute left-6 top-[150px] z-20 w-10 h-10 bg-[#E8E8E8] hover:bg-[#D0D0D0] rounded-full shadow-md flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Previous listicle"
                        >
                            <svg
                                className="w-5 h-5 text-[#4A4A4A]"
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
                            className="absolute right-6 top-[150px] z-20 w-10 h-10 bg-[#E8E8E8] hover:bg-[#D0D0D0] rounded-full shadow-md flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Next listicle"
                        >
                            <svg
                                className="w-5 h-5 text-[#4A4A4A]"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        {/* Cards Container */}
                        <div className="relative h-[420px] overflow-hidden mx-16">
                            <div className="absolute inset-0 flex items-start justify-center pt-2">
                                {visibleItems.map((item) => {
                                    const styles = getCardStyles(item.position)
                                    const isCenter = item.position === 0
                                    const isHidden = Math.abs(item.position) > 1

                                    return (
                                        <div
                                            key={`${item.id}-${item.position}`}
                                            className={`absolute flex flex-col w-[400px] ${isHidden ? 'hidden' : ''}`}
                                            style={{
                                                transform: styles.transform,
                                                opacity: styles.opacity,
                                                zIndex: styles.zIndex,
                                                transition: 'all 400ms cubic-bezier(0.4, 0, 0.2, 1)',
                                            }}
                                        >
                                            {/* Thumbnail */}
                                            <Link
                                                href={`/listicles/${item.slug}`}
                                                className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg group"
                                            >
                                                <Image
                                                    src={item.thumbnail}
                                                    alt={item.title}
                                                    fill
                                                    className="transition-transform duration-300 group-hover:scale-105"
                                                />
                                            </Link>

                                            {/* Content */}
                                            <div
                                                className="flex flex-col gap-1 mt-4 px-1"
                                                style={{
                                                    opacity: Math.abs(item.position) <= 1 ? 1 : 0,
                                                    transition: 'opacity 400ms cubic-bezier(0.4, 0, 0.2, 1)',
                                                }}
                                            >
                                                {/* Date */}
                                                <p
                                                    className="text-sm text-[#5D5D5D]"
                                                    style={{ fontFamily: "var(--font-poppins)" }}
                                                >
                                                    <span className="font-semibold text-[#404040]">Date</span> {item.date}
                                                </p>

                                                {/* Title */}
                                                <h3
                                                    className={`font-bold text-[#363030] leading-snug line-clamp-4 ${
                                                        isCenter ? 'text-xl' : 'text-lg'
                                                    }`}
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
                </div>

                {/* See More Button */}
                <div className="flex justify-center mt-6 lg:mt-0">
                    <Link
                        href="/listicles"
                        className="px-8 py-1.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        See More
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default Listicles