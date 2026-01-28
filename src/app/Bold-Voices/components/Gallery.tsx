// 'use client'

// import React, { useState, useEffect } from 'react'
// import Image from 'next/image'

// interface GalleryItem {
//     id: number
//     image: string
//     alt: string
// }

// const galleryData: GalleryItem[] = [
//     { id: 1, image: '/images/gallery/guest-1.jpg', alt: 'Guest speaking at podcast' },
//     { id: 2, image: '/images/gallery/guest-2.jpg', alt: 'Guest interview session' },
//     { id: 3, image: '/images/gallery/guest-3.jpg', alt: 'Healthcare leader discussion' },
//     { id: 4, image: '/images/gallery/guest-4.jpg', alt: 'Medical professional interview' },
//     { id: 5, image: '/images/gallery/guest-5.jpg', alt: 'Industry expert conversation' },
//     { id: 6, image: '/images/gallery/guest-6.jpg', alt: 'Healthcare innovation talk' },
//     { id: 7, image: '/images/gallery/guest-7.jpg', alt: 'Medical conference speaker' },
// ]

// const Gallery = () => {
//     const [currentIndex, setCurrentIndex] = useState(2)
//     const [isAnimating, setIsAnimating] = useState(false)

//     const handlePrev = () => {
//         if (isAnimating) return
//         setIsAnimating(true)
//         setCurrentIndex(prev => (prev === 0 ? galleryData.length - 1 : prev - 1))
//     }

//     const handleNext = () => {
//         if (isAnimating) return
//         setIsAnimating(true)
//         setCurrentIndex(prev => (prev === galleryData.length - 1 ? 0 : prev + 1))
//     }

//     useEffect(() => {
//         if (isAnimating) {
//             const timer = setTimeout(() => setIsAnimating(false), 400)
//             return () => clearTimeout(timer)
//         }
//     }, [isAnimating])

//     const getVisibleItems = () => {
//         const items = []
//         for (let i = -2; i <= 2; i++) {
//             let index = currentIndex + i
//             if (index < 0) index = galleryData.length + index
//             if (index >= galleryData.length) index = index % galleryData.length
//             items.push({ ...galleryData[index], position: i })
//         }
//         return items
//     }

//     const visibleItems = getVisibleItems()

//     const getCardStyles = (position: number) => {
//         switch (position) {
//             case -2:
//                 return { transform: 'translateX(-140%) scale(0.78)', opacity: 0.55, zIndex: 1 }
//             case -1:
//                 return { transform: 'translateX(-70%) scale(0.9)', opacity: 0.85, zIndex: 2 }
//             case 0:
//                 return { transform: 'translateX(0%) scale(1)', opacity: 1, zIndex: 3 }
//             case 1:
//                 return { transform: 'translateX(70%) scale(0.9)', opacity: 0.85, zIndex: 2 }
//             case 2:
//                 return { transform: 'translateX(140%) scale(0.78)', opacity: 0.55, zIndex: 1 }
//             default:
//                 return { transform: 'translateX(0%) scale(0.7)', opacity: 0, zIndex: 0 }
//         }
//     }

//     return (
//         <section className="py-6 md:py-8 px-4 md:px-8 lg:px-10 max-w-7xl mx-auto">
//             <h2
//                 className="text-3xl md:text-4xl font-black text-[#363030] text-center mb-6 md:mb-8 uppercase tracking-wide"
//                 style={{ fontFamily: "var(--font-poppins)" }}
//             >
//                 Gallery
//             </h2>

//             <div className="relative">
//                 {/* LEFT ARROW */}
//                 <button
//                     onClick={handlePrev}
//                     disabled={isAnimating}
//                     className="absolute left-0 md:left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-6 h-6 md:w-8 md:h-8 bg-[#4A4A4A] hover:bg-[#363030] rounded-full shadow-md flex items-center justify-center transition disabled:opacity-50"
//                 >
//                     <svg className="w-4 h-4 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//                     </svg>
//                 </button>

//                 {/* RIGHT ARROW */}
//                 <button
//                     onClick={handleNext}
//                     disabled={isAnimating}
//                     className="absolute right-0 md:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-8 md:h-8 bg-[#4A4A4A] hover:bg-[#363030] rounded-full shadow-md flex items-center justify-center transition disabled:opacity-50"
//                 >
//                     <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                     </svg>
//                 </button>

//                 {/* CARDS CONTAINER */}
//                 <div className="relative h-[350px] sm:h-[380px] md:h-[420px] overflow-hidden mx-12 md:mx-20">
//                     <div className="absolute inset-0 flex items-center justify-center">
//                         {visibleItems.map(item => {
//                             const styles = getCardStyles(item.position)
//                             const hideOnMobile = Math.abs(item.position) > 1

//                             return (
//                                 <div
//                                     key={`${item.id}-${item.position}`}
//                                     className={`absolute w-[180px] sm:w-[200px] md:w-[230px] lg:w-[260px] ${hideOnMobile ? 'hidden md:block' : ''}`}
//                                     style={{
//                                         transform: styles.transform,
//                                         opacity: styles.opacity,
//                                         zIndex: styles.zIndex,
//                                         transition: 'all 400ms cubic-bezier(0.4, 0, 0.2, 1)',
//                                     }}
//                                 >
//                                     {/* CARD */}
//                                     <div className="relative w-full aspect-3/4 rounded-[22px] overflow-hidden shadow-md group">
//                                         <Image
//                                             src={item.image}
//                                             alt={item.alt}
//                                             fill
//                                             className="object-cover transition-transform duration-300 group-hover:scale-105"
//                                         />

//                                         {/* SOUND ICON — BOTTOM RIGHT */}
//                                         <button
//                                             className="absolute bottom-3 right-3 w-6 h-6 md:w-7 md:h-7 bg-white/90 hover:bg-white rounded-full shadow flex items-center justify-center transition"
//                                             aria-label="Sound toggle"
//                                         >
//                                             <svg className="w-3 h-3 md:w-4 md:h-4 text-[#4A4A4A]" fill="currentColor" viewBox="0 0 24 24">
//                                                 <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
//                                             </svg>
//                                         </button>
//                                     </div>
//                                 </div>
//                             )
//                         })}
//                     </div>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default Gallery



'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'

interface GalleryItem {
    id: number
    image: string
    alt: string
}

const galleryData: GalleryItem[] = [
    { id: 1, image: '/images/gallery/guest-1.jpg', alt: 'Guest speaking at podcast' },
    { id: 2, image: '/images/gallery/guest-2.jpg', alt: 'Guest interview session' },
    { id: 3, image: '/images/gallery/guest-3.jpg', alt: 'Healthcare leader discussion' },
    { id: 4, image: '/images/gallery/guest-4.jpg', alt: 'Medical professional interview' },
    { id: 5, image: '/images/gallery/guest-5.jpg', alt: 'Industry expert conversation' },
    { id: 6, image: '/images/gallery/guest-6.jpg', alt: 'Healthcare innovation talk' },
    { id: 7, image: '/images/gallery/guest-7.jpg', alt: 'Medical conference speaker' },
]

const Gallery = () => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isAnimating, setIsAnimating] = useState(false)

    const handlePrev = () => {
        if (isAnimating) return
        setIsAnimating(true)
        setCurrentIndex(prev => (prev === 0 ? galleryData.length - 1 : prev - 1))
    }

    const handleNext = () => {
        if (isAnimating) return
        setIsAnimating(true)
        setCurrentIndex(prev => (prev === galleryData.length - 1 ? 0 : prev + 1))
    }

    useEffect(() => {
        if (isAnimating) {
            const timer = setTimeout(() => setIsAnimating(false), 400)
            return () => clearTimeout(timer)
        }
    }, [isAnimating])

    // Get 5 visible items centered around currentIndex
    const getVisibleItems = () => {
        const items = []
        for (let i = -2; i <= 2; i++) {
            let index = currentIndex + i
            if (index < 0) index = galleryData.length + index
            if (index >= galleryData.length) index = index % galleryData.length
            items.push({ ...galleryData[index], position: i })
        }
        return items
    }

    const visibleItems = getVisibleItems()

    return (
        <section className="py-6 md:py-8 px-4 md:px-8 lg:px-10 max-w-7xl mx-auto">
            <h2
                className="text-3xl md:text-4xl font-black text-[#363030] text-center mb-6 md:mb-8 uppercase tracking-wide"
                style={{ fontFamily: "var(--font-poppins)" }}
            >
                Gallery
            </h2>

            {/* Main Container with arrows and cards */}
            <div className="flex items-center justify-center gap-2 md:gap-4">
                {/* LEFT ARROW */}
                <button
                    onClick={handlePrev}
                    disabled={isAnimating}
                    className="flex-shrink-0 w-6 h-6 md:w-8 md:h-8 bg-[#4A4A4A] hover:bg-[#363030] rounded-full shadow-md flex items-center justify-center transition disabled:opacity-50"
                >
                    <svg className="w-4 h-4 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                {/* CARDS CONTAINER */}
                <div className="flex items-center justify-center gap-3 md:gap-4 lg:gap-5 overflow-hidden py-4">
                    {visibleItems.map((item, idx) => {
                        // Hide outer cards on smaller screens
                        const isOuterCard = Math.abs(item.position) === 2
                        const isMiddleCard = Math.abs(item.position) === 1

                        return (
                            <div
                                key={`${item.id}-${item.position}`}
                                className={`flex-shrink-0 transition-all duration-400 ease-out
                                    ${isOuterCard ? 'hidden lg:block' : ''}
                                    ${isMiddleCard ? 'hidden sm:block' : ''}
                                `}
                                style={{
                                    transition: 'all 400ms cubic-bezier(0.4, 0, 0.2, 1)',
                                }}
                            >
                                {/* CARD */}
                                <div className="relative w-[160px] sm:w-[170px] md:w-[180px] lg:w-[190px] h-[219px] sm:h-[300px] md:h-[340px] lg:h-[388px] rounded-[20px] overflow-hidden shadow-lg group">
                                    <Image
                                        src={item.image}
                                        alt={item.alt}
                                        fill
                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    />

                                    {/* SOUND ICON — BOTTOM RIGHT */}
                                    <button
                                        className="absolute bottom-3 right-3 w-7 h-7 md:w-8 md:h-8 bg-white/90 hover:bg-white rounded-full shadow flex items-center justify-center transition"
                                        aria-label="Sound toggle"
                                    >
                                        <svg className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#4A4A4A]" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* RIGHT ARROW */}
                <button
                    onClick={handleNext}
                    disabled={isAnimating}
                    className="flex-shrink-0 w-6 h-6 md:w-8 md:h-8 bg-[#4A4A4A] hover:bg-[#363030] rounded-full shadow-md flex items-center justify-center transition disabled:opacity-50"
                >
                    <svg className="w-4 h-4 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </section>
    )
}

export default Gallery