// 'use client'

// import React, { useCallback } from 'react'
// import Image from 'next/image'
// import Link from 'next/link'
// import useEmblaCarousel from 'embla-carousel-react'
// import Autoplay from 'embla-carousel-autoplay'

// interface Leader {
//     id: number
//     name: string
//     title: string
//     image: string
//     videoUrl: string
// }

// interface LeadersVoicesProps {
//     leaders?: Leader[]
//     title?: string
//     subtitle?: string
//     autoplayDelay?: number
// }

// const LeadersVoices: React.FC<LeadersVoicesProps> = ({
//     leaders,
//     title = "LEADER'S VOICES",
//     subtitle = "Spotlighting Healthcare Visionaries featured across VOH Platforms.",
//     autoplayDelay = 3000
// }) => {
//     // Default leaders data if none provided
//     const defaultLeaders: Leader[] = [
//         {
//             id: 1,
//             name: 'Dr. Naresh Trehan',
//             title: 'The Chairman and Managing Director of Medanta',
//             image: '/images/leaders/dr-naresh-trehan.jpg',
//             videoUrl: '/videos/leader-1'
//         },
//         {
//             id: 2,
//             name: 'Dr. Naresh Trehan',
//             title: 'The Chairman and Managing Director of Medanta',
//             image: '/images/leaders/dr-naresh-trehan.jpg',
//             videoUrl: '/videos/leader-2'
//         },
//         {
//             id: 3,
//             name: 'Dr. Naresh Trehan',
//             title: 'The Chairman and Managing Director of Medanta',
//             image: '/images/leaders/dr-naresh-trehan.jpg',
//             videoUrl: '/videos/leader-3'
//         },
//         {
//             id: 4,
//             name: 'Dr. Naresh Trehan',
//             title: 'The Chairman and Managing Director of Medanta',
//             image: '/images/leaders/dr-naresh-trehan.jpg',
//             videoUrl: '/videos/leader-4'
//         },
//         {
//             id: 5,
//             name: 'Dr. Naresh Trehan',
//             title: 'The Chairman and Managing Director of Medanta',
//             image: '/images/leaders/dr-naresh-trehan.jpg',
//             videoUrl: '/videos/leader-5'
//         },
//         {
//             id: 6,
//             name: 'Dr. Naresh Trehan',
//             title: 'The Chairman and Managing Director of Medanta',
//             image: '/images/leaders/dr-naresh-trehan.jpg',
//             videoUrl: '/videos/leader-6'
//         }
//     ]

//     const leadersData = leaders || defaultLeaders

//     const [emblaRef, emblaApi] = useEmblaCarousel(
//         {
//             loop: true,
//             align: 'start',
//             slidesToScroll: 1,
//             dragFree: false
//         },
//         [Autoplay({ delay: autoplayDelay, stopOnInteraction: false })]
//     )

//     const scrollPrev = useCallback(() => {
//         if (emblaApi) emblaApi.scrollPrev()
//     }, [emblaApi])

//     const scrollNext = useCallback(() => {
//         if (emblaApi) emblaApi.scrollNext()
//     }, [emblaApi])

//     return (
//         <section className='container bg-white'>
//             <div className="py-6 md:py-0 md:pb-10 bg-linear-to-b from-[#00A7B5] to-[#00BCC9] overflow-hidden rounded-[40px]">
//                 <div className="container mx-auto ">
//                     {/* Header */}
//                     <div className="text-center mb-4 md:mb-6">
//                         <h2 className="text-white text-[28px] sm:text-[36px] md:text-[44px] lg:text-[56px] font-extrabold tracking-wide mb-0">
//                             {title}
//                         </h2>
//                         <p className="text-lg md:text-xl text-white/90 max-w-4xl mx-auto">
//                             {subtitle}
//                         </p>
//                     </div>

//                     {/* Carousel Container with Background */}
//                     <div className="relative bg-white/20 rounded-3xl backdrop-blur-sm py-8 md:py-8 px-4 md:px-8 max-w-6xl mx-auto">
//                         <div className="relative flex items-center gap-4">
//                             {/* Left Arrow */}
//                             {/* <button
//               onClick={scrollPrev}
//               className="hidden md:flex flex-shrink-0 w-12 h-12 rounded-full bg-white/90 hover:bg-white text-[#00A7B5] items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl z-10"
//               aria-label="Previous leader"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//               </svg>
//             </button> */}

//                             {/* Carousel */}
//                             <div className="flex-1 overflow-hidden" ref={emblaRef}>
//                                 <div className="flex gap-6">
//                                     {leadersData.map((leader) => (
//                                         <div
//                                             key={leader.id}
//                                             className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_calc(50%-12px)] lg:flex-[0_0_calc(33.333%-16px)] xl:flex-[0_0_calc(20%-19.2px)]"
//                                         >
//                                             <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
//                                                 {/* Leader Image */}
//                                                 <div className="flex justify-center pt-2 pb-2">
//                                                     <div className="relative w-32 h-32 rounded-full overflow-hidden bg-gray-200 ring-4 ring-white shadow-lg">
//                                                         <Image
//                                                             src={leader.image}
//                                                             alt={leader.name}
//                                                             fill
//                                                             className="object-cover transition-transform duration-300 group-hover:scale-110"
//                                                         />
//                                                     </div>
//                                                 </div>

//                                                 {/* Leader Info */}
//                                                 <div className="px-1 pb-2 text-center">
//                                                     <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1">
//                                                         {leader.name}
//                                                     </h3>
//                                                     <p className="text-sm text-gray-600 mb-2 min-h-[40px]">
//                                                         {leader.title}
//                                                     </p>

//                                                     {/* Watch Now Button */}
//                                                     <Link
//                                                         href={leader.videoUrl}
//                                                         className="inline-block px-6 py-2 bg-[#00A7B5] hover:bg-[#008A96] text-white text-sm font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
//                                                     >
//                                                         WATCH NOW
//                                                     </Link>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>

//                             {/* Right Arrow */}
//                             {/* <button
//               onClick={scrollNext}
//               className="hidden md:flex shrink-0 w-12 h-12 rounded-full bg-white/90 hover:bg-white text-[#00A7B5] items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl z-10"
//               aria-label="Next leader"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//               </svg>
//             </button> */}
//                         </div>

//                         {/* Mobile Navigation Dots (Optional) */}
//                         <div className="flex md:hidden justify-center gap-2 mt-6">
//                             {leadersData.slice(0, 5).map((_, index) => (
//                                 <button
//                                     key={index}
//                                     className="w-2 h-2 rounded-full bg-white/50 hover:bg-white/90 transition-colors"
//                                     aria-label={`Go to slide ${index + 1}`}
//                                 />
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </div>

//         </section>

//     )
// }

// export default LeadersVoices

'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface Leader {
    id: number
    name: string
    title: string
    image: string
    videoUrl: string
}

interface LeadersVoicesProps {
    leaders?: Leader[]
    title?: string
    subtitle?: string
    scrollSpeed?: number
}

const LeadersVoices: React.FC<LeadersVoicesProps> = ({
    leaders,
    title = "LEADER'S VOICES",
    subtitle = "Spotlighting Healthcare Visionaries featured across VOH Platforms.",
    scrollSpeed = 0.15
}) => {
    const scrollRef = useRef<HTMLDivElement>(null)
    const animationRef = useRef<number | null>(null)

    // Default leaders data if none provided
    const defaultLeaders: Leader[] = [
        {
            id: 1,
            name: 'Dr. Naresh Trehan',
            title: 'The Chairman and Managing Director of Medanta',
            image: '/leader1.png',
            videoUrl: '/videos/leader-1'
        },
        {
            id: 2,
            name: 'Dr. Sarah Johnson',
            title: 'Chief Medical Officer at HealthCare Plus',
            image: '/leader1.png',
            videoUrl: '/videos/leader-2'
        },
        {
            id: 3,
            name: 'Dr. Michael Chen',
            title: 'Director of Innovation at MedTech Solutions',
            image: '/leader1.png',
            videoUrl: '/videos/leader-3'
        },
        {
            id: 4,
            name: 'Dr. Emily Roberts',
            title: 'President of Global Health Initiative',
            image: '/leader1.png',
            videoUrl: '/videos/leader-4'
        },
        {
            id: 5,
            name: 'Dr. James Wilson',
            title: 'CEO of Advanced Medical Research',
            image: '/leader1.png',
            videoUrl: '/videos/leader-5'
        },
        {
            id: 6,
            name: 'Dr. Lisa Anderson',
            title: 'Head of Patient Care Excellence',
            image: '/leader1.png',
            videoUrl: '/videos/leader-6'
        }
    ]

    const leadersData = leaders || defaultLeaders
    // Duplicate the leaders array to create seamless loop
    const duplicatedLeaders = [...leadersData, ...leadersData, ...leadersData]

    useEffect(() => {
        const scrollContainer = scrollRef.current
        if (!scrollContainer) return

        let scrollPosition = 0

        const animate = () => {
            scrollPosition += scrollSpeed
            
            // Reset position when we've scrolled through one complete set
            if (scrollPosition >= scrollContainer.scrollWidth / 3) {
                scrollPosition = 0
            }
            
            scrollContainer.scrollLeft = scrollPosition
            animationRef.current = requestAnimationFrame(animate)
        }

        animationRef.current = requestAnimationFrame(animate)

        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current)
            }
        }
    }, [scrollSpeed])

    return (
        <section className='container max-w-full bg-[#EBF2F3]'>
            <div className="py-6 md:py-0 md:pb-6 bg-linear-to-b from-[#00A7B5] to-[#00BCC9] overflow-hidden rounded-[20px] sm:rounded-[40px]">
                <div className="container mx-auto">
                    {/* Header */}
                    <div className="text-center mb-4 md:mb-6 pt-0" style={{ fontFamily: "var(--font-poppins)" }}>
                        <h2 className="text-white text-[28px] sm:text-[36px] md:text-[44px] lg:text-[52px] font-extrabold tracking-wide mb-0">
                            {title}
                        </h2>
                        <p className="text-base px-10 sm:px-0 md:text-lg text-white/90 max-w-xl md:max-w-4xl mx-auto">
                            {subtitle}
                        </p>
                    </div>

                    {/* Carousel Container with Background */}
                    <div className="relative bg-white/20 rounded-3xl backdrop-blur-sm py-8 md:py-8 px-4 mx-3 sm:mx-auto md:px-8 max-w-7xl" style={{ fontFamily: "var(--font-ibm)" }}>
                        <div className="relative overflow-hidden">
                            {/* Gradient Overlays for smooth edges */}
                            <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-white/20 to-transparent z-10 pointer-events-none" />
                            <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-white/20 to-transparent z-10 pointer-events-none" />
                            
                            {/* Scrolling Container */}
                            <div 
                                ref={scrollRef}
                                className="flex gap-6 overflow-x-hidden"
                                style={{ scrollBehavior: 'auto' }}
                            >
                                {duplicatedLeaders.map((leader, index) => (
                                    <div
                                        key={`${leader.id}-${index}`}
                                        className="shrink-0 w-[280px]"
                                    >
                                        <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                                            {/* Leader Image */}
                                            <div className="flex justify-center pt-4 pb-4">
                                                <div className="relative w-32 h-32 rounded-full overflow-hidden bg-gray-200 ring-4 ring-white shadow-lg">
                                                    <Image
                                                        src={leader.image}
                                                        alt={leader.name}
                                                        fill
                                                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                                                    />
                                                </div>
                                            </div>

                                            {/* Leader Info */}
                                            <div className="px-4 pb-4 text-center">
                                                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                                                    {leader.name}
                                                </h3>
                                                <p className="text-sm text-gray-600 mb-4 min-h-10">
                                                    {leader.title}
                                                </p>

                                                {/* Watch Now Button */}
                                                <Link
                                                    href={leader.videoUrl}
                                                    className="inline-block px-6 py-2 bg-[#00A7B5] hover:bg-[#008A96] text-white text-sm font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
                                                >
                                                    WATCH NOW
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default LeadersVoices