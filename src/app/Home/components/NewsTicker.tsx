// 'use client'

// import React, { useCallback } from 'react'
// import Link from 'next/link'
// import useEmblaCarousel from 'embla-carousel-react'
// import Autoplay from 'embla-carousel-autoplay'

// interface NewsItem {
//   id: number
//   title: string
//   timestamp: string
//   url: string
//   badge?: string
// }

// interface NewsTickerProps {
//   news?: NewsItem[]
//   label?: string
//   autoplayDelay?: number
//   backgroundColor?: string
// }

// const NewsTicker: React.FC<NewsTickerProps> = ({
//   news,
//   label = 'TOP NEWS',
//   autoplayDelay = 4000,
//   //   backgroundColor = '#EEF2F3'
// }) => {
//   // Default news data if none provided
//   const defaultNews: NewsItem[] = [
//     {
//       id: 1,
//       title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
//       timestamp: 'Just now',
//       url: '/news/apollo-stanford-2025',
//       badge: '2%'
//     },
//     {
//       id: 2,
//       title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
//       timestamp: 'Just now',
//       url: '/news/apollo-stanford-2025-2',
//       badge: '2%'
//     },
//     {
//       id: 3,
//       title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
//       timestamp: 'Just now',
//       url: '/news/apollo-stanford-2025-3',
//       badge: '2%'
//     },
//     {
//       id: 4,
//       title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
//       timestamp: 'Just now',
//       url: '/news/apollo-stanford-2025-4',
//       badge: '2%'
//     },
//     {
//       id: 5,
//       title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
//       timestamp: 'Just now',
//       url: '/news/apollo-stanford-2025-5',
//       badge: '2%'
//     }
//   ]

//   const newsData = news || defaultNews

//   const [emblaRef, emblaApi] = useEmblaCarousel(
//     {
//       loop: true,
//       align: 'start',
//       slidesToScroll: 1,
//       dragFree: false
//     },
//     [Autoplay({ delay: autoplayDelay, stopOnInteraction: false })]
//   )

//   const scrollPrev = useCallback(() => {
//     if (emblaApi) emblaApi.scrollPrev()
//   }, [emblaApi])

//   const scrollNext = useCallback(() => {
//     if (emblaApi) emblaApi.scrollNext()
//   }, [emblaApi])

//   return (
//     <section className={`py-4 bg-[#EEF2F3]`}>
//       <div className="container mx-auto px-12">
//         <div className="flex items-center gap-8">
//           {/* Label */}
//           <div className="shrink-0">
//             <h3 className="text-lg md:text-xl font-bold text-gray-800 whitespace-nowrap">
//               {label}
//             </h3>
//           </div>

//           {/* News Carousel */}
//           {/* News Carousel */}
//           <div className="flex-1 overflow-hidden relative" ref={emblaRef}>
//             <div className="flex">
//               {newsData.map((item) => (
//                 <div
//                   key={item.id}
//                   className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4"
//                 >
//                   <Link
//                     href={item.url}
//                     className="flex items-center gap-3 group"
//                   >
//                     {item.badge && (
//                       <div className="shrink-0 w-20 h-16 bg-[#4A6FA5] flex items-center justify-center text-white font-bold text-xl rounded">
//                         {item.badge}
//                       </div>
//                     )}

//                     <div className="flex-1 min-w-0">
//                       <p className="text-sm md:text-sm font-bold text-gray-800 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
//                         {item.title}
//                       </p>
//                       <span className="text-xs text-gray-500 mt-1 block">
//                         {item.timestamp}
//                       </span>
//                     </div>
//                   </Link>
//                 </div>
//               ))}
//             </div>

//             {/* Left Fade */}
//             <div className="absolute left-0 top-0 h-full w-16 pointer-events-none bg-linear-to-r from-[#EEF2F3] to-transparent"></div>

//             {/* Right Fade */}
//             <div className="absolute right-0 top-0 h-full w-16 pointer-events-none bg-linear-to-l from-[#EEF2F3] to-transparent"></div>
//           </div>


//           {/* Navigation Arrows */}
//           <div className="shrink-0 flex items-center gap-2">
//             <button
//               onClick={scrollPrev}
//               className="w-6 h-6 rounded-full bg-gray-700 hover:bg-gray-800 text-white flex items-center justify-center transition-colors shadow-md"
//               aria-label="Previous news"
//             >
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//               </svg>
//             </button>
//             <button
//               onClick={scrollNext}
//               className="w-6 h-6 rounded-full bg-gray-700 hover:bg-gray-800 text-white flex items-center justify-center transition-colors shadow-md"
//               aria-label="Next news"
//             >
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default NewsTicker



// 'use client'

// import React, { useCallback } from 'react'
// import Link from 'next/link'
// import Image from 'next/image'
// import useEmblaCarousel from 'embla-carousel-react'
// import Autoplay from 'embla-carousel-autoplay'

// interface NewsItem {
//   id: number
//   title: string
//   timestamp: string
//   url: string
//   image?: string   // <-- Updated
// }

// interface NewsTickerProps {
//   news?: NewsItem[]
//   label?: string
//   autoplayDelay?: number
//   backgroundColor?: string
// }

// const NewsTicker: React.FC<NewsTickerProps> = ({
//   news,
//   label = 'TOP NEWS',
//   autoplayDelay = 4000,
// }) => {
//   // Default news data
//   const defaultNews: NewsItem[] = [
//     {
//       id: 1,
//       title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
//       timestamp: 'Just now',
//       url: '/news/apollo-stanford-2025',
//       image: '/images/news1.jpg'
//     },
//     {
//       id: 2,
//       title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
//       timestamp: 'Just now',
//       url: '/news/apollo-stanford-2025-2',
//       image: '/images/news2.jpg'
//     },
//     {
//       id: 3,
//       title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
//       timestamp: 'Just now',
//       url: '/news/apollo-stanford-2025-3',
//       image: '/images/news3.jpg'
//     },
//     {
//       id: 4,
//       title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
//       timestamp: 'Just now',
//       url: '/news/apollo-stanford-2025-4',
//       image: '/images/news4.jpg'
//     },
//     {
//       id: 5,
//       title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
//       timestamp: 'Just now',
//       url: '/news/apollo-stanford-2025-5',
//       image: '/images/news5.jpg'
//     }
//   ]

//   const newsData = news || defaultNews

//   const [emblaRef, emblaApi] = useEmblaCarousel(
//     {
//       loop: true,
//       align: 'start',
//       slidesToScroll: 1,
//       dragFree: false
//     },
//     [Autoplay({ delay: autoplayDelay, stopOnInteraction: false })]
//   )

//   const scrollPrev = useCallback(() => {
//     if (emblaApi) emblaApi.scrollPrev()
//   }, [emblaApi])

//   const scrollNext = useCallback(() => {
//     if (emblaApi) emblaApi.scrollNext()
//   }, [emblaApi])

//   return (
//     <section className={`py-4 bg-[#EEF2F3]`}>
//       <div className="container mx-auto px-12">
//         <div className="flex items-center gap-8">

//           {/* Label */}
//           <div className="shrink-0">
//             <h3 className="text-lg md:text-xl font-bold text-gray-800 whitespace-nowrap">
//               {label}
//             </h3>
//           </div>

//           {/* News Carousel */}
//           <div className="flex-1 overflow-hidden relative" ref={emblaRef}>
//             <div className="flex">
//               {newsData.map((item) => (
//                 <div
//                   key={item.id}
//                   className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4"
//                 >
//                   <Link
//                     href={item.url}
//                     className="flex items-center gap-3 group"
//                   >

//                     {/* Image instead of badge */}
//                     {item.image && (
//                       <div className="shrink-0 w-20 h-16 rounded overflow-hidden bg-gray-200">
//                         <Image
//                           src={item.image}
//                           alt={item.title}
//                           width={80}
//                           height={64}
//                           className="w-full h-full object-cover"
//                         />
//                       </div>
//                     )}

//                     {/* Content */}
//                     <div className="flex-1 min-w-0">
//                       <p className="text-sm md:text-sm font-bold text-gray-800 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
//                         {item.title}
//                       </p>
//                       <span className="text-xs text-gray-500 mt-1 block">
//                         {item.timestamp}
//                       </span>
//                     </div>
//                   </Link>
//                 </div>
//               ))}
//             </div>

//             {/* Left Fade */}
//             <div className="absolute left-0 top-0 h-full w-16 pointer-events-none bg-linear-to-r from-[#EEF2F3] to-transparent"></div>

//             {/* Right Fade */}
//             <div className="absolute right-0 top-0 h-full w-16 pointer-events-none bg-linear-to-l from-[#EEF2F3] to-transparent"></div>
//           </div>

//           {/* Navigation Arrows */}
//           <div className="shrink-0 flex items-center gap-2">
//             <button
//               onClick={scrollPrev}
//               className="w-6 h-6 rounded-full bg-gray-700 hover:bg-gray-800 text-white flex items-center justify-center transition-colors shadow-md"
//               aria-label="Previous news"
//             >
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//               </svg>
//             </button>

//             <button
//               onClick={scrollNext}
//               className="w-6 h-6 rounded-full bg-gray-700 hover:bg-gray-800 text-white flex items-center justify-center transition-colors shadow-md"
//               aria-label="Next news"
//             >
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//               </svg>
//             </button>
//           </div>

//         </div>
//       </div>
//     </section>
//   )
// }

// export default NewsTicker



'use client'

import React, { useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

interface NewsItem {
  id: number
  title: string
  timestamp: string
  url: string
  image?: string
}

interface NewsTickerProps {
  news?: NewsItem[]
  label?: string
  autoplayDelay?: number
  backgroundColor?: string
}

const NewsTicker: React.FC<NewsTickerProps> = ({
  news,
  label = 'TOP NEWS',
  autoplayDelay = 4000,
}) => {
  // Default news data
  const defaultNews: NewsItem[] = [
    {
      id: 1,
      title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
      timestamp: 'Just now',
      url: '/news/apollo-stanford-2025',
      image: '/images/news1.jpg'
    },
    {
      id: 2,
      title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
      timestamp: 'Just now',
      url: '/news/apollo-stanford-2025-2',
      image: '/images/news2.jpg'
    },
    {
      id: 3,
      title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
      timestamp: 'Just now',
      url: '/news/apollo-stanford-2025-3',
      image: '/images/news3.jpg'
    },
    {
      id: 4,
      title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
      timestamp: 'Just now',
      url: '/news/apollo-stanford-2025-4',
      image: '/images/news4.jpg'
    },
    {
      id: 5,
      title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
      timestamp: 'Just now',
      url: '/news/apollo-stanford-2025-5',
      image: '/images/news5.jpg'
    }
  ]

  const newsData = news || defaultNews

  // Separate Embla instance for Mobile/Tablet
  const [mobileEmblaRef, mobileEmblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      slidesToScroll: 1,
      dragFree: false
    },
    [Autoplay({ delay: autoplayDelay, stopOnInteraction: false })]
  )

  // Separate Embla instance for Desktop
  const [desktopEmblaRef, desktopEmblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      slidesToScroll: 1,
      dragFree: false
    },
    [Autoplay({ delay: autoplayDelay, stopOnInteraction: false })]
  )

  // Mobile scroll handlers
  const scrollPrevMobile = useCallback(() => {
    if (mobileEmblaApi) mobileEmblaApi.scrollPrev()
  }, [mobileEmblaApi])

  const scrollNextMobile = useCallback(() => {
    if (mobileEmblaApi) mobileEmblaApi.scrollNext()
  }, [mobileEmblaApi])

  // Desktop scroll handlers
  const scrollPrevDesktop = useCallback(() => {
    if (desktopEmblaApi) desktopEmblaApi.scrollPrev()
  }, [desktopEmblaApi])

  const scrollNextDesktop = useCallback(() => {
    if (desktopEmblaApi) desktopEmblaApi.scrollNext()
  }, [desktopEmblaApi])

  return (
    <section className="py-4 bg-[#EEF2F3]">
      <div className="container mx-auto px-4 md:px-8 lg:px-12" style={{ fontFamily: "var(--font-ibm)" }}>

        {/* Mobile & Tablet Layout */}
        <div className="lg:hidden">
          {/* TOP NEWS Header - Centered */}
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 text-center mb-4">
            {label}
          </h3>

          {/* Carousel with Navigation */}
          <div className="relative">
            {/* Left Arrow */}
            <button
              onClick={scrollPrevMobile}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-5 h-5 md:w-9 md:h-9 rounded-full bg-gray-700 hover:bg-gray-800 text-white flex items-center justify-center transition-colors shadow-lg"
              aria-label="Previous news"
            >
              <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Right Arrow */}
            <button
              onClick={scrollNextMobile}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-5 h-5 md:w-9 md:h-9 rounded-full bg-gray-700 hover:bg-gray-800 text-white flex items-center justify-center transition-colors shadow-lg"
              aria-label="Next news"
            >
              <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Carousel Container - Mobile */}
            <div className="relative mx-8 md:mx-10">
              <div className="overflow-hidden" ref={mobileEmblaRef}>
                <div className="flex">
                  {newsData.map((item) => (
                    <div
                      key={`mobile-${item.id}`}
                      className="flex-[0_0_85%] min-w-0 md:flex-[0_0_45%] pl-3 md:pl-4"
                    >
                      <Link
                        href={item.url}
                        className="flex items-center gap-3 group bg-transparent"
                      >
                        {/* Image */}
                        {item.image && (
                          <div className="shrink-0 w-16 h-14 md:w-20 md:h-16 rounded overflow-hidden bg-gray-200">
                            <Image
                              src={item.image}
                              alt={item.title}
                              width={80}
                              height={64}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm md:text-base font-bold text-gray-800 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
                            {item.title}
                          </p>
                          <span className="text-xs text-gray-500 mt-1 block">
                            {item.timestamp}
                          </span>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Left Fade */}
              <div 
                className="absolute left-0 top-0 h-full w-8 md:w-12 pointer-events-none z-10"
                style={{ background: 'linear-gradient(to right, #EEF2F3, transparent)' }}
              />

              {/* Right Fade */}
              <div 
                className="absolute right-0 top-0 h-full w-8 md:w-12 pointer-events-none z-10"
                style={{ background: 'linear-gradient(to left, #EEF2F3, transparent)' }}
              />
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <div className="flex items-center gap-8">
            {/* Label */}
            <div className="shrink-0">
              <h3 className="text-lg md:text-xl font-bold text-gray-800 whitespace-nowrap">
                {label}
              </h3>
            </div>

            {/* News Carousel - Desktop */}
            <div className="flex-1 relative">
              <div className="overflow-hidden" ref={desktopEmblaRef}>
                <div className="flex">
                  {newsData.map((item) => (
                    <div
                      key={`desktop-${item.id}`}
                      className="flex-[0_0_33.333%] min-w-0 pl-4"
                    >
                      <Link
                        href={item.url}
                        className="flex items-center gap-3 group"
                      >
                        {/* Image */}
                        {item.image && (
                          <div className="shrink-0 w-20 h-16 rounded overflow-hidden bg-gray-200">
                            <Image
                              src={item.image}
                              alt={item.title}
                              width={80}
                              height={64}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-gray-800 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
                            {item.title}
                          </p>
                          <span className="text-xs text-gray-500 mt-1 block">
                            {item.timestamp}
                          </span>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Left Fade */}
              <div 
                className="absolute left-0 top-0 h-full w-16 pointer-events-none"
                style={{ background: 'linear-gradient(to right, #EEF2F3, transparent)' }}
              />

              {/* Right Fade */}
              <div 
                className="absolute right-0 top-0 h-full w-16 pointer-events-none"
                style={{ background: 'linear-gradient(to left, #EEF2F3, transparent)' }}
              />
            </div>

            {/* Navigation Arrows */}
            <div className="shrink-0 flex items-center gap-2">
              <button
                onClick={scrollPrevDesktop}
                className="w-6 h-6 rounded-full bg-gray-700 hover:bg-gray-800 text-white flex items-center justify-center transition-colors shadow-md"
                aria-label="Previous news"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={scrollNextDesktop}
                className="w-6 h-6 rounded-full bg-gray-700 hover:bg-gray-800 text-white flex items-center justify-center transition-colors shadow-md"
                aria-label="Next news"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default NewsTicker