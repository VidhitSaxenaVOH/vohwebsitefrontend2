// 'use client';

// import React, { useState } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import SafeDate from '@/app/components/SafeDate';

// interface NewsItem {
//   id: number;
//   title: string;
//   category: string;
//   date: string;
//   image: string;
//   url: string;
//   subtitle?: string;
// }

// interface InsightsClientProps {
//   articles: NewsItem[];
// }

// const INITIAL_COUNT = 6;
// const LOAD_MORE_COUNT = 3;

// export default function InsightsClient({ articles }: InsightsClientProps) {
//   const [displayCount, setDisplayCount] = useState(INITIAL_COUNT);

//   if (!articles || articles.length === 0) {
//     return (
//       <section className="bg-[#EBF2F3]">
//         <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
//           <div className="py-8 md:py-12 max-w-7xl mx-auto px-4">
//             <div className="flex items-center gap-3 mb-8">
//               <div className="w-1.5 h-8 bg-[#00A7B5] rounded-full" />
//               <h2 className="text-2xl md:text-3xl font-bold text-[#363030] tracking-tight" style={{ fontFamily: 'var(--font-ibm)' }}>
//                 INSIGHTS
//               </h2>
//             </div>
//             <p className="text-center text-gray-500 text-xl">No insights available yet.</p>
//           </div>
//         </div>
//       </section>
//     );
//   }

//   const visibleArticles = articles.slice(0, displayCount);
//   const hasMore = displayCount < articles.length;
//   const remainingCount = Math.min(LOAD_MORE_COUNT, articles.length - displayCount);

//   const handleLoadMore = () => {
//     setDisplayCount((prev) => Math.min(prev + LOAD_MORE_COUNT, articles.length));
//   };

//   return (
//     <section className="bg-[#EBF2F3]">
//       <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
//         <div className="py-8 md:py-12 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">

//           {/* Heading */}
//           <div className="flex items-center gap-3 mb-8 md:mb-10">
//             <div className="w-1.5 h-8 bg-[#00A7B5] rounded-full" />
//             <h2 className="text-2xl md:text-3xl font-bold text-[#363030] tracking-tight" style={{ fontFamily: 'var(--font-ibm)' }}>
//               INSIGHTS
//             </h2>
//           </div>

//           {/* Grid */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
//             {visibleArticles.map((item) => (
//               <Link
//                 key={item.id}
//                 href={item.url}
//                 className="group flex flex-col rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md"
//               >
//                 {/* Image 16:9 */}
//                 <div className="relative w-full aspect-video overflow-hidden">
//                   <Image
//                     src={item.image}
//                     alt={item.title}
//                     fill
//                     loading="lazy"
//                     sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
//                     className="object-cover transition-transform duration-500 group-hover:scale-105"
//                   />
//                   {/* Category overlay */}
//                   {/* <div className="absolute top-3 left-3">
//                     <span className="px-2 py-0.5 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold rounded">
//                       {item.category}
//                     </span>
//                   </div> */}
//                 </div>

//                 {/* Content */}
//                 <div className="px-4 flex flex-col flex-1 bg-white">
//                   <h3
//                     className="text-[#363030] text-sm md:text-base font-bold leading-snug line-clamp-2 group-hover:text-[#03A8BF] transition-colors mb-2 flex-1"
//                     style={{ fontFamily: 'var(--font-ibm)' }}
//                   >
//                     {item.title}
//                   </h3>
//                   {item.subtitle && (
//                     <p
//                       className="text-[#5D5D5D] text-xs leading-relaxed line-clamp-2 mb-3"
//                       style={{ fontFamily: 'var(--font-poppins)' }}
//                     >
//                       {item.subtitle}
//                     </p>
//                   )}
//                   <p className="text-[#5D5D5D] text-xs mt-auto" style={{ fontFamily: 'var(--font-poppins)' }}>
//                     <SafeDate dateString={item.date} />
//                   </p>
//                 </div>
//               </Link>
//             ))}
//           </div>

//           {/* Load More */}
//           {hasMore && (
//             <div className="flex justify-center mt-10 md:mt-14">
//               <button
//                 onClick={handleLoadMore}
//                 className="px-8 py-1.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
//                 style={{ fontFamily: 'var(--font-poppins)' }}
//               >
//                 Load More 
//               </button>
//             </div>
//           )}

//         </div>
//       </div>
//     </section>
//   );
// }


'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SafeDate from '@/app/components/SafeDate';

interface NewsItem {
  id: number;
  title: string;
  category: string;
  date: string;
  image: string;
  url: string;
  subtitle?: string;
}

interface InsightsClientProps {
  articles: NewsItem[];
}

const INITIAL_COUNT = 6;
const LOAD_MORE_COUNT = 3;

export default function InsightsClient({ articles }: InsightsClientProps) {
  const [displayCount, setDisplayCount] = useState(INITIAL_COUNT);

  if (!articles || articles.length === 0) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
          <div className="py-8 md:py-12 max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1.5 h-8 bg-[#00A7B5] rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold text-[#363030] tracking-tight" style={{ fontFamily: 'var(--font-ibm)' }}>
                INSIGHTS
              </h2>
            </div>
            <p className="text-center text-gray-500 text-xl">No insights available yet.</p>
          </div>
        </div>
      </section>
    );
  }

  const visibleArticles = articles.slice(0, displayCount);
  const hasMore = displayCount < articles.length;
  const remainingCount = Math.min(LOAD_MORE_COUNT, articles.length - displayCount);

  const handleLoadMore = () => {
    setDisplayCount((prev) => Math.min(prev + LOAD_MORE_COUNT, articles.length));
  };

  const topRowItems = visibleArticles.slice(0, 3);
  const bottomRowItems = visibleArticles.slice(3, 7);
  const additionalArticles = visibleArticles.slice(7);

  return (
    <section className="bg-[#EBF2F3]">
      <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
        <div className="py-6 sm:py-8 md:py-12 max-w-7xl mx-auto px-4 sm:px-5 md:px-6 lg:px-8">

          {/* Heading */}
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <h2
              className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[42px] font-extrabold text-[#5D5D5D] tracking-wide"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              INSIGHTS
            </h2>
          </div>

          {/* ─── Top Row ─── */}

          {/* Mobile layout (< md) */}
          <div className="flex flex-col gap-4 mb-6 md:hidden">
            {/* Center card first on mobile — the featured one */}
            {topRowItems[1] && (
              <Link
                href={topRowItems[1].url}
                className="flex flex-col group w-full"
              >
                <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-md">
                  <Image
                    src={topRowItems[1].image}
                    alt={topRowItems[1].title}
                    fill
                    loading="lazy"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-1 mt-3">
                  <p
                    className="text-xs text-[#5D5D5D]"
                    style={{ fontFamily: 'var(--font-poppins)' }}
                  >
                    <SafeDate dateString={topRowItems[1].date} />
                  </p>
                  <h3
                    className="text-base font-bold text-[#363030] leading-snug tracking-wide line-clamp-3 group-hover:text-[#03A8BF] transition-colors"
                    style={{ fontFamily: 'var(--font-ibm)' }}
                  >
                    {topRowItems[1].title}
                  </h3>
                  {topRowItems[1].subtitle && (
                    <p
                      className="text-[#5D5D5D] text-xs leading-relaxed line-clamp-2 mt-1"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      {topRowItems[1].subtitle}
                    </p>
                  )}
                </div>
              </Link>
            )}

            {/* Two side cards in a row */}
            <div className="grid grid-cols-2 gap-3">
              {[topRowItems[0], topRowItems[2]].filter(Boolean).map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  className="flex flex-col group"
                >
                  <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-md">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      loading="lazy"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col gap-1 mt-2">
                    <p
                      className="text-[10px] text-[#5D5D5D]"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      <SafeDate dateString={item.date} />
                    </p>
                    <h3
                      className="text-xs font-bold text-[#363030] leading-snug tracking-wide line-clamp-3 group-hover:text-[#03A8BF] transition-colors"
                      style={{ fontFamily: 'var(--font-ibm)' }}
                    >
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p
                        className="text-[#5D5D5D] text-[10px] leading-relaxed line-clamp-2 mt-0.5"
                        style={{ fontFamily: 'var(--font-poppins)' }}
                      >
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop layout (>= md) */}
          <div className="hidden md:flex flex-row items-end justify-center gap-10 mb-10">
            {topRowItems.map((item, index) => {
              const isCenter = index === 1;

              return (
                <Link
                  key={item.id}
                  href={item.url}
                  className={`flex flex-col group ${
                    isCenter
                      ? 'md:w-[320px] lg:w-[420px]'
                      : 'md:w-[260px] lg:w-[340px]'
                  }`}
                >
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-md">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      loading="lazy"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col gap-1 mt-3">
                    <p
                      className="text-sm text-[#5D5D5D]"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      <SafeDate dateString={item.date} />
                    </p>
                    <h3
                      className={`font-bold text-[#363030] leading-snug tracking-wide line-clamp-3 group-hover:text-[#03A8BF] transition-colors ${
                        isCenter ? 'text-lg' : 'text-base'
                      }`}
                      style={{ fontFamily: 'var(--font-ibm)' }}
                    >
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p
                        className={`text-[#5D5D5D] leading-relaxed line-clamp-2 mt-1 ${
                          isCenter ? 'text-sm' : 'text-xs'
                        }`}
                        style={{ fontFamily: 'var(--font-poppins)' }}
                      >
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>

          {/* ─── Bottom Row ─── */}
          {bottomRowItems.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
              {bottomRowItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  className="flex flex-col group"
                >
                  <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      loading="lazy"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col gap-1 mt-2 sm:mt-3">
                    <p
                      className="text-[10px] sm:text-xs md:text-sm text-[#5D5D5D]"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      <SafeDate dateString={item.date} />
                    </p>
                    <h3
                      className="text-xs sm:text-sm md:text-base font-bold text-[#363030] leading-snug tracking-wider line-clamp-3 group-hover:text-[#03A8BF] transition-colors"
                      style={{ fontFamily: 'var(--font-ibm)' }}
                    >
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p
                        className="text-[#5D5D5D] text-[10px] sm:text-xs leading-relaxed line-clamp-2 mt-0.5"
                        style={{ fontFamily: 'var(--font-poppins)' }}
                      >
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* ─── Additional Articles ─── */}
          {additionalArticles.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6 mt-4 sm:mt-6 md:mt-10">
              {additionalArticles.map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  className="flex flex-col group"
                >
                  <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      loading="lazy"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col gap-1 mt-2 sm:mt-3">
                    <p
                      className="text-[10px] sm:text-xs md:text-sm text-[#5D5D5D]"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      <SafeDate dateString={item.date} />
                    </p>
                    <h3
                      className="text-xs sm:text-sm md:text-base font-bold text-[#363030] leading-snug tracking-wider line-clamp-3 group-hover:text-[#03A8BF] transition-colors"
                      style={{ fontFamily: 'var(--font-ibm)' }}
                    >
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p
                        className="text-[#5D5D5D] text-[10px] sm:text-xs leading-relaxed line-clamp-2 mt-0.5"
                        style={{ fontFamily: 'var(--font-poppins)' }}
                      >
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Load More */}
          {hasMore && (
            <div className="flex justify-center mt-8 sm:mt-10 md:mt-14">
              <button
                onClick={handleLoadMore}
                className="px-8 py-1.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#00A7B5] transition-colors"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                Load More
              </button>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}