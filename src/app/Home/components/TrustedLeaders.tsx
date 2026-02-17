
'use client'

import React from 'react'

const TrustedLeaders = () => {
  // Logo data — use external image URLs
  const logosRow1 = [
    { id: 1, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1771248594224%3A0.18544027223282233.png', alt: 'Narayana Health' },
    { id: 2, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1771248594224%3A0.18544027223282233.png', alt: 'Global Compact Network India' },
    { id: 3, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1771248594224%3A0.18544027223282233.png', alt: 'UN Global Compact' },
    { id: 4, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1771248594224%3A0.18544027223282233.png', alt: 'DY Patil University' },
  ]

  const logosRow2 = [
    { id: 5, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1771248594224%3A0.18544027223282233.png', alt: 'Apollo Hospitals' },
    { id: 6, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1771248594224%3A0.18544027223282233.png', alt: 'DY Patil University' },
    { id: 7, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1771248594224%3A0.18544027223282233.png', alt: 'Narayana Health' },
    { id: 8, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1771248594224%3A0.18544027223282233.png', alt: 'Apollo Hospitals' },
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
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="absolute inset-0 w-full h-full object-contain"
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
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="absolute inset-0 w-full h-full object-contain"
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
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="absolute inset-0 w-full h-full object-contain"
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
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="absolute inset-0 w-full h-full object-contain"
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
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="absolute inset-0 w-full h-full object-contain"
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
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="absolute inset-0 w-full h-full object-contain"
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
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="absolute inset-0 w-full h-full object-contain"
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
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="absolute inset-0 w-full h-full object-contain"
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
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="absolute inset-0 w-full h-full object-contain"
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
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="absolute inset-0 w-full h-full object-contain"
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