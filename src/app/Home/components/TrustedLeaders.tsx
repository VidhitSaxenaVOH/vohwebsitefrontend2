// 'use client'

// import React from 'react'
// import Image from 'next/image'

// const TrustedLeaders = () => {
//   // Logo data - replace with your actual logo paths
//   const logos = [
//     { id: 1, src: '/img 05.png', alt: 'Narayana Health' },
//     { id: 2, src: '/img 05.png', alt: 'Network India' },
//     { id: 3, src: '/img 05.png', alt: 'Network India' },
//     { id: 4, src: '/img 05.png', alt: 'DY Patil University' },
//     { id: 5, src: '/img 05.png', alt: 'Apollo Hospitals' },
//     { id: 6, src: '/img 05.png', alt: 'SP Medifort' },
//   ]

//   return (
//     <section className='bg-[#EBF2F3]'>
//       <div className="py-6 md:py-6 bg-white overflow-hidden rounded-t-[40px]">
//       <div className="container max-w-6xl mx-auto px-4 text-center">
//         <h2 className="text-[#333333] text-[28px] sm:text-[36px] md:text-[44px] lg:text-[56px] font-extrabold tracking-tighter mb-12">
//           TRUSTED BY INDIAN LEADERS
//         </h2>

//         <div className="space-y-8  max-w-6xl mx-auto">
//           {/* First Row - Right to Left */}
//           <div className="relative px-8 md:px-16 overflow-hidden">
//             <div className="flex animate-scroll-rtl">
//               {/* First set of logos */}
//               {logos.map((logo) => (
//                 <div
//                   key={`row1-${logo.id}`}
//                   className="shrink-0 w-40 md:w-48 px-6 flex items-center justify-center"
//                 >
//                   <div className="relative w-full h-16 md:h-20  transition-all duration-300">
//                     <Image
//                       src={logo.src}
//                       alt={logo.alt}
//                       fill
//                       className="object-contain"
//                     />
//                   </div>
//                 </div>
//               ))}
//               {/* Duplicate set for seamless loop */}
//               {logos.map((logo) => (
//                 <div
//                   key={`row1-duplicate-${logo.id}`}
//                   className="shrink-0 w-40 md:w-48 px-6 flex items-center justify-center"
//                 >
//                   <div className="relative w-full h-16 md:h-20 transition-all duration-300">
//                     <Image
//                       src={logo.src}
//                       alt={logo.alt}
//                       fill
//                       className="object-contain"
//                     />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Second Row - Left to Right */}
//           <div className="relative px-8 md:px-16 overflow-hidden">
//             <div className="flex animate-scroll-ltr">
//               {/* First set of logos */}
//               {logos.map((logo) => (
//                 <div
//                   key={`row2-${logo.id}`}
//                   className="shrink-0 w-40 md:w-48 px-6 flex items-center justify-center"
//                 >
//                   <div className="relative w-full h-16 md:h-20 transition-all duration-300">
//                     <Image
//                       src={logo.src}
//                       alt={logo.alt}
//                       fill
//                       className="object-contain"
//                     />
//                   </div>
//                 </div>
//               ))}
//               {/* Duplicate set for seamless loop */}
//               {logos.map((logo) => (
//                 <div
//                   key={`row2-duplicate-${logo.id}`}
//                   className="shrink-0 w-40 md:w-48 px-6 flex items-center justify-center"
//                 >
//                   <div className="relative w-full h-16 md:h-20 transition-all duration-300">
//                     <Image
//                       src={logo.src}
//                       alt={logo.alt}
//                       fill
//                       className="object-contain"
//                     />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//     </section>
//   )
// }

// export default TrustedLeaders



'use client'

import React from 'react'
import Image from 'next/image'

const TrustedLeaders = () => {
  // Logo data - replace with your actual logo paths
  const logosRow1 = [
    { id: 1, src: '/img 05.png', alt: 'Narayana Health' },
    { id: 2, src: '/img 05.png', alt: 'Network India' },
    { id: 3, src: '/img 05.png', alt: 'UN Global Compact' },
    { id: 4, src: '/img 05.png', alt: 'DY PA University' },
  ]

  const logosRow2 = [
    { id: 5, src: '/img 05.png', alt: 'Global Compact Network India' },
    { id: 6, src: '/img 05.png', alt: 'DY Patil University' },
    { id: 7, src: '/img 05.png', alt: 'Apollo Hospitals' },
    { id: 8, src: '/img 05.png', alt: 'SP Medifort' },
  ]

  const allLogos = [...logosRow1, ...logosRow2]

  return (
    <section className='bg-[#EBF2F3]'>
      <div className="py-12 md:py-8 md:pb-0 bg-white overflow-hidden rounded-t-[20px] sm:rounded-t-[40px]">
        <div className="container max-w-6xl mx-auto px-4 text-center">
          {/* Heading */}
          <h2 className="text-[#333333] text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[56px] font-extrabold tracking-tight mb-6 md:mb-8 lg:mb-12" style={{ fontFamily: "var(--font-poppins)" }}>
            TRUSTED BY INDIAN LEADERS
          </h2>

          {/* Mobile & Tablet Layout - Edge to Edge Scrolling */}
          <div className="lg:hidden space-y-10 -mx-4">
            {/* First Row - Right to Left */}
            <div className="relative overflow-hidden">
              <div className="flex animate-scroll-rtl">
                {/* First set of logos */}
                {logosRow1.map((logo) => (
                  <div
                    key={`mobile-row1-${logo.id}`}
                    className="shrink-0 w-[25vw] sm:w-[20vw] md:w-[18vw] px-2 sm:px-3 flex items-center justify-center"
                  >
                    <div className="relative w-full h-12 sm:h-14 md:h-16">
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                ))}
                {/* Duplicate for seamless loop */}
                {logosRow1.map((logo) => (
                  <div
                    key={`mobile-row1-dup1-${logo.id}`}
                    className="shrink-0 w-[25vw] sm:w-[20vw] md:w-[18vw] px-2 sm:px-3 flex items-center justify-center"
                  >
                    <div className="relative w-full h-12 sm:h-14 md:h-16">
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                ))}
                {/* Third set for smoother loop */}
                {logosRow1.map((logo) => (
                  <div
                    key={`mobile-row1-dup2-${logo.id}`}
                    className="shrink-0 w-[25vw] sm:w-[20vw] md:w-[18vw] px-2 sm:px-3 flex items-center justify-center"
                  >
                    <div className="relative w-full h-12 sm:h-14 md:h-16">
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Second Row - Left to Right */}
            <div className="relative overflow-hidden">
              <div className="flex animate-scroll-ltr">
                {/* First set of logos */}
                {logosRow2.map((logo) => (
                  <div
                    key={`mobile-row2-${logo.id}`}
                    className="shrink-0 w-[25vw] sm:w-[20vw] md:w-[18vw] px-2 sm:px-3 flex items-center justify-center"
                  >
                    <div className="relative w-full h-12 sm:h-14 md:h-16">
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                ))}
                {/* Duplicate for seamless loop */}
                {logosRow2.map((logo) => (
                  <div
                    key={`mobile-row2-dup1-${logo.id}`}
                    className="shrink-0 w-[25vw] sm:w-[20vw] md:w-[18vw] px-2 sm:px-3 flex items-center justify-center"
                  >
                    <div className="relative w-full h-12 sm:h-14 md:h-16">
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                ))}
                {/* Third set for smoother loop */}
                {logosRow2.map((logo) => (
                  <div
                    key={`mobile-row2-dup2-${logo.id}`}
                    className="shrink-0 w-[25vw] sm:w-[20vw] md:w-[18vw] px-2 sm:px-3 flex items-center justify-center"
                  >
                    <div className="relative w-full h-12 sm:h-14 md:h-16">
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden lg:block space-y-8 max-w-6xl mx-auto">
            {/* First Row - Right to Left */}
            <div className="relative px-16 overflow-hidden">
              <div className="flex animate-scroll-rtl">
                {allLogos.map((logo) => (
                  <div
                    key={`desktop-row1-${logo.id}`}
                    className="shrink-0 w-48 px-6 flex items-center justify-center"
                  >
                    <div className="relative w-full h-20 transition-all duration-300">
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                ))}
                {/* Duplicate set for seamless loop */}
                {allLogos.map((logo) => (
                  <div
                    key={`desktop-row1-dup-${logo.id}`}
                    className="shrink-0 w-48 px-6 flex items-center justify-center"
                  >
                    <div className="relative w-full h-20 transition-all duration-300">
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Second Row - Left to Right */}
            <div className="relative px-16 overflow-hidden">
              <div className="flex animate-scroll-ltr">
                {allLogos.map((logo) => (
                  <div
                    key={`desktop-row2-${logo.id}`}
                    className="shrink-0 w-48 px-6 flex items-center justify-center"
                  >
                    <div className="relative w-full h-20 transition-all duration-300">
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                ))}
                {/* Duplicate set for seamless loop */}
                {allLogos.map((logo) => (
                  <div
                    key={`desktop-row2-dup-${logo.id}`}
                    className="shrink-0 w-48 px-6 flex items-center justify-center"
                  >
                    <div className="relative w-full h-20 transition-all duration-300">
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx global>{`
        @keyframes scroll-rtl {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }

        @keyframes scroll-ltr {
          0% {
            transform: translateX(-33.333%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-scroll-rtl {
          animation: scroll-rtl 20s linear infinite;
        }

        .animate-scroll-ltr {
          animation: scroll-ltr 20s linear infinite;
        }

        @media (min-width: 1024px) {
          .animate-scroll-rtl {
            animation: scroll-rtl 25s linear infinite;
          }
          .animate-scroll-ltr {
            animation: scroll-ltr 25s linear infinite;
          }
        }
      `}</style>
    </section>
  )
}

export default TrustedLeaders