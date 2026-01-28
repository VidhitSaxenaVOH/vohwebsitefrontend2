// import Heading from '@/app/components/heading'
// import React from 'react'

// const Podcast = () => {
//   return (
//     <Heading/>
//   )
// }

// export default Podcast


// 'use client'

// import Heading from '@/app/components/heading'
// import React, { useState, useEffect, useCallback } from 'react'
// import Image from 'next/image'
// import Link from 'next/link'

// interface PodcastEpisode {
//   id: number
//   title: string
//   date: string
//   image: string
//   url: string
// }

// const Podcast = () => {
//   const [activeIndex, setActiveIndex] = useState(0)

//   // Podcast episodes data
//   const episodes: PodcastEpisode[] = [
//     {
//       id: 1,
//       title: 'Pioneering the IVF Revolution in India',
//       date: '22 June, 2025',
//       image: '/images/podcast/ivf-revolution.jpg',
//       url: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1763629882110%3A0.6259068151072094.png'
//     },
//     {
//       id: 2,
//       title: 'Episode 3 Featuring: Dr. Sanjeev Singh, Medical Director, Amrita Institute of Medical Sciences',
//       date: '22 June, 2025',
//       image: '/images/podcast/dr-sanjeev-singh.jpg',
//       url: '/podcast.png'
//     },
//     {
//       id: 3,
//       title: 'Management Diaries: Lessons and Pivots',
//       date: '22 June, 2025',
//       image: '/images/podcast/management-diaries.jpg',
//       url: '/podcast/management-diaries'
//     },
//     {
//       id: 4,
//       title: 'Healthcare Innovation Summit 2025',
//       date: '22 June, 2025',
//       image: '/images/podcast/healthcare-summit.jpg',
//       url: '/podcast/healthcare-summit'
//     },
//     {
//       id: 5,
//       title: 'Future of Telemedicine',
//       date: '22 June, 2025',
//       image: '/images/podcast/telemedicine.jpg',
//       url: '/podcast/telemedicine'
//     }
//   ]

//   // Auto-change carousel
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActiveIndex((prev) => (prev + 1) % episodes.length)
//     }, 4000)

//     return () => clearInterval(interval)
//   }, [episodes.length])

//   const goToSlide = (index: number) => {
//     setActiveIndex(index)
//   }

//   const goToPrevious = () => {
//     setActiveIndex((prev) => (prev - 1 + episodes.length) % episodes.length)
//   }

//   const goToNext = () => {
//     setActiveIndex((prev) => (prev + 1) % episodes.length)
//   }

//   // Get visible slides (previous, current, next)
//   const getPreviousIndex = () => (activeIndex - 1 + episodes.length) % episodes.length
//   const getNextIndex = () => (activeIndex + 1) % episodes.length

//   return (
//     <section className='bg-[#EBF2F3]'>
//       <div className="py-4 md:py-6 md:pt-0 bg-white rounded-[40px]">
//         <div className="container mx-auto px-4">
//           <Heading
//             title="PODCAST"
//             linkText="ALL PODCAST"
//             linkHref="/podcast"
//           />

//           <div className="mt-0">
//             {/* Carousel Container */}
//             <div className="relative h-[400px] md:h-[400px] flex items-center justify-center mb-0">
//               {/* Previous Slide (Left) */}
//               <div
//                 className="absolute left-0 md:left-[10%] cursor-pointer transition-all duration-500 transform hover:scale-105 z-10"
//                 onClick={goToPrevious}
//                 style={{
//                   transform: 'perspective(1000px) rotateY(25deg) scale(1.05)',
//                   opacity: 0.6
//                 }}
//               >
//                 <div className="relative w-48 md:w-64 h-64 md:h-80 rounded-2xl overflow-hidden shadow-2xl">
//                   <Image
//                     src={episodes[getPreviousIndex()].image}
//                     alt={episodes[getPreviousIndex()].title}
//                     fill
//                     className="object-cover"
//                   />
//                 </div>
//               </div>

//               {/* Active Slide (Center) */}
//               <div
//                 className="relative z-20 transition-all duration-500"
//               >
//                 <div className="relative w-64 md:w-xl h-80 md:h-[350px] rounded-2xl overflow-hidden shadow-2xl">
//                   <Image
//                     src={episodes[activeIndex].image}
//                     alt={episodes[activeIndex].title}
//                     fill
//                     className="object-cover"
//                     priority
//                   />
//                 </div>
//               </div>

//               {/* Next Slide (Right) */}
//               <div
//                 className="absolute right-0 md:right-[10%] cursor-pointer transition-all duration-500 transform hover:scale-105 z-10"
//                 onClick={goToNext}
//                 style={{
//                   transform: 'perspective(1000px) rotateY(-25deg) scale(1.05)',
//                   opacity: 0.6
//                 }}
//               >
//                 <div className="relative w-48 md:w-64 h-64 md:h-80 rounded-2xl overflow-hidden shadow-2xl">
//                   <Image
//                     src={episodes[getNextIndex()].image}
//                     alt={episodes[getNextIndex()].title}
//                     fill
//                     className="object-cover"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Dots Indicator */}
//             <div className="flex justify-center gap-2 mb-6">
//               {episodes.map((_, index) => (
//                 <button
//                   key={index}
//                   onClick={() => goToSlide(index)}
//                   className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === activeIndex
//                     ? 'bg-gray-800 w-8'
//                     : 'bg-gray-300 hover:bg-gray-400'
//                     }`}
//                   aria-label={`Go to slide ${index + 1}`}
//                 />
//               ))}
//             </div>

//             {/* Episode Info Card */}
//             <div className="max-w-4xl mx-auto">
//               <div className="bg-linear-to-r from-[#00A7B5] to-[#00BCC9] rounded-3xl px-6 py-4 shadow-lg transition-all duration-500">
//                 <div className="flex flex-col md:flex-row items-center justify-between gap-4">
//                   <div className="flex-1 text-white">
//                     <h3 className="text-lg md:text-xl font-bold mb-2">
//                       {episodes[activeIndex].title}
//                     </h3>
//                     <p className="text-sm text-white/90">
//                       {episodes[activeIndex].date}
//                     </p>
//                   </div>
//                   <Link
//                     href={episodes[activeIndex].url}
//                     className="inline-flex items-center gap-3 px-6 py-3 bg-tranparent text-white font-bold rounded-none"
//                   >
//                     WATCH NOW
//                     <svg
//                       className="w-5 h-5"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M5 12h14m-7-7l7 7-7 7"
//                       />
//                     </svg>
//                   </Link>

//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Podcast



// 'use client'

// import Heading from '@/app/components/heading'
// import React, { useState, useEffect } from 'react'
// import Image from 'next/image'
// import Link from 'next/link'

// interface PodcastEpisode {
//   id: number
//   title: string
//   date: string
//   image: string
//   url: string
// }

// const Podcast = () => {
//   const [activeIndex, setActiveIndex] = useState(0)

//   // Podcast episodes data
//   const episodes: PodcastEpisode[] = [
//     {
//       id: 1,
//       title: 'Pioneering the IVF Revolution in India',
//       date: '22 June, 2025',
//       image: '/poadcast1.png',
//       url: '/podcast/ivf-revolution'
//     },
//     {
//       id: 2,
//       title: 'Episode 3 Featuring: Dr. Sanjeev Singh, Medical Director, Amrita Institute of Medical Sciences',
//       date: '22 June, 2025',
//       image: '/poadcast1.png',
//       url: '/podcast/dr-sanjeev-singh'
//     },
//     {
//       id: 3,
//       title: 'Management Diaries: Lessons and Pivots',
//       date: '22 June, 2025',
//       image: '/poadcast1.png',
//       url: '/podcast/management-diaries'
//     },
//     {
//       id: 4,
//       title: 'Healthcare Innovation Summit 2025',
//       date: '22 June, 2025',
//       image: '/poadcast1.png',
//       url: '/podcast/healthcare-summit'
//     },
//     {
//       id: 5,
//       title: 'Future of Telemedicine',
//       date: '22 June, 2025',
//       image: '/poadcast1.png',
//       url: '/podcast/telemedicine'
//     }
//   ]

//   // Auto-change carousel
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActiveIndex((prev) => (prev + 1) % episodes.length)
//     }, 4000)

//     return () => clearInterval(interval)
//   }, [episodes.length])

//   const goToSlide = (index: number) => {
//     setActiveIndex(index)
//   }

//   const goToPrevious = () => {
//     setActiveIndex((prev) => (prev - 1 + episodes.length) % episodes.length)
//   }

//   const goToNext = () => {
//     setActiveIndex((prev) => (prev + 1) % episodes.length)
//   }

//   // Get visible slides indices
//   const getPreviousIndex = () => (activeIndex - 1 + episodes.length) % episodes.length
//   const getNextIndex = () => (activeIndex + 1) % episodes.length

//   // Format date for mobile display
//   const formatDateMobile = (dateStr: string) => {
//     const parts = dateStr.split(' ')
//     return {
//       day: parts[0],
//       monthYear: parts.slice(1).join(' ')
//     }
//   }

//   const activeDateFormatted = formatDateMobile(episodes[activeIndex].date)

//   return (
//     <section className='bg-[#EBF2F3]'>
//       <div className="py-4 md:py-6 md:pt-0 bg-white rounded-[20px] sm:rounded-[40px]">
//         <div className="container mx-auto px-4">
//           {/* Heading */}
//           <Heading
//             title="PODCAST"
//             linkText="EXPLORE ALL"
//             linkHref="/Podcast"
//           />

//           <div className="mt-0" style={{ fontFamily: "var(--font-ibm)" }}>

//             {/* Mobile Carousel */}
//             <div className="lg:hidden">
//               {/* 3D Carousel Container */}
//               <div className="relative h-[280px] sm:h-80 md:h-[360px] flex items-center justify-center mb-4 overflow-hidden">

//                 {/* Previous Slide (Left) */}
//                 <div
//                   className="absolute left-0 sm:left-[5%] cursor-pointer transition-all duration-500 z-10"
//                   onClick={goToPrevious}
//                   style={{
//                     transform: 'perspective(1000px) rotateY(35deg) translateX(-20px) scale(0.75)',
//                     opacity: 0.9
//                   }}
//                 >
//                   <div className="relative w-28 sm:w-36 md:w-44 h-36 sm:h-44 md:h-56 rounded-xl overflow-hidden shadow-sm">
//                     <Image
//                       src={episodes[getPreviousIndex()].image}
//                       alt={episodes[getPreviousIndex()].title}
//                       fill
//                       className="object-cover"
//                     />
//                   </div>
//                 </div>

//                 {/* Active Slide (Center) */}
//                 <div className="relative z-20 transition-all duration-500">
//                   <div className="relative w-56 sm:w-56 md:w-72 h-56 sm:h-72 md:h-80 rounded-2xl overflow-hidden shadow-sm ring-2 ring-white/50">
//                     <Image
//                       src={episodes[activeIndex].image}
//                       alt={episodes[activeIndex].title}
//                       fill
//                       className="object-cover"
//                       priority
//                     />
//                   </div>
//                 </div>

//                 {/* Next Slide (Right) */}
//                 <div
//                   className="absolute right-0 sm:right-[5%] cursor-pointer transition-all duration-500 z-10"
//                   onClick={goToNext}
//                   style={{
//                     transform: 'perspective(1000px) rotateY(-35deg) translateX(20px) scale(0.75)',
//                     opacity: 0.7
//                   }}
//                 >
//                   <div className="relative w-28 sm:w-36 md:w-44 h-36 sm:h-44 md:h-56 rounded-xl overflow-hidden shadow-xl">
//                     <Image
//                       src={episodes[getNextIndex()].image}
//                       alt={episodes[getNextIndex()].title}
//                       fill
//                       className="object-cover"
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Mobile Episode Info Card */}
//               <div className="mx-2 sm:mx-4">
//                 <div className="bg-linear-to-r from-[#00A7B5] to-[#00BCC9] rounded-2xl sm:rounded-3xl px-3 sm:px-4 py-3 sm:py-4 shadow-lg">
//                   <div className="flex items-center gap-3 sm:gap-4">
//                     {/* Date - Left */}
//                     <div className="shrink-0 text-white text-center border-r border-white/30 pr-3 sm:pr-4">
//                       <div className="text-lg sm:text-xl font-bold leading-tight">{activeDateFormatted.day}</div>
//                       <div className="text-[10px] sm:text-xs text-white/90 leading-tight">{activeDateFormatted.monthYear}</div>
//                     </div>

//                     {/* Title - Center */}
//                     <div className="flex-1 min-w-0">
//                       <h3 className="text-xs sm:text-sm font-semibold text-white line-clamp-3 leading-snug">
//                         {episodes[activeIndex].title}
//                       </h3>
//                     </div>

//                     {/* Watch Now - Right */}
//                     <Link
//                       href={episodes[activeIndex].url}
//                       className="shrink-0 flex items-center gap-1 sm:gap-2 text-white font-bold text-[10px] sm:text-xs whitespace-nowrap"
//                     >
//                       <span className="hidden sm:inline">WATCH NOW</span>
//                       <span className="sm:hidden">WATCH NOW</span>
//                       <svg
//                         className="w-4 h-4 sm:w-5 sm:h-5"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M5 12h14m-7-7l7 7-7 7"
//                         />
//                       </svg>
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Desktop Carousel */}
//             <div className="hidden lg:block">
//               {/* Carousel Container */}
//               <div className="relative h-[400px] flex items-center justify-center mb-0">
//                 {/* Previous Slide (Left) */}
//                 <div
//                   className="absolute left-[10%] cursor-pointer transition-all duration-500 transform hover:scale-105 z-10"
//                   onClick={goToPrevious}
//                   style={{
//                     transform: 'perspective(1000px) rotateY(25deg) scale(1.05)',
//                     opacity: 0.6
//                   }}
//                 >
//                   <div className="relative w-64 h-80 rounded-2xl overflow-hidden shadow-2xl">
//                     <Image
//                       src={episodes[getPreviousIndex()].image}
//                       alt={episodes[getPreviousIndex()].title}
//                       fill
//                       className="object-cover"
//                     />
//                   </div>
//                 </div>

//                 {/* Active Slide (Center) */}
//                 <div className="relative z-20 transition-all duration-500">
//                   <div className="relative w-xl h-[350px] rounded-2xl overflow-hidden shadow-2xl">
//                     <Image
//                       src={episodes[activeIndex].image}
//                       alt={episodes[activeIndex].title}
//                       fill
//                       className="object-cover"
//                       priority
//                     />
//                   </div>
//                 </div>

//                 {/* Next Slide (Right) */}
//                 <div
//                   className="absolute right-[10%] cursor-pointer transition-all duration-500 transform hover:scale-105 z-10"
//                   onClick={goToNext}
//                   style={{
//                     transform: 'perspective(1000px) rotateY(-25deg) scale(1.05)',
//                     opacity: 0.6
//                   }}
//                 >
//                   <div className="relative w-64 h-80 rounded-2xl overflow-hidden shadow-2xl">
//                     <Image
//                       src={episodes[getNextIndex()].image}
//                       alt={episodes[getNextIndex()].title}
//                       fill
//                       className="object-cover"
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Dots Indicator */}
//               <div className="flex justify-center gap-2 mb-6">
//                 {episodes.map((_, index) => (
//                   <button
//                     key={index}
//                     onClick={() => goToSlide(index)}
//                     className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
//                       index === activeIndex
//                         ? 'bg-gray-800 w-8'
//                         : 'bg-gray-300 hover:bg-gray-400'
//                     }`}
//                     aria-label={`Go to slide ${index + 1}`}
//                   />
//                 ))}
//               </div>

//               {/* Desktop Episode Info Card */}
//               <div className="max-w-4xl mx-auto">
//                 <div className="bg-linear-to-r from-[#00A7B5] to-[#00BCC9] rounded-3xl px-6 py-4 shadow-lg transition-all duration-500">
//                   <div className="flex flex-row items-center justify-between gap-4">
//                     <div className="flex-1 text-white">
//                       <h3 className="text-xl font-bold mb-2">
//                         {episodes[activeIndex].title}
//                       </h3>
//                       <p className="text-sm text-white/90">
//                         {episodes[activeIndex].date}
//                       </p>
//                     </div>
//                     <Link
//                       href={episodes[activeIndex].url}
//                       className="inline-flex items-center gap-3 px-6 py-3 bg-transparent text-white font-bold"
//                     >
//                       WATCH NOW
//                       <svg
//                         className="w-5 h-5"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M5 12h14m-7-7l7 7-7 7"
//                         />
//                       </svg>
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Podcast


'use client'

import Heading from '@/app/components/heading'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface PodcastEpisode {
  id: number
  title: string
  date: string
  image: string
  url: string
}

const Podcast = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  // Podcast episodes data
  const episodes: PodcastEpisode[] = [
    {
      id: 1,
      title: 'Pioneering the IVF Revolution in India',
      date: '22 June, 2025',
      image: '/podcast1.jpg',
      url: '/Podcast/ivf-revolution'
    },
    {
      id: 2,
      title: 'Episode 3 Featuring: Dr. Sanjeev Singh, Medical Director, Amrita Institute of Medical Sciences',
      date: '22 June, 2025',
      image: '/podcast2.jpg',
      url: '/Podcast/dr-sanjeev-singh'
    },
    {
      id: 3,
      title: 'Management Diaries: Lessons and Pivots',
      date: '22 June, 2025',
      image: '/podcast1.jpg',
      url: '/Podcast/management-diaries'
    },
    {
      id: 4,
      title: 'Healthcare Innovation Summit 2025',
      date: '22 June, 2025',
      image: '/podcast2.jpg',
      url: '/Podcast/healthcare-summit'
    },
    {
      id: 5,
      title: 'Future of Telemedicine',
      date: '22 June, 2025',
      image: '/podcast1.jpg',
      url: '/Podcast/telemedicine'
    }
  ]

  // Auto-change carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % episodes.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [episodes.length])

  const goToSlide = (index: number) => {
    setActiveIndex(index)
  }

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev - 1 + episodes.length) % episodes.length)
  }

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % episodes.length)
  }

  // Get visible slides indices
  const getPreviousIndex = () => (activeIndex - 1 + episodes.length) % episodes.length
  const getNextIndex = () => (activeIndex + 1) % episodes.length

  // Format date for mobile display
  const formatDateMobile = (dateStr: string) => {
    const parts = dateStr.split(' ')
    return {
      day: parts[0],
      monthYear: parts.slice(1).join(' ')
    }
  }

  const activeDateFormatted = formatDateMobile(episodes[activeIndex].date)

  return (
    <section className=''>
      <div className="py-4 md:py-6 md:pt-4 bg-white">
        {/* Heading */}
        <Heading
          title="PODCAST"
          linkText="EXPLORE ALL"
          linkHref="/Podcast"
        />
        <div className="container mx-auto px-6">

          <div className="mt-0" style={{ fontFamily: "var(--font-ibm)" }}>



            {/* Mobile Carousel */}
            <div className="lg:hidden w-full">
              {/* 3D Carousel Container */}
              <div className="relative h-[280px] sm:h-80 md:h-[360px] flex items-center justify-center mb-4">

                {/* Previous Slide (Left) */}
                <div
                  className="absolute -left-8 cursor-pointer transition-all duration-500 z-10"
                  onClick={goToPrevious}
                  style={{
                    transform: 'perspective(1000px) rotateY(35deg) scale(0.75)',
                    transformOrigin: 'left center',
                    opacity: 1
                  }}
                >
                  <div className="relative w-28 sm:w-36 md:w-44 h-40 sm:h-44 md:h-56 rounded-xl overflow-hidden shadow-sm aspect-video">
                    <Image
                      src={episodes[getPreviousIndex()].image}
                      alt={episodes[getPreviousIndex()].title}
                      fill
                      quality={100}
                      className=""
                    />
                  </div>
                </div>

                {/* Active Slide (Center) */}
                <div className="relative z-20 transition-all duration-500">
                  <div className="relative w-72 sm:w-56 md:w-72 h-56 sm:h-72 md:h-80 rounded-2xl overflow-hidden shadow-sm ring-2 ring-white/50 aspect-video">
                    <Image
                      src={episodes[activeIndex].image}
                      alt={episodes[activeIndex].title}
                      fill
                      quality={100}
                      className=""
                      priority
                    />
                  </div>
                </div>

                {/* Next Slide (Right) */}
                <div
                  className="absolute -right-8 cursor-pointer transition-all duration-500 z-10"
                  onClick={goToNext}
                  style={{
                    transform: 'perspective(1000px) rotateY(-35deg) scale(0.75)',
                    transformOrigin: 'right center',
                    opacity: 1,
                  }}
                >
                  <div className="relative w-28 sm:w-36 md:w-44 h-40 sm:h-44 md:h-56 rounded-xl overflow-hidden shadow-xl aspect-video">
                    <Image
                      src={episodes[getNextIndex()].image}
                      alt={episodes[getNextIndex()].title}
                      fill
                      quality={100}
                      className=""
                    />
                  </div>
                </div>
              </div>

              {/* Mobile Episode Info Card */}
              <div className="mx-2 sm:mx-4">
                <div className="bg-linear-to-r from-[#00A7B5] to-[#00BCC9] rounded-2xl sm:rounded-3xl px-3 sm:px-4 py-3 sm:py-4 shadow-lg">
                  <div className="flex items-center gap-3 sm:gap-4">
                    {/* Date - Left */}
                    <div className="shrink-0 text-white text-center border-r border-white/30 pr-3 sm:pr-4">
                      <div className="text-lg sm:text-xl font-bold leading-tight">{activeDateFormatted.day}</div>
                      <div className="text-[10px] sm:text-xs text-white/90 leading-tight">{activeDateFormatted.monthYear}</div>
                    </div>

                    {/* Title - Center */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs sm:text-sm font-semibold text-white line-clamp-3 leading-snug">
                        {episodes[activeIndex].title}
                      </h3>
                    </div>

                    {/* Watch Now - Right */}
                    <Link
                      href={episodes[activeIndex].url}
                      className="shrink-0 flex items-center gap-1 sm:gap-2 text-white font-bold text-[10px] sm:text-xs whitespace-nowrap"
                    >
                      <span className="hidden sm:inline">WATCH NOW</span>
                      <span className="sm:hidden">WATCH NOW</span>
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 12h14m-7-7l7 7-7 7"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Carousel */}
            <div className="hidden lg:block">
              {/* Carousel Container */}
              <div className="relative h-[400px] flex items-center justify-center mb-0">
                {/* Previous Slide (Left) */}
                <div
                  className="absolute left-[3%] cursor-pointer transition-all duration-500 transform hover:scale-105 z-10"
                  onClick={goToPrevious}
                  style={{
                    transform: 'perspective(1000px) rotateY(25deg) scale(1.05)',
                    opacity: 1
                  }}
                >
                  <div className="relative w-[400px] h-64 rounded-lg overflow-hidden shadow-2xl aspect-video">
                    <Image
                      src={episodes[getPreviousIndex()].image}
                      alt={episodes[getPreviousIndex()].title}
                      fill
                      quality={100}
                      className=""
                    />
                  </div>
                </div>

                {/* Active Slide (Center) */}
                <div className="relative z-20 transition-all duration-500">
                  <div className="relative w-xl h-[330px] rounded-lg overflow-hidden shadow-2xl aspect-video">
                    <Image
                      src={episodes[activeIndex].image}
                      alt={episodes[activeIndex].title}
                      fill
                      className=""
                      priority
                    />
                  </div>
                </div>

                {/* Next Slide (Right) */}
                <div
                  className="absolute right-[3%] cursor-pointer transition-all duration-500 transform hover:scale-105 z-10"
                  onClick={goToNext}
                  style={{
                    transform: 'perspective(1000px) rotateY(-25deg) scale(1.05)',
                    opacity: 1
                  }}
                >
                  <div className="relative w-[400px] h-64 rounded-lg overflow-hidden shadow-2xl aspect-video">
                    <Image
                      src={episodes[getNextIndex()].image}
                      alt={episodes[getNextIndex()].title}
                      fill
                      className=""
                    />
                  </div>
                </div>
              </div>

              {/* Dots Indicator */}
              <div className="flex justify-center gap-2 mb-6">
                {episodes.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === activeIndex
                      ? 'bg-gray-800 w-8'
                      : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Desktop Episode Info Card */}
              {/* <div className="max-w-4xl mx-auto">
                <div className="bg-linear-to-r from-[#00A7B5] to-[#00BCC9] rounded-3xl px-6 py-4 shadow-lg transition-all duration-500">
                  <div className="flex flex-row items-center justify-between gap-4">
                    <div className="flex-1 text-white">
                      <h3 className="text-xl font-bold mb-2">
                        {episodes[activeIndex].title}
                      </h3>
                      <p className="text-sm text-white/90">
                        {episodes[activeIndex].date}
                      </p>
                    </div>
                    <Link
                      href={episodes[activeIndex].url}
                      className="inline-flex items-center gap-3 px-6 py-3 bg-transparent text-white font-bold"
                    >
                      WATCH NOW
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 12h14m-7-7l7 7-7 7"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div> */}
              <div className="max-w-4xl mx-auto">
                <div className="bg-linear-to-r from-[#00A7B5] to-[#00BCC9] 
                  rounded-3xl px-6 py-2 shadow-lg 
                  transition-all duration-500 
                  h-28 flex items-center">

                  <div className="flex w-full items-center justify-between gap-4">

                    {/* Text Section */}
                    <div className="flex-1 text-white">
                      <h3 className="text-xl font-bold mb-1 line-clamp-2">
                        {episodes[activeIndex].title}
                      </h3>
                      <p className="text-sm text-white/90">
                        {episodes[activeIndex].date}
                      </p>
                    </div>

                    {/* Button */}
                    <Link
                      href={episodes[activeIndex].url}
                      className="inline-flex items-center gap-3 
                   px-6 py-3 
                   bg-transparent text-white font-bold 
                   whitespace-nowrap"
                    >
                      WATCH NOW
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 12h14m-7-7l7 7-7 7"
                        />
                      </svg>
                    </Link>

                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Podcast