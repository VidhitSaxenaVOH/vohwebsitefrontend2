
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
    { id: 8,  src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1750934025418%3A0.5992155934196994.png', alt: 'Partner 9' },
    { id: 9,  src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1750934525728%3A0.803521372546512.png', alt: 'Partner 10' },
    { id: 10, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772735749400%3A0.9648104733011644.png', alt: 'Partner 11' },
    { id: 11, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772735872124%3A0.6614601191637239.png', alt: 'Partner 12' },
    { id: 12, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772735928507%3A0.3601906316434409.png', alt: 'Partner 13' },
    { id: 13, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772735978106%3A0.5678958166424986.png', alt: 'Partner 14' },
    { id: 14, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772736006699%3A0.2179788325920078.png', alt: 'Partner 15' },
    { id: 15,  src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773606862851%3A0.2377921021008529.png', alt: 'Partner 16' },
    { id: 16,  src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773604296016%3A0.3870093367109806.png', alt: 'Partner 17' },
    { id: 17, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773604323621%3A0.6636846468981661.png', alt: 'Partner 18' },
    { id: 18, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773606816279%3A0.7625646416396596.png', alt: 'Partner 19' },
    { id: 19, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773607254460%3A0.21686444996321175.png', alt: 'Partner 20' },
    { id: 20, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773604837819%3A0.672202970715237.png', alt: 'Partner 21' },
    { id: 21, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773604869450%3A0.5321187742416427.png', alt: 'Partner 22' },
    { id: 22, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773606623683%3A0.2696882594423573.png', alt: 'Partner 22' },
    { id: 23, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773605198505%3A0.045076647232180855.png', alt: 'Partner 23' },
    { id: 24, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773605226750%3A0.9109111073770346.png', alt: 'Partner 24' },
    { id: 25, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773605254666%3A0.020919669364619198.png', alt: 'Partner 25' },
    { id: 26, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773605283992%3A0.4963219852161751.png', alt: 'Partner 26' },
    { id: 27, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773605312777%3A0.20420137703103514.png', alt: 'Partner 27' },
    { id: 28, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773605348993%3A0.4235681477706261.jpg', alt: 'Partner 28' },
    { id: 29, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773607293587%3A0.11525420741618597.png', alt: 'Partner 29' },
    { id: 30, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773605409175%3A0.983550176048767.png', alt: 'Partner 30' },
    { id: 31, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773605437700%3A0.056463063737286934.png', alt: 'Partner 31' },
    { id: 32, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773605465518%3A0.36053438948543204.png', alt: 'Partner 32' },
    { id: 33, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773610800207%3A0.19674874486205018.jpg', alt: 'Partner 33' },
    { id: 34, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773610833856%3A0.5296847411774495.jpg', alt: 'Partner 34' },
    { id: 35, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773610863443%3A0.6112528041631005.png', alt: 'Partner 35' },
    { id: 36, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773610892847%3A0.16737272647610757.png', alt: 'Partner 36' },
    { id: 37, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773610922110%3A0.914603753249621.png', alt: 'Partner 37' },
    { id: 38, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773610951307%3A0.21114193972344308.jpg', alt: 'Partner 38' },
    { id: 39, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773610978652%3A0.7435113650148077.png', alt: 'Partner 39' },
  ]

  const logosRow2 = [
    
    { id: 40, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611008260%3A0.1367538773223378.png', alt: 'Partner 40' },
    { id: 41, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611034934%3A0.21774836392906405.png', alt: 'Partner 41' },
    { id: 42, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611063264%3A0.5826181776836514.png', alt: 'Partner 42' },
    { id: 43, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611095419%3A0.14450532495936974.jpg', alt: 'Partner 43' },
    { id: 44, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611125241%3A0.9797560325990309.jpg', alt: 'Partner 44' },
    { id: 45, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611156123%3A0.44814237048215877.png', alt: 'Partner 45' },
    { id: 46, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611209189%3A0.06493909329517189.png', alt: 'Partner 46' },
    { id: 47, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611238009%3A0.14825097091190242.png', alt: 'Partner 47' },
    { id: 48, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611265093%3A0.4115298223732802.png', alt: 'Partner 48' },
    { id: 49, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611296456%3A0.20099836581588093.png', alt: 'Partner 49' },
    { id: 50, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611325382%3A0.929024662811615.png', alt: 'Partner 50' },
    { id: 51, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611355841%3A0.4222477314618629.png', alt: 'Partner 51' },
    { id: 52, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611393349%3A0.003856242256204734.png', alt: 'Partner 52' },
    { id: 53, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611424453%3A0.40735662201112244.png', alt: 'Partner 53' },
    { id: 54, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611458726%3A0.23638478862947832.png', alt: 'Partner 54' },
    { id: 55, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611494734%3A0.8413814919474432.jpg', alt: 'Partner 55' },
    { id: 56, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611533998%3A0.5844330184525188.png', alt: 'Partner 56' },
    { id: 57, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611567065%3A0.5667035374408087.png', alt: 'Partner 57' },
    { id: 58, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611607875%3A0.9049553736790086.png', alt: 'Partner 58' },
    { id: 59, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611639372%3A0.9916191750137817.jpeg', alt: 'Partner 59' },
    { id: 60, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611693592%3A0.46592097599832294.png', alt: 'Partner 60' },
    { id: 61, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611737484%3A0.16394408205111577.jpg', alt: 'Partner 61' },
    { id: 62, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611791299%3A0.7179325714039855.jpg', alt: 'Partner 62' },
    { id: 63, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611817870%3A0.9123266300814754.png', alt: 'Partner 63' },
    { id: 64, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611856326%3A0.06884316348403785.png', alt: 'Partner 64' },
    { id: 65, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611885481%3A0.9977524315422701.png', alt: 'Partner 65' },
    { id: 66, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611912605%3A0.7669886549304685.png', alt: 'Partner 66' },
    { id: 67, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611953519%3A0.837006202644248.png', alt: 'Partner 67' },
    { id: 68, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773611984101%3A0.6903060240015004.png', alt: 'Partner 68' },
    { id: 69, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773612009699%3A0.33081176237064125.png', alt: 'Partner 69' },
    { id: 70, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773612036131%3A0.9440076452119619.jpg', alt: 'Partner 70' },
    { id: 71, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773612218119%3A0.5810660355973922.jpg', alt: 'Partner 36' },
    { id: 72, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773612251392%3A0.2321078022971106.jpg', alt: 'Partner 37' },
    { id: 73, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773612285141%3A0.4347868863946083.jpg', alt: 'Partner 38' },
    { id: 74, src: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1773612312578%3A0.19875066297416288.jpg', alt: 'Partner 39' },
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
                {filteredRow1.map((logo) => (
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
                {filteredRow1.map((logo) => (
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
                {filteredRow2.map((logo) => (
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
                {filteredRow2.map((logo) => (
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