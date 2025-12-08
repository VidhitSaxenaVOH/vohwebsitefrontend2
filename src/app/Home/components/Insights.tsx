// import Heading from '@/app/components/heading'
// import React from 'react'

// const Insights = () => {
//   return (
//     <>
//             <Heading
//                 title="INSIGHTS"
//                 linkText="ALL INSIGHTS"
//                 linkHref="/insights"
//             />
//         </>
//   )
// }

// export default Insights

// 'use client'

// import Heading from '@/app/components/heading'
// import React, { useCallback, useEffect } from 'react'
// import Image from 'next/image'
// import Link from 'next/link'
// import useEmblaCarousel from 'embla-carousel-react'
// import Autoplay from 'embla-carousel-autoplay'

// const Insights = () => {
//   // Sample insights data - replace with your actual data
//   const insights = [
//     {
//       id: 1,
//       image: '/images/insight-1.jpg', // Replace with actual image path
//       title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
//       description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
//       date: '06, Nov 2025',
//       author: 'Dr. Indu Khosla'
//     },
//     {
//       id: 2,
//       image: '/images/insight-2.jpg',
//       title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
//       description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
//       date: '06, Nov 2025',
//       author: 'Dr. Indu Khosla'
//     },
//     {
//       id: 3,
//       image: '/images/insight-3.jpg',
//       title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
//       description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
//       date: '06, Nov 2025',
//       author: 'Dr. Indu Khosla'
//     },
//     {
//       id: 4,
//       image: '/images/insight-4.jpg',
//       title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
//       description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
//       date: '06, Nov 2025',
//       author: 'Dr. Indu Khosla'
//     },
//     {
//       id: 5,
//       image: '/images/insight-5.jpg',
//       title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
//       description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
//       date: '06, Nov 2025',
//       author: 'Dr. Indu Khosla'
//     }
//   ]

//   const [emblaRef, emblaApi] = useEmblaCarousel(
//     { 
//       loop: true,
//       align: 'start',
//       slidesToScroll: 1
//     },
//     [Autoplay({ delay: 3000, stopOnInteraction: false })]
//   )

//   const scrollPrev = useCallback(() => {
//     if (emblaApi) emblaApi.scrollPrev()
//   }, [emblaApi])

//   const scrollNext = useCallback(() => {
//     if (emblaApi) emblaApi.scrollNext()
//   }, [emblaApi])

//   return (
//     <section className="py-8 md:py-0 md:pb-12 bg-[#ECF2F3]">
//         <Heading
//                 title="INSIGHTS"
//                 linkText="ALL INSIGHTS"
//                 linkHref="/insights"
//             />
//       <div className="container mx-auto px-4 max-w-7xl">
//         <div className="relative mt-8 flex items-center gap-4">
//           {/* Left Navigation Arrow */}
//           <button
//             onClick={scrollPrev}
//             className="shrink-0 w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-gray-700 transition-colors shadow-lg z-10"
//             aria-label="Previous slide"
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//             </svg>
//           </button>

//           {/* Carousel Container */}
//           <div className="flex-1 overflow-hidden" ref={emblaRef}>
//             <div className="flex gap-6">
//               {insights.map((insight) => (
//                 <div
//                   key={insight.id}
//                   className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_calc(50%-12px)] lg:flex-[0_0_calc(33.333%-16px)] xl:flex-[0_0_calc(25%-18px)]"
//                 >
//                   <Link href={`/insights/${insight.id}`} className="group block">
//                     <div className="bg-transparent  overflow-hidden transition-shadow duration-300">
//                       {/* Image */}
//                       <div className="rounded-lg shadow-md relative aspect-video overflow-hidden">
//                         <Image
//                           src={insight.image}
//                           alt={insight.title}
//                           fill
//                           className="object-cover transition-transform duration-300 group-hover:scale-105"
//                         />
//                       </div>

//                       {/* Content */}
//                       <div className="py-4">
//                         <div className="flex items-center gap-2 text-sm text-gray-600 mb-0">
//                           <span className="font-medium">Date</span>
//                           <span>{insight.date}</span>
//                         </div>
                        
//                         <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-3 group-hover:text-[#00A7B5] transition-colors">
//                           {insight.title}
//                         </h3>
                        
//                         <p className="text-sm text-gray-600 line-clamp-4">
//                           {insight.description}
//                         </p>
//                       </div>
//                     </div>
//                   </Link>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Right Navigation Arrow */}
//           <button
//             onClick={scrollNext}
//             className="shrink-0 w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-gray-700 transition-colors shadow-lg z-10"
//             aria-label="Next slide"
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//             </svg>
//           </button>
//         </div>

//         {/* See More Button */}
//         {/* <div className="flex justify-center mt-8">
//           <Link 
//             href="/insights"
//             className="px-8 py-3 bg-gray-800 text-white font-medium rounded-full hover:bg-gray-700 transition-colors"
//           >
//             See More
//           </Link>
//         </div> */}
//       </div>
//     </section>
//   )
// }

// export default Insights


'use client'

import Heading from '@/app/components/heading'
import React, { useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

const Insights = () => {
  // Sample insights data
  const insights = [
    {
      id: 1,
      image: '/insight1.png',
      title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
      description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
      date: '06, Nov 2025',
      author: 'Dr. Indu Khosla'
    },
    {
      id: 2,
      image: '/insight1.png',
      title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
      description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
      date: '06, Nov 2025',
      author: 'Dr. Indu Khosla'
    },
    {
      id: 3,
      image: '/insight1.png',
      title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
      description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
      date: '06, Nov 2025',
      author: 'Dr. Indu Khosla'
    },
    {
      id: 4,
      image: '/insight1.png',
      title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
      description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
      date: '06, Nov 2025',
      author: 'Dr. Indu Khosla'
    },
    {
      id: 5,
      image: '/insight1.png',
      title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
      description: 'Pneumonia continues to be a very serious respiratory infection that severely affects children around the world.',
      date: '06, Nov 2025',
      author: 'Dr. Indu Khosla'
    }
  ]

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true,
      align: 'start',
      slidesToScroll: 1
    },
    [Autoplay({ delay: 3000, stopOnInteraction: false })]
  )

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <section className="py-6 md:py-8 lg:py-0 lg:pb-12 bg-[#ECF2F3]">
      <Heading
        title="INSIGHTS"
        linkText="EXPLORE ALL"
        linkHref="/insights"
      />

      <div className="container mx-auto px-4 max-w-7xl" style={{ fontFamily: "var(--font-ibm)" }}>

        {/* Mobile & Tablet Layout - Grid */}
        <div className="lg:hidden">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 mt-4">
            {insights.slice(0, 4).map((insight) => (
              <Link 
                key={`mobile-${insight.id}`} 
                href={`/insights/${insight.id}`} 
                className="group block"
              >
                <div className="bg-transparent overflow-hidden">
                  {/* Image */}
                  <div className="rounded-lg shadow-md relative aspect-4/3 overflow-hidden bg-gray-100">
                    <Image
                      src={insight.image}
                      alt={insight.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="py-2 sm:py-3">
                    <div className="flex items-center gap-1 text-xs sm:text-xs text-gray-500 mb-1">
                      <span className="font-medium">Date</span>
                      <span>{insight.date}</span>
                    </div>
                    
                    <h3 className="text-sm sm:text-sm md:text-base font-bold text-gray-900 mb-1 sm:mb-2 line-clamp-3 group-hover:text-[#00A7B5] transition-colors leading-tight">
                      {insight.title}
                    </h3>
                    
                    <p className="text-xs sm:text-xs md:text-sm text-gray-600 line-clamp-3 sm:line-clamp-4 leading-snug">
                      {insight.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* See More Button - Mobile/Tablet Only */}
          <div className="flex justify-center mt-6 md:mt-8">
            <Link 
              href="/insights"
              className="px-8 sm:px-10 py-2.5 sm:py-3 bg-gray-800 text-white text-sm sm:text-base font-semibold rounded-full hover:bg-gray-700 transition-colors shadow-md"
            >
              See More
            </Link>
          </div>
        </div>

        {/* Desktop Layout - Carousel */}
        <div className="hidden lg:block">
          <div className="relative mt-8 flex items-center gap-4">
            {/* Left Navigation Arrow */}
            <button
              onClick={scrollPrev}
              className="shrink-0 w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-gray-700 transition-colors shadow-lg z-10"
              aria-label="Previous slide"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Carousel Container */}
            <div className="flex-1 overflow-hidden" ref={emblaRef}>
              <div className="flex gap-6">
                {insights.map((insight) => (
                  <div
                    key={`desktop-${insight.id}`}
                    className="flex-[0_0_calc(25%-18px)] min-w-0"
                  >
                    <Link href={`/insights/${insight.id}`} className="group block">
                      <div className="bg-transparent overflow-hidden transition-shadow duration-300">
                        {/* Image */}
                        <div className="rounded-lg shadow-md relative aspect-video overflow-hidden">
                          <Image
                            src={insight.image}
                            alt={insight.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>

                        {/* Content */}
                        <div className="py-4">
                          <div className="flex items-center gap-2 text-sm text-gray-600 mb-0">
                            <span className="font-medium">Date</span>
                            <span>{insight.date}</span>
                          </div>
                          
                          <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-3 group-hover:text-[#00A7B5] transition-colors">
                            {insight.title}
                          </h3>
                          
                          <p className="text-sm text-gray-600 line-clamp-4">
                            {insight.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Navigation Arrow */}
            <button
              onClick={scrollNext}
              className="shrink-0 w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-gray-700 transition-colors shadow-lg z-10"
              aria-label="Next slide"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Insights