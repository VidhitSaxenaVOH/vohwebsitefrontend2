
'use client'

import React from 'react'

const TrustedLeaders = () => {
  // Logo data — use external image URLs
  const logosRow1 = [
    { id: 1, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1750934707489%3A0.08456030554991423.png', alt: 'Partner 1' },
    { id: 2, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1750929444133%3A0.6026340230187128.png', alt: 'Partner 2' },
    { id: 3, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1750932619919%3A0.7113229920799513.png', alt: 'Partner 3' },
    { id: 4, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1750933179439%3A0.6225826135120784.png', alt: 'Partner 5' },
    { id: 5, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1750933347671%3A0.8393588210214353.png', alt: 'Partner 6' },
    { id: 6,  src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1750933701679%3A0.6467578318268317.png', alt: 'Partner 7' },
    { id: 7,  src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1750933823154%3A0.5177170000842153.png', alt: 'Partner 8' },
  ]

  const logosRow2 = [
    
    { id: 8,  src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1750934025418%3A0.5992155934196994.png', alt: 'Partner 9' },
    { id: 9,  src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1750934525728%3A0.803521372546512.png', alt: 'Partner 10' },
    { id: 10, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772735749400%3A0.9648104733011644.png', alt: 'Partner 11' },
    { id: 11, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772735872124%3A0.6614601191637239.png', alt: 'Partner 12' },
    { id: 12, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772735928507%3A0.3601906316434409.png', alt: 'Partner 13' },
    { id: 13, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772735978106%3A0.5678958166424986.png', alt: 'Partner 14' },
    { id: 14, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772736006699%3A0.2179788325920078.png', alt: 'Partner 15' },
  ]

  const filteredRow1 = logosRow1.filter(l => l.src)
  const filteredRow2 = logosRow2.filter(l => l.src)
  const allLogos = [...filteredRow1, ...filteredRow2]

  return (
    <section className='bg-[#EBF2F3]'>
      <div className="py-12 md:py-8 md:pb-0 bg-white overflow-hidden rounded-t-[20px] sm:rounded-t-[40px]">
        <div className="container max-w-6xl mx-auto px-4 text-center">
          {/* Heading */}
          <h2 className="text-[#333333] text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[56px] font-extrabold tracking-tight mb-6 md:mb-8 lg:mb-12" style={{ fontFamily: "var(--font-poppins)" }}>
            TRUSTED BY INDUSTRY LEADERS
          </h2>

          {/* Mobile & Tablet Layout - Edge to Edge Scrolling */}
          <div className="lg:hidden space-y-10 -mx-4">
            {/* First Row - Right to Left */}
            <div className="relative overflow-hidden">
              <div className="flex animate-scroll-rtl">
                {/* First set of logos */}
                {filteredRow1.map((logo) => (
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
                {filteredRow1.map((logo) => (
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
                {filteredRow1.map((logo) => (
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
                {filteredRow2.map((logo) => (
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
                {filteredRow2.map((logo) => (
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
                {filteredRow2.map((logo) => (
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
        /* Mobile: 3 copies → translate by -33.333% (1/3 of total) */
        @keyframes scroll-rtl {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        @keyframes scroll-ltr {
          0% { transform: translateX(-33.333%); }
          100% { transform: translateX(0); }
        }

        /* Desktop: 2 copies → translate by -50% (1/2 of total) */
        @keyframes scroll-rtl-desktop {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-ltr-desktop {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        .animate-scroll-rtl,
        .animate-scroll-ltr {
          width: max-content;
        }

        .animate-scroll-rtl {
          animation: scroll-rtl 60s linear infinite;
        }
        .animate-scroll-ltr {
          animation: scroll-ltr 60s linear infinite;
        }

        @media (min-width: 1024px) {
          .animate-scroll-rtl {
            animation: scroll-rtl-desktop 80s linear infinite;
          }
          .animate-scroll-ltr {
            animation: scroll-ltr-desktop 80s linear infinite;
          }
        }
      `}</style>
    </section>
  )
}

export default TrustedLeaders