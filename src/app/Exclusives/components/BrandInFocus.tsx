// 'use client'

// import Heading from '@/app/components/heading'
// import React, { useState, useRef } from 'react'
// import Image from 'next/image'
// import Link from 'next/link'

// interface BrandInFocusItem {
//     id: number
//     thumbnail: string
//     date: string
//     title: string
//     slug: string
// }

// const BrandInFocusData: BrandInFocusItem[] = [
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

// const BrandInFocus = () => {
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
//         const maxIndex = Math.max(0, BrandInFocusData.length - getVisibleCount())
//         setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))
//     }

//     const canGoPrev = currentIndex > 0
//     const canGoNext = currentIndex < BrandInFocusData.length - getVisibleCount()

//     return (
//         <section className="py-8 md:py-12">
//             {/* Header */}
//             <Heading
//                 title='BRAND IN FOCUS'
//                 linkText="EXPLORE ALL"
//                 linkHref="/brand-in-focus"
//             />

//             <div className="max-w-7xl mx-auto">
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
//                             {BrandInFocusData.map((item) => (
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

// export default BrandInFocus


'use client'

import Heading from '@/app/components/heading'
import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface BrandInFocusItem {
    id: number
    thumbnail: string
    date: string
    title: string
    description: string
    slug: string
}

const BrandInFocusData: BrandInFocusItem[] = [
    {
        id: 1,
        thumbnail: '/BrandInFocus.png',
        date: '06. Nov 2025',
        title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
        description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
        slug: 'protecting-young-lungs'
    },
    {
        id: 2,
        thumbnail: '/BrandInFocus.png',
        date: '06. Nov 2025',
        title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
        description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
        slug: 'protecting-young-lungs-2'
    },
    {
        id: 3,
        thumbnail: '/BrandInFocus.png',
        date: '06. Nov 2025',
        title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
        description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
        slug: 'protecting-young-lungs-3'
    },
    {
        id: 4,
        thumbnail: '/BrandInFocus.png',
        date: '06. Nov 2025',
        title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
        description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
        slug: 'protecting-young-lungs-4'
    },
    {
        id: 5,
        thumbnail: '/BrandInFocus.png',
        date: '06. Nov 2025',
        title: 'Innovations in Dental Technology: A New Era of Patient Care',
        description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
        slug: 'dental-innovation'
    },
    {
        id: 6,
        thumbnail: '/BrandInFocus.png',
        date: '06. Nov 2025',
        title: 'Oral Health Awareness: Prevention and Early Detection Strategies',
        description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
        slug: 'oral-health-awareness'
    }
]

const BrandInFocus = () => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isLargeScreen, setIsLargeScreen] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    // Check screen size
    useEffect(() => {
        const checkScreenSize = () => {
            setIsLargeScreen(window.innerWidth >= 1024)
        }
        
        checkScreenSize()
        window.addEventListener('resize', checkScreenSize)
        return () => window.removeEventListener('resize', checkScreenSize)
    }, [])

    const visibleCount = 4

    const handlePrev = () => {
        setCurrentIndex((prev) => Math.max(0, prev - 1))
    }

    const handleNext = () => {
        const maxIndex = Math.max(0, BrandInFocusData.length - visibleCount)
        setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))
    }

    const canGoPrev = currentIndex > 0
    const canGoNext = currentIndex < BrandInFocusData.length - visibleCount

    return (
        <section className="py-8 md:py-12">
            {/* Header */}
            <Heading
                title='BRANDS IN FOCUS'
                linkText="EXPLORE ALL"
                linkHref="/brand-in-focus"
            />

            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
                {/* Mobile & Tablet Grid Layout */}
                <div className="lg:hidden mt-6">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
                        {BrandInFocusData.map((item) => (
                            <Link
                                key={item.id}
                                href={`/brand-in-focus/${item.slug}`}
                                className="flex flex-col group"
                            >
                                {/* Thumbnail */}
                                <div className="relative w-full aspect-4/3 rounded-lg md:rounded-xl overflow-hidden shadow-sm">
                                    <Image
                                        src={item.thumbnail}
                                        alt={item.title}
                                        fill
                                        className="aspect-video transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>

                                {/* Content */}
                                <div className="flex flex-col gap-1 mt-2 md:mt-3">
                                    {/* Date */}
                                    <p
                                        className="text-[10px] md:text-xs text-[#5D5D5D]"
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        <span className="font-semibold">Date</span>  {item.date}
                                    </p>

                                    {/* Title */}
                                    <h3
                                        className="text-xs md:text-sm font-bold text-[#363030] leading-snug line-clamp-2 group-hover:text-[#03A8BF] transition-colors"
                                        style={{ fontFamily: "var(--font-ibm)" }}
                                    >
                                        {item.title}
                                    </h3>

                                    {/* Description */}
                                    <p
                                        className="text-[10px] md:text-xs text-[#5D5D5D] leading-snug line-clamp-3 mt-1"
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        {item.description}
                                    </p>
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
                            disabled={!canGoPrev}
                            className={`absolute -left-4 xl:-left-8 top-[100px] z-20 w-9 h-9 rounded-full shadow-md flex items-center justify-center transition-all duration-200 ${
                                canGoPrev
                                    ? 'bg-[#4A4A4A] hover:bg-[#363030] cursor-pointer'
                                    : 'bg-[#4A4A4A] opacity-50 cursor-not-allowed'
                            }`}
                            aria-label="Previous items"
                        >
                            <svg
                                className="w-4 h-4 text-white"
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
                            className={`absolute -right-4 xl:-right-8 top-[100px] z-20 w-9 h-9 rounded-full shadow-md flex items-center justify-center transition-all duration-200 ${
                                canGoNext
                                    ? 'bg-[#4A4A4A] hover:bg-[#363030] cursor-pointer'
                                    : 'bg-[#4A4A4A] opacity-50 cursor-not-allowed'
                            }`}
                            aria-label="Next items"
                        >
                            <svg
                                className="w-4 h-4 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        {/* Cards Container */}
                        <div className="overflow-hidden mx-2">
                            <div
                                ref={containerRef}
                                className="flex gap-5 xl:gap-6"
                                style={{
                                    transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
                                    transition: 'transform 400ms cubic-bezier(0.4, 0, 0.2, 1)',
                                }}
                            >
                                {BrandInFocusData.map((item) => (
                                    <div
                                        key={item.id}
                                        className="shrink-0 w-[calc(25%-15px)]"
                                    >
                                        {/* Thumbnail */}
                                        <Link
                                            href={`/brand-in-focus/${item.slug}`}
                                            className="relative block w-full aspect-video rounded-xl overflow-hidden shadow-md group"
                                        >
                                            <Image
                                                src={item.thumbnail}
                                                alt={item.title}
                                                fill
                                                className="transition-transform duration-300 group-hover:scale-105"
                                            />
                                        </Link>

                                        {/* Content */}
                                        <div className="flex flex-col gap-1.5 mt-3">
                                            {/* Date */}
                                            <p
                                                className="text-sm text-[#5D5D5D]"
                                                style={{ fontFamily: "var(--font-poppins)" }}
                                            >
                                                <span className="font-semibold">Date</span>  {item.date}
                                            </p>

                                            {/* Title */}
                                            <h3
                                                className="text-base font-bold text-[#363030] leading-snug line-clamp-2"
                                                style={{ fontFamily: "var(--font-ibm)" }}
                                            >
                                                {item.title}
                                            </h3>

                                            {/* Description */}
                                            <p
                                                className="text-sm text-[#5D5D5D] leading-snug line-clamp-3"
                                                style={{ fontFamily: "var(--font-poppins)" }}
                                            >
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* See More Button */}
                <div className="flex justify-center mt-8 md:mt-12">
                    <Link
                        href="/brand-in-focus"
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

export default BrandInFocus