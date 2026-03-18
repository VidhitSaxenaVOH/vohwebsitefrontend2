// 'use client';

// import Heading from '@/app/components/heading';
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

// interface EditorialsProps {
//   articles: NewsItem[];
// }

// const Editorials = ({ articles }: EditorialsProps) => {
//   const [hoveredId, setHoveredId] = useState<number | null>(null);

//   if (!articles || articles.length === 0) return null;

//   const featuredEditorial = articles[0];
//   const sideEditorials = articles.slice(1, 4);

//   return (
//     <section className="bg-[#EBF2F3]">
//       <div className="bg-white pb-6">
//         <Heading title="EDITORIALS" linkText="EXPLORE ALL" linkHref="/voh-exclusives/editorials" />

//         <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12 mt-4 md:mt-6">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">

//             {/* Left — Featured Card */}
//             {featuredEditorial && (
//               <Link
//                 href={featuredEditorial.url}
//                 className="flex flex-col group"
//                 onMouseEnter={() => setHoveredId(featuredEditorial.id)}
//                 onMouseLeave={() => setHoveredId(null)}
//               >
//                 <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
//                   <Image
//                     src={featuredEditorial.image}
//                     alt={featuredEditorial.title}
//                     fill
//                     loading="lazy"
//                     sizes="(max-width: 1024px) 100vw, 50vw"
//                     className="object-cover transition-transform duration-500 group-hover:scale-105"
//                   />
//                   {/* FEATURED badge */}
//                   {/* <div className="absolute top-3 left-3 flex gap-2">
//                     <span className="px-2.5 py-1 bg-[#00A7B5] text-white text-[10px] font-bold rounded-full tracking-wide">
//                       FEATURED
//                     </span>
//                     <span className="px-2.5 py-1 bg-black/60 backdrop-blur-sm text-white text-[10px] font-semibold rounded-full">
//                       {featuredEditorial.category}
//                     </span>
//                   </div> */}
//                   {/* Hover read overlay */}
//                   <div className={`absolute inset-0 bg-black/0 transition-colors duration-300 ${hoveredId === featuredEditorial.id ? 'bg-black/20' : ''} flex items-end`}>
//                     <div
//                       className="w-full p-4 bg-gradient-to-t from-black/60 to-transparent transition-all duration-300"
//                       style={{ opacity: hoveredId === featuredEditorial.id ? 1 : 0 }}
//                     >
//                       <span className="text-white font-bold text-sm flex items-center gap-1.5">
//                         Read Editorial
//                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" />
//                         </svg>
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mt-3 md:mt-4">
//                   <h2 className="text-lg md:text-xl lg:text-2xl font-bold text-[#363030] leading-snug group-hover:text-[#03A8BF] transition-colors" style={{ fontFamily: 'var(--font-ibm)' }}>
//                     {featuredEditorial.title}
//                   </h2>
//                   <div className="flex items-center gap-4 mt-2 text-sm text-[#5D5D5D]" style={{ fontFamily: 'var(--font-poppins)' }}>
//                     {/* <span>By VOH Team</span> */}
//                     <span><SafeDate dateString={featuredEditorial.date} /></span>
//                   </div>
//                 </div>
//               </Link>
//             )}

//             {/* Right — Side Cards Stack */}
//             <div className="flex flex-col gap-4 md:gap-6">
//               {sideEditorials.map((editorial, index) => (
//                 <Link
//                   key={editorial.id}
//                   href={editorial.url}
//                   className="flex items-start gap-4 group p-3 rounded-xl hover:bg-gray-50 transition-colors duration-200"
//                   onMouseEnter={() => setHoveredId(editorial.id)}
//                   onMouseLeave={() => setHoveredId(null)}
//                 >
//                   {/* Number */}
//                   <span className="shrink-0 text-3xl font-black text-gray-100 leading-none mt-1 select-none">
//                     {String(index + 2).padStart(2, '0')}
//                   </span>

//                   {/* Thumbnail */}
//                   <div className="relative w-[120px] sm:w-[140px] md:w-40 aspect-video rounded-lg md:rounded-xl overflow-hidden shrink-0 shadow-sm">
//                     <Image
//                       src={editorial.image}
//                       alt={editorial.title}
//                       fill
//                       loading="lazy"
//                       sizes="160px"
//                       className="object-cover transition-transform duration-300 group-hover:scale-105"
//                     />
//                     {/* Category badge */}
//                     {/* <div className="absolute bottom-1.5 left-1.5">
//                       <span className="px-1.5 py-0.5 bg-black/60 text-white text-[9px] font-semibold rounded">
//                         {editorial.category}
//                       </span>
//                     </div> */}
//                   </div>

//                   {/* Content */}
//                   <div className="flex flex-col gap-1 pt-1 flex-1">
//                     <h3 className="text-sm md:text-base font-bold text-[#363030] leading-snug line-clamp-3 group-hover:text-[#03A8BF] transition-colors" style={{ fontFamily: 'var(--font-ibm)' }}>
//                       {editorial.title}
//                     </h3>
//                     <div className="flex items-center justify-between mt-1">
//                       <p className="text-xs md:text-sm text-[#5D5D5D]" style={{ fontFamily: 'var(--font-poppins)' }}>
//                         <SafeDate dateString={editorial.date} />
//                       </p>
//                       <span className={`text-[#00A7B5] text-xs font-semibold flex items-center gap-1 transition-opacity duration-300 ${hoveredId === editorial.id ? 'opacity-100' : 'opacity-0'}`}>
//                         Read
//                         <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                         </svg>
//                       </span>
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           </div>

//           <div className="flex justify-center mt-10 md:mt-14">
//             <Link
//               href="/voh-exclusives/editorials"
//               className="px-8 py-1.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#00A7B5] transition-colors"
//               style={{ fontFamily: 'var(--font-poppins)' }}
//             >
//               Read More
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Editorials;


'use client';

import Heading from '@/app/components/heading';
import React from 'react';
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

interface EditorialsProps {
  articles: NewsItem[];
}

const Editorials = ({ articles }: EditorialsProps) => {
  if (!articles || articles.length === 0) return null;

  const featuredEditorial = articles[0];
  const sideEditorials = articles.slice(1, 4);

  return (
    <section className="bg-[#EBF2F3]">
      <div className="bg-white pb-6">
        <Heading title="EDITORIALS" linkText="EXPLORE ALL" linkHref="/voh-exclusives/editorials" />

        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 mt-4 md:mt-6">

          {/* ── MOBILE LAYOUT ── */}
          <div className="lg:hidden space-y-5">
            {/* Featured card */}
            <Link href={featuredEditorial.url} className="group block">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden">
                <Image
                  src={featuredEditorial.image}
                  alt={featuredEditorial.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-3">
                <h3
                  className="text-[#363030] text-sm sm:text-base font-bold leading-snug line-clamp-2 group-hover:text-[#03A8BF] transition-colors"
                  style={{ fontFamily: 'var(--font-ibm)' }}
                >
                  {featuredEditorial.title}
                </h3>
                <div className="flex items-center gap-3 mt-1.5">
                  <span
                    className="text-[#5D5D5D] text-[10px] sm:text-xs"
                    style={{ fontFamily: 'var(--font-poppins)' }}
                  >
                    By VOH Team
                  </span>
                  <span
                    className="text-[#5D5D5D] text-[10px] sm:text-xs"
                    style={{ fontFamily: 'var(--font-poppins)' }}
                  >
                    <span className="font-semibold text-[#363030]">Date</span>{' '}
                    <SafeDate dateString={featuredEditorial.date} />
                  </span>
                </div>
              </div>
            </Link>

            {/* Side articles */}
            <div className="space-y-4">
              {sideEditorials.map((editorial) => (
                <Link
                  key={editorial.id}
                  href={editorial.url}
                  className="group flex gap-3 items-start"
                >
                  <div className="relative w-28 sm:w-32 aspect-video rounded-lg overflow-hidden shrink-0">
                    <Image
                      src={editorial.image}
                      alt={editorial.title}
                      fill
                      loading="lazy"
                      sizes="128px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className="text-[#363030] text-xs sm:text-sm font-bold leading-snug line-clamp-2 group-hover:text-[#03A8BF] transition-colors"
                      style={{ fontFamily: 'var(--font-ibm)' }}
                    >
                      {editorial.title}
                    </h3>
                    <p
                      className="text-[#5D5D5D] text-[10px] sm:text-xs mt-1"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      <span className="font-semibold text-[#363030]">Date</span>{' '}
                      <SafeDate dateString={editorial.date} />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* ── DESKTOP LAYOUT ── */}
          <div className="hidden lg:grid grid-cols-12 gap-8">

            {/* LEFT — Large Featured Card */}
            <div className="col-span-7">
              <Link href={featuredEditorial.url} className="group block">
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
                  <Image
                    src={featuredEditorial.image}
                    alt={featuredEditorial.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1280px) 58vw, 700px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4">
                  <h2
                    className="text-[#363030] text-xl font-bold leading-normal tracking-normal group-hover:text-[#03A8BF] transition-colors"
                    style={{ fontFamily: 'var(--font-ibm)' }}
                  >
                    {featuredEditorial.title}
                  </h2>
                  <div className="flex items-center gap-4 mt-2">
                    <span
                      className="text-[#5D5D5D] text-sm"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      By VOH Team
                    </span>
                    <span
                      className="text-[#5D5D5D] text-sm"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      <span className="font-semibold text-[#363030]">Date</span>{' '}
                      <SafeDate dateString={featuredEditorial.date} />
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            {/* RIGHT — 3 Stacked Side Cards */}
            <div className="col-span-5 flex flex-col gap-2 justify-evenly">
              {sideEditorials.map((editorial) => (
                <Link
                  key={editorial.id}
                  href={editorial.url}
                  className="group flex gap-3 items-start"
                >
                  <div className="relative w-36 xl:w-44 aspect-video rounded-md overflow-hidden shrink-0">
                    <Image
                      src={editorial.image}
                      alt={editorial.title}
                      fill
                      loading="lazy"
                      sizes="176px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className="text-[#363030] text-sm xl:text-base font-bold leading-snug  group-hover:text-[#03A8BF] transition-colors"
                      style={{ fontFamily: 'var(--font-ibm)' }}
                    >
                      {editorial.title}
                    </h3>
                    <p
                      className="text-[#5D5D5D] text-xs xl:text-sm mt-1.5"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      <span className="font-semibold text-[#363030]">Date</span>{' '}
                      <SafeDate dateString={editorial.date} />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Read More */}
          <div className="flex justify-center mt-10 md:mt-14">
            <Link
              href="/voh-exclusives/editorials"
              className="px-8 py-1.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#00A7B5] transition-colors"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              Read More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Editorials;