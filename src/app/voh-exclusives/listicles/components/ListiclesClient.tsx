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
// }

// interface ListiclesClientProps {
//   articles: NewsItem[];
// }

// export default function ListiclesClient({ articles }: ListiclesClientProps) {
//   const [displayCount, setDisplayCount] = useState(7); // Initially show 7 (3 top + 4 bottom)

//   if (!articles || articles.length === 0) {
//     return (
//       <section className="bg-[#EBF2F3]">
//         <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
//           <div className="py-8 md:py-12 max-w-7xl mx-auto px-4">
//             <div className="flex items-center gap-3 mb-8">
//               <div className="w-1.5 h-8 bg-[#00A7B5] rounded-full" />
//               <h2 className="text-2xl md:text-3xl font-bold text-[#363030] tracking-tight" style={{ fontFamily: 'var(--font-ibm)' }}>
//                 LISTICLES
//               </h2>
//             </div>
//             <p className="text-center text-gray-500 text-xl">No listicles available yet.</p>
//           </div>
//         </div>
//       </section>
//     );
//   }

//   // Split articles
//   const topRowItems = articles.slice(0, 3); // Top 3 (center one larger)
//   const bottomRowItems = articles.slice(3, 7); // Next 4 in grid
//   const additionalArticles = articles.slice(7, displayCount); // Additional articles

//   const hasMore = articles.length > displayCount;
//   const remainingCount = articles.length - displayCount;

//   const handleLoadMore = () => {
//     setDisplayCount(prev => Math.min(prev + 4, articles.length)); // Load 4 more at a time
//   };

//   return (
//     <section className="bg-[#EBF2F3]">
//       <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
//         <div className="py-8 md:py-12 max-w-7xl mx-auto">
//           {/* Heading */}
//         <div className="text-center mb-8 md:mb-10">
//             <h2
//               className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[42px] font-extrabold text-[#5D5D5D] tracking-wide"
//               style={{ fontFamily: 'var(--font-poppins)' }}
//             >
//               LISTICLES
//             </h2>
//           </div>

//           {/* Top Row - 3 Cards with Center Larger */}
//           <div className="flex flex-col md:flex-row items-end justify-center align-middle gap-4 md:gap-10 mb-6 md:mb-10">
//             {topRowItems.map((item, index) => {
//               const isCenter = index === 1;

//               return (
//                 <Link
//                   key={item.id}
//                   href={item.url}
//                   className={`flex flex-col group w-full ${
//                     isCenter
//                       ? 'md:w-[320px] lg:w-[420px]'
//                       : 'md:w-[260px] lg:w-[340px]'
//                   }`}
//                 >
//                   {/* Thumbnail */}
//                   <div
//                     className={`relative w-full rounded-xl md:rounded-2xl overflow-hidden shadow-md ${
//                       isCenter ? 'aspect-video' : 'aspect-video md:aspect-video'
//                     }`}
//                   >
//                     <Image
//                       src={item.image}
//                       alt={item.title}
//                       fill
//                       className="object-cover transition-transform duration-300 group-hover:scale-105"
//                     />
//                   </div>

//                   {/* Content */}
//                   <div className="flex flex-col gap-1 mt-3">
//                     {/* Date */}
//                     <p
//                       className="text-xs md:text-sm text-[#5D5D5D]"
//                       style={{ fontFamily: "var(--font-poppins)" }}
//                     >
//                       <SafeDate dateString={item.date} />
//                     </p>

//                     {/* Title */}
//                     <h3
//                       className={`font-bold text-[#363030] leading-snug tracking-wide line-clamp-3 group-hover:text-[#03A8BF] transition-colors ${
//                         isCenter ? 'text-base md:text-lg' : 'text-sm md:text-base'
//                       }`}
//                       style={{ fontFamily: "var(--font-ibm)" }}
//                     >
//                       {item.title}
//                     </h3>
//                   </div>
//                 </Link>
//               );
//             })}
//           </div>

//           {/* Bottom Row - 4 Equal Cards */}
//           {bottomRowItems.length > 0 && (
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
//               {bottomRowItems.map((item) => (
//                 <Link
//                   key={item.id}
//                   href={item.url}
//                   className="flex flex-col group"
//                 >
//                   {/* Thumbnail */}
//                   <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
//                     <Image
//                       src={item.image}
//                       alt={item.title}
//                       fill
//                       className="object-cover transition-transform duration-300 group-hover:scale-105"
//                     />
//                   </div>

//                   {/* Content */}
//                   <div className="flex flex-col gap-1 mt-3">
//                     {/* Date */}
//                     <p
//                       className="text-xs md:text-sm text-[#5D5D5D]"
//                       style={{ fontFamily: "var(--font-poppins)" }}
//                     >
//                       <SafeDate dateString={item.date} />
//                     </p>

//                     {/* Title */}
//                     <h3
//                       className="text-sm md:text-base font-bold text-[#363030] leading-snug tracking-wider line-clamp-3 group-hover:text-[#03A8BF] transition-colors"
//                       style={{ fontFamily: "var(--font-ibm)" }}
//                     >
//                       {item.title}
//                     </h3>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           )}

//           {/* Additional Articles Grid - 4 columns (Load More items) */}
//           {additionalArticles.length > 0 && (
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 lg:gap-6 mt-6 md:mt-10">
//               {additionalArticles.map((item) => (
//                 <Link
//                   key={item.id}
//                   href={item.url}
//                   className="flex flex-col group"
//                 >
//                   {/* Thumbnail */}
//                   <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
//                     <Image
//                       src={item.image}
//                       alt={item.title}
//                       fill
//                       className="object-cover transition-transform duration-300 group-hover:scale-105"
//                     />
//                   </div>

//                   {/* Content */}
//                   <div className="flex flex-col gap-1 mt-3">
//                     {/* Date */}
//                     <p
//                       className="text-xs md:text-sm text-[#5D5D5D]"
//                       style={{ fontFamily: "var(--font-poppins)" }}
//                     >
//                       <SafeDate dateString={item.date} />
//                     </p>

//                     {/* Title */}
//                     <h3
//                       className="text-sm md:text-base font-bold text-[#363030] leading-snug tracking-wider line-clamp-3 group-hover:text-[#03A8BF] transition-colors"
//                       style={{ fontFamily: "var(--font-ibm)" }}
//                     >
//                       {item.title}
//                     </h3>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           )}

//           {/* Load More Button */}
//           {hasMore && (
//             <div className="flex justify-center mt-10 md:mt-14">
//               <button
//                 onClick={handleLoadMore}
//                 className="px-8 py-1.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
//                 style={{ fontFamily: "var(--font-poppins)" }}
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
}

interface ListiclesClientProps {
  articles: NewsItem[];
}

export default function ListiclesClient({ articles }: ListiclesClientProps) {
  const [displayCount, setDisplayCount] = useState(7);

  if (!articles || articles.length === 0) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
          <div className="py-8 md:py-12 max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1.5 h-8 bg-[#00A7B5] rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold text-[#363030] tracking-tight" style={{ fontFamily: 'var(--font-ibm)' }}>
                LISTICLES
              </h2>
            </div>
            <p className="text-center text-gray-500 text-xl">No listicles available yet.</p>
          </div>
        </div>
      </section>
    );
  }

  const topRowItems = articles.slice(0, 3);
  const bottomRowItems = articles.slice(3, 7);
  const additionalArticles = articles.slice(7, displayCount);

  const hasMore = articles.length > displayCount;

  const handleLoadMore = () => {
    setDisplayCount(prev => Math.min(prev + 4, articles.length));
  };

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
              LISTICLES
            </h2>
          </div>

          {/* ─── Top Row ─── */}
          {/* Mobile: center card first (full width), then the two side cards in a 2-col grid */}
          {/* Desktop: 3 cards in a row with center larger */}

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