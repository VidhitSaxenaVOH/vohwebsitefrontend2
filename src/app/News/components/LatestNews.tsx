// import LatestNews from '@/app/Home/components/LatestNews'
// import React from 'react'

// const LatestNews = () => {
//   return (
//     <>
//     <LatestNews />
//     </>
//   )
// }

// export default LatestNews



// 'use client'

// import React from 'react'
// import Image from 'next/image'
// import Link from 'next/link'

// interface NewsArticle {
//   id: number
//   title: string
//   category: string
//   date: string
//   image: string
//   url: string
// }

// interface TrendingNewsItem {
//   id: number
//   title: string
//   category: string
//   image: string
//   url: string
// }

// interface LatestNewsProps {
//   mainNews?: NewsArticle[]
//   trendingNews?: TrendingNewsItem[]
//   showReadMore?: boolean
//   readMoreUrl?: string
// }

// const LatestNews: React.FC<LatestNewsProps> = ({
//   mainNews,
//   trendingNews,
//   showReadMore = true,
//   readMoreUrl = '/news'
// }) => {
//   // Default main news data
//   const defaultMainNews: NewsArticle[] = [
//     {
//       id: 1,
//       title: "PM Modi Unveils India's First Indigenous CAR-T Cancer",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/pm-modi-cart.png',
//       url: '/news/pm-modi-cart-1'
//     },
//     {
//       id: 2,
//       title: "PM Modi Unveils India's First Indigenous CAR-T Cancer",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/pm-modi-cart.png',
//       url: '/news/pm-modi-cart-2'
//     },
//   ]

//   // Featured news data
//   const defaultFeaturedNews: NewsArticle[] = [
//     {
//       id: 3,
//       title: "REC Ltd's ₹3.60 Cr Push Brings Mobile Medical Units To Remote Tripura Districts",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/omega-hospital.png',
//       url: '/news/omega-hospital'
//     },
//     {
//       id: 4,
//       title: "Apollo Hospitals And Coal India Sign MoU To Expand",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/pm-modi-cart.png',
//       url: '/news/apollo-stanford'
//     },
//     {
//       id: 5,
//       title: "Obesity Linked To Rapid Alzheimer's Protein Build-Up",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/pm-modi-cart.png',
//       url: '/news/obesity'
//     },
//     {
//       id: 6,
//       title: "Goa's Health Mission: 800 Camps Deliver Care To Over 20,000 Residents",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/images/news/goa-health.jpg',
//       url: '/news/goa-health'
//     }
//   ]

//   // Default trending news data
//   const defaultTrendingNews: TrendingNewsItem[] = [
//     {
//       id: 1,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Hospitals & Providers',
//       image: '/trending.png',
//       url: '/news/trending-1'
//     },
//     {
//       id: 2,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Hospitals & Providers',
//       image: '/trending.png',
//       url: '/news/trending-2'
//     },
//     {
//       id: 3,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Hospitals & Providers',
//       image: '/trending.png',
//       url: '/news/trending-3'
//     },
//     {
//       id: 4,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Hospitals & Providers',
//       image: '/trending.png',
//       url: '/news/trending-4'
//     },
//     {
//       id: 5,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Hospitals & Providers',
//       image: '/trending.png',
//       url: '/news/trending-5'
//     }
//   ]

//   const mainNewsData = mainNews || defaultMainNews
//   const featuredNewsData = defaultFeaturedNews
//   const trendingNewsData = trendingNews || defaultTrendingNews

//   return (
//     <section className="bg-[#EBF2F3]">
//       <div className="py-8 md:py-12 bg-white">
//         <div className="container mx-auto px-4 max-w-7xl" style={{ fontFamily: "var(--font-ibm)" }}>

//           {/* Mobile Layout */}
//           <div className="lg:hidden">
//             {/* Hero Featured Article */}
//             <Link href={featuredNewsData[0].url} className="group block mb-4">
//               <div className="bg-white overflow-hidden">
//                 <div className="relative aspect-16/10 overflow-hidden rounded-lg">
//                   <Image
//                     src={featuredNewsData[0].image}
//                     alt={featuredNewsData[0].title}
//                     fill
//                     className="object-cover transition-transform duration-300 group-hover:scale-105"
//                   />
//                 </div>
//                 <div className="py-3">
//                   <div className="flex items-center gap-3 mb-2">
//                     <span className="px-2 py-0.5 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-semibold rounded">
//                       {featuredNewsData[0].category}
//                     </span>
//                     <span className="text-xs text-gray-500">
//                       <span className="font-medium">Date</span> {featuredNewsData[0].date}
//                     </span>
//                   </div>
//                   <h2 className="text-lg font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
//                     {featuredNewsData[0].title}
//                   </h2>
//                 </div>
//               </div>
//             </Link>

//             {/* Two Column Grid - Small Cards */}
//             <div className="grid grid-cols-2 gap-3 mb-4">
//               {featuredNewsData.slice(1, 3).map((article) => (
//                 <Link key={`mobile-grid-${article.id}`} href={article.url} className="group block">
//                   <div className="bg-white overflow-hidden">
//                     <div className="relative aspect-4/3 overflow-hidden rounded-lg">
//                       <Image
//                         src={article.image}
//                         alt={article.title}
//                         fill
//                         className="object-cover transition-transform duration-300 group-hover:scale-105"
//                       />
//                     </div>
//                     <div className="py-2">
//                       <div className="flex flex-wrap items-center gap-1 mb-1">
//                         <span className="px-1.5 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[8px] font-semibold rounded">
//                           {article.category}
//                         </span>
//                         <span className="text-[8px] text-gray-500">
//                           <span className="font-medium">Date</span> {article.date}
//                         </span>
//                       </div>
//                       <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
//                         {article.title}
//                       </h3>
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>

//             {/* List Style News Items */}
//             <div className="space-y-3 mb-6">
//               {featuredNewsData.slice(3).map((article) => (
//                 <Link key={`mobile-list-${article.id}`} href={article.url} className="group block">
//                   <div className="py-2 border-b border-gray-100">
//                     <span className="text-[10px] text-gray-500 mb-1 block">
//                       <span className="font-medium">Date</span> {article.date}
//                     </span>
//                     <h3 className="text-base font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
//                       {article.title}
//                     </h3>
//                   </div>
//                 </Link>
//               ))}
//             </div>

//             {/* Trending News Section - Mobile */}
//             <div className="mb-6">
//               <div className="bg-black">
//                 <h2 className="text-white text-lg font-bold px-4 py-2">
//                   Trending News
//                 </h2>
//               </div>
//               <div className="bg-gray-50 rounded-b-lg">
//                 <div className="divide-y divide-gray-200">
//                   {trendingNewsData.map((item) => (
//                     <Link
//                       key={`mobile-trending-${item.id}`}
//                       href={item.url}
//                       className="flex gap-3 p-3 hover:bg-gray-100 transition-colors group"
//                     >
//                       <div className="relative w-20 h-16 shrink-0 overflow-hidden rounded">
//                         <Image
//                           src={item.image}
//                           alt={item.title}
//                           fill
//                           className="object-cover transition-transform duration-300 group-hover:scale-110"
//                         />
//                       </div>
//                       <div className="flex-1 min-w-0 flex flex-col justify-center">
//                         <span className="inline-block px-1.5 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[8px] font-semibold rounded mb-1 w-fit">
//                           {item.category}
//                         </span>
//                         <h4 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
//                           {item.title}
//                         </h4>
//                       </div>
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Read More Button - Mobile */}
//             {showReadMore && (
//               <div className="flex justify-center">
//                 <Link
//                   href={readMoreUrl}
//                   className="px-8 py-2 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg text-sm"
//                 >
//                   Read More
//                 </Link>
//               </div>
//             )}
//           </div>

//           {/* Tablet Layout (md) */}
//           <div className="hidden md:block lg:hidden">
//             {/* Hero Featured Article */}
//             <Link href={featuredNewsData[0].url} className="group block mb-6">
//               <div className="bg-white overflow-hidden">
//                 <div className="relative aspect-21/9 overflow-hidden rounded-xl">
//                   <Image
//                     src={featuredNewsData[0].image}
//                     alt={featuredNewsData[0].title}
//                     fill
//                     className="object-cover transition-transform duration-300 group-hover:scale-105"
//                   />
//                 </div>
//                 <div className="py-4">
//                   <div className="flex items-center gap-3 mb-2">
//                     <span className="px-3 py-1 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
//                       {featuredNewsData[0].category}
//                     </span>
//                     <span className="text-sm text-gray-500">
//                       <span className="font-medium">Date</span> {featuredNewsData[0].date}
//                     </span>
//                   </div>
//                   <h2 className="text-xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
//                     {featuredNewsData[0].title}
//                   </h2>
//                 </div>
//               </div>
//             </Link>

//             {/* Two Column Grid */}
//             <div className="grid grid-cols-2 gap-6 mb-6">
//               {/* Left Column - News Cards */}
//               <div className="space-y-4">
//                 {[...mainNewsData, ...featuredNewsData.slice(1, 3)].map((article) => (
//                   <Link key={`tablet-left-${article.id}`} href={article.url} className="group block">
//                     <div className="bg-white overflow-hidden hover:shadow-lg transition-shadow duration-300 rounded-lg">
//                       <div className="relative aspect-video overflow-hidden rounded-t-lg">
//                         <Image
//                           src={article.image}
//                           alt={article.title}
//                           fill
//                           className="object-cover transition-transform duration-300 group-hover:scale-105"
//                         />
//                       </div>
//                       <div className="p-3">
//                         <div className="flex flex-wrap items-center gap-2 mb-2">
//                           <span className="px-2 py-0.5 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
//                             {article.category}
//                           </span>
//                           <span className="text-xs text-gray-500">
//                             <span className="font-medium">Date</span> {article.date}
//                           </span>
//                         </div>
//                         <h3 className="text-base font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
//                           {article.title}
//                         </h3>
//                       </div>
//                     </div>
//                   </Link>
//                 ))}
//               </div>

//               {/* Right Column - Trending News */}
//               <div>
//                 <div className="bg-black">
//                   <h2 className="text-white text-lg font-bold px-4 py-2">
//                     Trending News
//                   </h2>
//                 </div>
//                 <div className="bg-gray-50 rounded-b-lg">
//                   <div className="divide-y divide-gray-200">
//                     {trendingNewsData.map((item) => (
//                       <Link
//                         key={`tablet-trending-${item.id}`}
//                         href={item.url}
//                         className="flex gap-3 p-3 hover:bg-gray-100 transition-colors group"
//                       >
//                         <div className="relative w-20 h-16 shrink-0 overflow-hidden rounded">
//                           <Image
//                             src={item.image}
//                             alt={item.title}
//                             fill
//                             className="object-cover transition-transform duration-300 group-hover:scale-110"
//                           />
//                         </div>
//                         <div className="flex-1 min-w-0 flex flex-col justify-center">
//                           <span className="inline-block px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-semibold rounded mb-1 w-fit">
//                             {item.category}
//                           </span>
//                           <h4 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
//                             {item.title}
//                           </h4>
//                         </div>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Read More Button - Tablet */}
//             {showReadMore && (
//               <div className="flex justify-center">
//                 <Link
//                   href={readMoreUrl}
//                   className="px-8 py-2 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
//                 >
//                   Read More
//                 </Link>
//               </div>
//             )}
//           </div>

//           {/* Desktop Layout (lg+) - Original */}
//           <div className="hidden lg:block">
//             <div className="grid grid-cols-12 gap-6">
//               {/* Left Column - Small News Cards */}
//               <div className="col-span-3">
//                 <div className="space-y-6">
//                   {mainNewsData.map((article) => (
//                     <Link key={article.id} href={article.url} className="group block">
//                       <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
//                         <div className="relative aspect-video overflow-hidden">
//                           <Image
//                             src={article.image}
//                             alt={article.title}
//                             fill
//                             className="object-cover transition-transform duration-300 group-hover:scale-105"
//                           />
//                         </div>
//                         <div className="py-1">
//                           <div className="flex flex-col gap-2 mb-1">
//                             <div className="flex flex-row gap-4 mb-1">
//                               <span className="px-3 py-1 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded w-fit">
//                                 {article.category}
//                               </span>
//                               <div className="flex flex-col justify-center">
//                                 <span className="text-xs text-gray-600">
//                                   <span className="font-medium">Date</span> {article.date}
//                                 </span>
//                               </div>
//                             </div>
//                           </div>
//                           <h3 className="text-xl font-bold text-gray-700 group-hover:text-[#00A7B5] transition-colors line-clamp-3">
//                             {article.title}
//                           </h3>
//                         </div>
//                       </div>
//                     </Link>
//                   ))}
//                 </div>
//               </div>

//               {/* Middle Column - Featured Cards */}
//               <div className="col-span-6">
//                 <div className="space-y-2">
//                   {featuredNewsData.slice(0, 2).map((article, index) => (
//                     <Link key={article.id} href={article.url} className="group block">
//                       <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
//                         {index === 0 && (
//                           <div className="relative aspect-video overflow-hidden">
//                             <Image
//                               src={article.image}
//                               alt={article.title}
//                               fill
//                               className="object-cover transition-transform duration-300 group-hover:scale-105"
//                             />
//                           </div>
//                         )}
//                         <div className="p-2">
//                           <div className="flex items-center gap-3 mb-1">
//                             <span className="px-3 py-1 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
//                               {article.category}
//                             </span>
//                             <span className="text-sm text-gray-600">
//                               <span className="font-medium">Date</span> {article.date}
//                             </span>
//                           </div>
//                           <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
//                             {article.title}
//                           </h3>
//                         </div>
//                       </div>
//                     </Link>
//                   ))}
//                 </div>
//               </div>

//               {/* Right Column - Trending News */}
//               <div className="col-span-3">
//                 <div className="sticky top-4">
//                   <div className="bg-gray-800">
//                     <h2 className="text-white text-xl font-bold px-4 py-1">
//                       Trending News
//                     </h2>
//                   </div>
//                   <div className="space-y-3">
//                     {trendingNewsData.map((item) => (
//                       <Link
//                         key={item.id}
//                         href={item.url}
//                         className="flex gap-3 bg-white rounded-lg px-1 py-2 hover:shadow-lg transition-shadow duration-300 group"
//                       >
//                         <div className="relative w-22 h-16 shrink-0 overflow-hidden">
//                           <Image
//                             src={item.image}
//                             alt={item.title}
//                             fill
//                             className="object-cover transition-transform duration-300 group-hover:scale-110"
//                           />
//                         </div>
//                         <div className="flex-1 min-w-0 flex flex-col justify-center">
//                           <span className="inline-block px-2 py-0.5 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-semibold rounded mb-1 w-fit">
//                             {item.category}
//                           </span>
//                           <h4 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
//                             {item.title}
//                           </h4>
//                         </div>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Read More Button - Desktop */}
//             {showReadMore && (
//               <div className="flex justify-center mt-4">
//                 <Link
//                   href={readMoreUrl}
//                   className="px-12 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
//                 >
//                   Read More
//                 </Link>
//               </div>
//             )}
//           </div>

//         </div>
//       </div>
//     </section>
//   )
// }

// export default LatestNews



// 'use client'

// import React from 'react'
// import Image from 'next/image'
// import Link from 'next/link'

// interface NewsArticle {
//   id: number
//   title: string
//   category: string
//   date: string
//   image: string
//   url: string
// }

// interface TrendingNewsItem {
//   id: number
//   title: string
//   category: string
//   image: string
//   url: string
// }

// interface LatestNewsProps {
//   mainNews?: NewsArticle[]
//   trendingNews?: TrendingNewsItem[]
//   showReadMore?: boolean
//   readMoreUrl?: string
// }

// const LatestNews: React.FC<LatestNewsProps> = ({
//   mainNews,
//   trendingNews,
//   showReadMore = true,
//   readMoreUrl = '/news'
// }) => {
//   // Default main news data
//   const defaultMainNews: NewsArticle[] = [
//     {
//       id: 1,
//       title: "PM Modi Unveils India's First Indigenous CAR-T Cancer",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/pm-modi-cart.png',
//       url: '/news/pm-modi-cart-1'
//     },
//     {
//       id: 2,
//       title: "PM Modi Unveils India's First Indigenous CAR-T Cancer",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/pm-modi-cart.png',
//       url: '/news/pm-modi-cart-2'
//     },
//   ]

//   // Featured news data
//   const defaultFeaturedNews: NewsArticle[] = [
//     {
//       id: 3,
//       title: "REC Ltd's ₹3.60 Cr Push Brings Mobile Medical Units To Remote Tripura Districts",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/omega-hospital.png',
//       url: '/news/omega-hospital'
//     },
//     {
//       id: 4,
//       title: "Apollo Hospitals And Coal India Sign MoU To Expand",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/pm-modi-cart.png',
//       url: '/news/apollo-stanford'
//     },
//     {
//       id: 5,
//       title: "Obesity Linked To Rapid Alzheimer's Protein Build-Up",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/pm-modi-cart.png',
//       url: '/news/obesity'
//     },
//     {
//       id: 6,
//       title: "Goa's Health Mission: 800 Camps Deliver Care To Over 20,000 Residents",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/images/news/goa-health.jpg',
//       url: '/news/goa-health'
//     }
//   ]

//   // Default trending news data
//   const defaultTrendingNews: TrendingNewsItem[] = [
//     {
//       id: 1,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Hospitals & Providers',
//       image: '/trending.png',
//       url: '/news/trending-1'
//     },
//     {
//       id: 2,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Hospitals & Providers',
//       image: '/trending.png',
//       url: '/news/trending-2'
//     },
//     {
//       id: 3,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Hospitals & Providers',
//       image: '/trending.png',
//       url: '/news/trending-3'
//     },
//     {
//       id: 4,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Hospitals & Providers',
//       image: '/trending.png',
//       url: '/news/trending-4'
//     },
//     {
//       id: 5,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Hospitals & Providers',
//       image: '/trending.png',
//       url: '/news/trending-5'
//     }
//   ]

//   const mainNewsData = mainNews || defaultMainNews
//   const featuredNewsData = defaultFeaturedNews
//   const trendingNewsData = trendingNews || defaultTrendingNews

//   return (
//     <section className="">
//       <div className="py-8 md:py-12 bg-white">
//         <div className="container mx-auto px-4 max-w-7xl" style={{ fontFamily: "var(--font-ibm)" }}>

//           {/* Mobile Layout */}
//           <div className="lg:hidden">
//             {/* Hero Featured Article */}
//             <Link href={featuredNewsData[0].url} className="group block mb-4">
//               <div className="bg-white overflow-hidden">
//                 <div className="relative aspect-16/10 overflow-hidden rounded-lg">
//                   <Image
//                     src={featuredNewsData[0].image}
//                     alt={featuredNewsData[0].title}
//                     fill
//                     className="object-cover transition-transform duration-300 group-hover:scale-105"
//                   />
//                 </div>
//                 <div className="py-3">
//                   <div className="flex items-center gap-3 mb-2">
//                     <span className="px-2 py-0.5 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-semibold rounded">
//                       {featuredNewsData[0].category}
//                     </span>
//                     <span className="text-xs text-gray-500">
//                       <span className="font-medium">Date</span> {featuredNewsData[0].date}
//                     </span>
//                   </div>
//                   <h2 className="text-lg font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
//                     {featuredNewsData[0].title}
//                   </h2>
//                 </div>
//               </div>
//             </Link>

//             {/* Two Column Grid - Small Cards */}
//             <div className="grid grid-cols-2 gap-3 mb-4">
//               {featuredNewsData.slice(1, 3).map((article) => (
//                 <Link key={`mobile-grid-${article.id}`} href={article.url} className="group block">
//                   <div className="bg-white overflow-hidden">
//                     <div className="relative aspect-4/3 overflow-hidden rounded-lg">
//                       <Image
//                         src={article.image}
//                         alt={article.title}
//                         fill
//                         className="object-cover transition-transform duration-300 group-hover:scale-105"
//                       />
//                     </div>
//                     <div className="py-2">
//                       <div className="flex flex-wrap items-center gap-1 mb-1">
//                         <span className="px-1.5 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[8px] font-semibold rounded">
//                           {article.category}
//                         </span>
//                         <span className="text-[8px] text-gray-500">
//                           <span className="font-medium">Date</span> {article.date}
//                         </span>
//                       </div>
//                       <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
//                         {article.title}
//                       </h3>
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>

//             {/* List Style News Items */}
//             <div className="space-y-3 mb-6">
//               {featuredNewsData.slice(3).map((article) => (
//                 <Link key={`mobile-list-${article.id}`} href={article.url} className="group block">
//                   <div className="py-2 border-b border-gray-100">
//                     <span className="text-[10px] text-gray-500 mb-1 block">
//                       <span className="font-medium">Date</span> {article.date}
//                     </span>
//                     <h3 className="text-base font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
//                       {article.title}
//                     </h3>
//                   </div>
//                 </Link>
//               ))}
//             </div>

//             {/* Trending News Section - Mobile */}
//             <div className="mb-6">
//               <div className="bg-black">
//                 <h2 className="text-white text-lg font-bold px-4 py-2">
//                   Trending News
//                 </h2>
//               </div>
//               <div className="bg-gray-50 rounded-b-lg">
//                 <div className="divide-y divide-gray-200">
//                   {trendingNewsData.map((item) => (
//                     <Link
//                       key={`mobile-trending-${item.id}`}
//                       href={item.url}
//                       className="flex gap-3 p-3 hover:bg-gray-100 transition-colors group"
//                     >
//                       <div className="relative w-20 h-16 shrink-0 overflow-hidden rounded">
//                         <Image
//                           src={item.image}
//                           alt={item.title}
//                           fill
//                           className="object-cover transition-transform duration-300 group-hover:scale-110"
//                         />
//                       </div>
//                       <div className="flex-1 min-w-0 flex flex-col justify-center">
//                         <span className="inline-block px-1.5 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[8px] font-semibold rounded mb-1 w-fit">
//                           {item.category}
//                         </span>
//                         <h4 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
//                           {item.title}
//                         </h4>
//                       </div>
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Read More Button - Mobile */}
//             {/* {showReadMore && (
//               <div className="flex justify-center">
//                 <Link
//                   href={readMoreUrl}
//                   className="px-8 py-2 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg text-sm"
//                 >
//                   Read More
//                 </Link>
//               </div>
//             )} */}
//           </div>

//           {/* Tablet Layout (md) */}
//           <div className="hidden md:block lg:hidden">
//             {/* Hero Featured Article */}
//             <Link href={featuredNewsData[0].url} className="group block mb-6">
//               <div className="bg-white overflow-hidden">
//                 <div className="relative aspect-21/9 overflow-hidden rounded-xl">
//                   <Image
//                     src={featuredNewsData[0].image}
//                     alt={featuredNewsData[0].title}
//                     fill
//                     className="object-cover transition-transform duration-300 group-hover:scale-105"
//                   />
//                 </div>
//                 <div className="py-4">
//                   <div className="flex items-center gap-3 mb-2">
//                     <span className="px-3 py-1 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
//                       {featuredNewsData[0].category}
//                     </span>
//                     <span className="text-sm text-gray-500">
//                       <span className="font-medium">Date</span> {featuredNewsData[0].date}
//                     </span>
//                   </div>
//                   <h2 className="text-xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
//                     {featuredNewsData[0].title}
//                   </h2>
//                 </div>
//               </div>
//             </Link>

//             {/* Two Column Grid */}
//             <div className="grid grid-cols-2 gap-6 mb-6">
//               {/* Left Column - News Cards */}
//               <div className="space-y-4">
//                 {[...mainNewsData, ...featuredNewsData.slice(1, 3)].map((article) => (
//                   <Link key={`tablet-left-${article.id}`} href={article.url} className="group block">
//                     <div className="bg-white overflow-hidden hover:shadow-lg transition-shadow duration-300 rounded-lg">
//                       <div className="relative aspect-video overflow-hidden rounded-t-lg">
//                         <Image
//                           src={article.image}
//                           alt={article.title}
//                           fill
//                           className="object-cover transition-transform duration-300 group-hover:scale-105"
//                         />
//                       </div>
//                       <div className="p-3">
//                         <div className="flex flex-wrap items-center gap-2 mb-2">
//                           <span className="px-2 py-0.5 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
//                             {article.category}
//                           </span>
//                           <span className="text-xs text-gray-500">
//                             <span className="font-medium">Date</span> {article.date}
//                           </span>
//                         </div>
//                         <h3 className="text-base font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
//                           {article.title}
//                         </h3>
//                       </div>
//                     </div>
//                   </Link>
//                 ))}
//               </div>

//               {/* Right Column - Trending News */}
//               <div>
//                 <div className="bg-black">
//                   <h2 className="text-white text-lg font-bold px-4 py-2">
//                     Trending News
//                   </h2>
//                 </div>
//                 <div className="bg-gray-50 rounded-b-lg">
//                   <div className="divide-y divide-gray-200">
//                     {trendingNewsData.map((item) => (
//                       <Link
//                         key={`tablet-trending-${item.id}`}
//                         href={item.url}
//                         className="flex gap-3 p-3 hover:bg-gray-100 transition-colors group"
//                       >
//                         <div className="relative w-20 h-16 shrink-0 overflow-hidden rounded">
//                           <Image
//                             src={item.image}
//                             alt={item.title}
//                             fill
//                             className="object-cover transition-transform duration-300 group-hover:scale-110"
//                           />
//                         </div>
//                         <div className="flex-1 min-w-0 flex flex-col justify-center">
//                           <span className="inline-block px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-semibold rounded mb-1 w-fit">
//                             {item.category}
//                           </span>
//                           <h4 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
//                             {item.title}
//                           </h4>
//                         </div>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Read More Button - Tablet */}
//             {/* {showReadMore && (
//               <div className="flex justify-center">
//                 <Link
//                   href={readMoreUrl}
//                   className="px-8 py-2 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
//                 >
//                   Read More
//                 </Link>
//               </div>
//             )} */}
//           </div>

//           {/* Desktop Layout (lg+) - Original */}
//           <div className="hidden lg:block">
//             <div className="grid grid-cols-12 gap-6">
//               {/* Left Column - Small News Cards */}
//               <div className="col-span-3">
//                 <div className="space-y-6">
//                   {mainNewsData.map((article) => (
//                     <Link key={article.id} href={article.url} className="group block">
//                       <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
//                         <div className="relative aspect-video overflow-hidden">
//                           <Image
//                             src={article.image}
//                             alt={article.title}
//                             fill
//                             className="object-cover transition-transform duration-300 group-hover:scale-105"
//                           />
//                         </div>
//                         <div className="py-1">
//                           <div className="flex flex-col gap-2 mb-1">
//                             <div className="flex flex-row gap-4 mb-1">
//                               <span className="px-3 py-1 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded w-fit">
//                                 {article.category}
//                               </span>
//                               <div className="flex flex-col justify-center">
//                                 <span className="text-xs text-gray-600">
//                                   <span className="font-medium">Date</span> {article.date}
//                                 </span>
//                               </div>
//                             </div>
//                           </div>
//                           <h3 className="text-xl font-bold text-gray-700 group-hover:text-[#00A7B5] transition-colors line-clamp-3">
//                             {article.title}
//                           </h3>
//                         </div>
//                       </div>
//                     </Link>
//                   ))}
//                 </div>
//               </div>

//               {/* Middle Column - Featured Cards */}
//               <div className="col-span-6">
//                 <div className="space-y-2">
//                   {/* First Featured Article - Large Image */}
//                   <Link href={featuredNewsData[0].url} className="group block">
//                     <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
//                       <div className="relative aspect-video overflow-hidden">
//                         <Image
//                           src={featuredNewsData[0].image}
//                           alt={featuredNewsData[0].title}
//                           fill
//                           className="object-cover transition-transform duration-300 group-hover:scale-105"
//                         />
//                       </div>
//                       <div className="p-2">
//                         <div className="flex items-center gap-3 mb-1">
//                           <span className="px-3 py-1 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
//                             {featuredNewsData[0].category}
//                           </span>
//                           <span className="text-sm text-gray-600">
//                             <span className="font-medium">Date</span> {featuredNewsData[0].date}
//                           </span>
//                         </div>
//                         <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
//                           {featuredNewsData[0].title}
//                         </h3>
//                       </div>
//                     </div>
//                   </Link>

//                   {/* Second Featured Article - Small Thumbnail with Text */}
//                   <Link href={featuredNewsData[1].url} className="group block">
//                     <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
//                       <div className="p-2 flex gap-4 items-start">
//                         {/* Small Thumbnail Image */}
//                         <div className="relative w-24 h-20 shrink-0 overflow-hidden rounded-lg">
//                           <Image
//                             src={featuredNewsData[1].image}
//                             alt={featuredNewsData[1].title}
//                             fill
//                             className="object-cover transition-transform duration-300 group-hover:scale-105"
//                           />
//                         </div>
//                         {/* Text Content */}
//                         <div className="flex-1">
//                           <div className="flex items-center gap-3 mb-1">
//                             <span className="px-3 py-1 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
//                               {featuredNewsData[1].category}
//                             </span>
//                             <span className="text-sm text-gray-600">
//                               <span className="font-medium">Date</span> {featuredNewsData[1].date}
//                             </span>
//                           </div>
//                           <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
//                             {featuredNewsData[1].title}
//                           </h3>
//                         </div>
//                       </div>
//                     </div>
//                   </Link>
//                 </div>
//               </div>

//               {/* Right Column - Trending News */}
//               <div className="col-span-3">
//                 <div className="sticky top-4">
//                   <div className="bg-gray-800">
//                     <h2 className="text-white text-xl font-bold px-4 py-1">
//                       Trending News
//                     </h2>
//                   </div>
//                   <div className="space-y-3">
//                     {trendingNewsData.map((item) => (
//                       <Link
//                         key={item.id}
//                         href={item.url}
//                         className="flex gap-3 bg-white rounded-lg px-1 py-2 hover:shadow-lg transition-shadow duration-300 group"
//                       >
//                         <div className="relative w-22 h-16 shrink-0 overflow-hidden">
//                           <Image
//                             src={item.image}
//                             alt={item.title}
//                             fill
//                             className="object-cover transition-transform duration-300 group-hover:scale-110"
//                           />
//                         </div>
//                         <div className="flex-1 min-w-0 flex flex-col justify-center">
//                           <span className="inline-block px-2 py-0.5 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-semibold rounded mb-1 w-fit">
//                             {item.category}
//                           </span>
//                           <h4 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
//                             {item.title}
//                           </h4>
//                         </div>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Read More Button - Desktop */}
//             {/* {showReadMore && (
//               <div className="flex justify-center mt-4">
//                 <Link
//                   href={readMoreUrl}
//                   className="px-12 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
//                 >
//                   Read More
//                 </Link>
//               </div>
//             )} */}
//           </div>

//         </div>
//       </div>
//     </section>
//   )
// }

// export default LatestNews



'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import axios, { AxiosError } from 'axios'

interface Section {
  id: number
  name: string
  slug: string
}

interface Subsection {
  id: number
  name: string
  slug: string
}

interface Tag {
  id: number
  name: string
  slug: string
}

interface ApiNewsItem {
  id: number
  title: string
  subtitle: string
  author_id: string | null
  author_name: string
  date: string
  hero_image: string | null
  is_trending: boolean
  status: string
  seo_title: string
  seo_description: string
  seo_keywords: string | null
  created_at: string
  updated_at: string
  news_type: string
  slug: string
  url: string | null
  sections: Section[]
  subsections: Subsection[]
  tags: Tag[]
}

interface ApiResponse {
  total: number
  count: number
  news: ApiNewsItem[]
}

interface NewsArticle {
  id: number
  title: string
  // alt: string
  category: string
  date: string
  image: string
  url: string
}

interface TrendingNewsItem {
  id: number
  title: string
  category: string
  image: string
  url: string
}

interface NewsGridSectionProps {
  showReadMore?: boolean
  readMoreUrl?: string
}

const NewsGridSection: React.FC<NewsGridSectionProps> = ({
  showReadMore = true,
  readMoreUrl = '/News'
}) => {
  const [leftColumnNews, setLeftColumnNews] = useState<NewsArticle[]>([])
  const [middleColumnNews, setMiddleColumnNews] = useState<NewsArticle[]>([])
  const [trendingNews, setTrendingNews] = useState<TrendingNewsItem[]>([])
  const [allFeaturedNews, setAllFeaturedNews] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  // Helper function to format date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    const day = date.getDate().toString().padStart(2, '0')
    const month = date.toLocaleString('en-US', { month: 'short' })
    const year = date.getFullYear()
    return `${day}, ${month} ${year}`
  }

  // Helper function to get category from sections
  const getCategory = (sections: Section[]): string => {
    return sections.length > 0 ? sections[0].name : 'General'
  }

  // Helper function to transform API news item to NewsArticle
  const transformToNewsArticle = (item: ApiNewsItem): NewsArticle => ({
    id: item.id,
    title: item.title,
    // alt: item.alt,
    category: getCategory(item.sections),
    date: formatDate(item.date),
    image: item.hero_image || '/placeholder-news.png',
    url: `/news/${item.slug}`
  })

  // Helper function to transform API news item to TrendingNewsItem
  const transformToTrendingItem = (item: ApiNewsItem): TrendingNewsItem => ({
    id: item.id,
    title: item.title,
    category: getCategory(item.sections),
    image: item.hero_image || '/placeholder-news.png',
    url: `/news/${item.slug}`
  })

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await axios.get<ApiResponse>(`${process.env.NEXT_PUBLIC_API_URL}/api/news`, {
          timeout: 10000,
          headers: {
            'Content-Type': 'application/json'
          }
        })

        const { news } = response.data
        console.log("News data: ", news)
        // Filter only published news
        const publishedNews = news.filter(item => item.status === 'published')

        // Sort by date (newest first) - using created_at for most accurate ordering
        const sortedNews = [...publishedNews].sort((a, b) => {
          const dateA = new Date(a.created_at || a.date).getTime()
          const dateB = new Date(b.created_at || b.date).getTime()
          return dateB - dateA // Descending order (newest first)
        })

        // Separate trending and non-trending news
        const trendingItems = sortedNews.filter(item => item.is_trending)
        const nonTrendingItems = sortedNews.filter(item => !item.is_trending)

        // Set trending news (up to 5 items)
        const trendingTransformed = trendingItems.slice(0, 5).map(transformToTrendingItem)
        setTrendingNews(trendingTransformed)

        // For non-trending sections, pick items by position (skipping trending IDs)
        // Left column: first 2 non-trending items
        const leftItems = nonTrendingItems.slice(0, 2).map(transformToNewsArticle)
        setLeftColumnNews(leftItems)

        // Middle column: next 2 non-trending items (positions 3 and 4)
        const middleItems = nonTrendingItems.slice(2, 4).map(transformToNewsArticle)
        setMiddleColumnNews(middleItems)

        // All featured news for mobile/tablet layouts (up to 6 items)
        const allFeatured = nonTrendingItems.slice(0, 6).map(transformToNewsArticle)
        setAllFeaturedNews(allFeatured)

      } catch (err) {
        const axiosError = err as AxiosError

        if (axiosError.response) {
          setError(`Server error: ${axiosError.response.status} - ${axiosError.response.statusText}`)
        } else if (axiosError.request) {
          setError('Unable to reach the server. Please check your connection.')
        } else if (axiosError.code === 'ECONNABORTED') {
          setError('Request timed out. Please try again.')
        } else {
          setError('An unexpected error occurred.')
        }

        console.error('Error fetching news:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [])

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <div className="animate-pulse">
      <div className="bg-gray-200 aspect-video rounded-lg mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
      <div className="h-6 bg-gray-200 rounded w-3/4"></div>
    </div>
  )

  if (loading) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="py-8 md:py-12 rounded-t-[20px] sm:rounded-t-[40px] bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <LoadingSkeleton key={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="py-8 md:py-12 rounded-t-[20px] sm:rounded-t-[40px] bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center py-12">
              <p className="text-red-500 text-lg mb-4">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-[#00A7B5] text-white rounded-full hover:bg-[#008a96] transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Check if we have any data to display
  const hasNews = allFeaturedNews.length > 0 || trendingNews.length > 0

  if (!hasNews) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="py-8 md:py-12 rounded-t-[20px] sm:rounded-t-[40px] bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No news available at the moment.</p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-[#EBF2F3]">
      <div className="py-8 md:py-8 bg-white">
        <div className="container mx-auto px-4 max-w-7xl" style={{ fontFamily: "var(--font-ibm)" }}>

          {/* Mobile Layout */}
          <div className="lg:hidden">
            {/* Hero Featured Article */}
            {allFeaturedNews[0] && (
              <Link href={allFeaturedNews[0].url} className="group block mb-4">
                <div className="bg-white overflow-hidden">
                  <div className="relative aspect-16/10 overflow-hidden rounded-lg">
                    <Image
                      src={allFeaturedNews[0].image}
                      alt={allFeaturedNews[0].title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="py-3">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-semibold rounded">
                        {allFeaturedNews[0].category}
                      </span>
                      <span className="text-xs text-gray-500">
                        <span className="font-medium">Date</span> {allFeaturedNews[0].date}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
                      {allFeaturedNews[0].title}
                    </h2>
                  </div>
                </div>
              </Link>
            )}

            {/* Two Column Grid - Small Cards */}
            {allFeaturedNews.slice(1, 3).length > 0 && (
              <div className="grid grid-cols-2 gap-3 mb-4">
                {allFeaturedNews.slice(1, 3).map((article, index) => (
                  <Link key={`mobile-grid-${index}-${article.id}`} href={article.url} className="group block">
                    <div className="bg-white overflow-hidden">
                      <div className="relative aspect-video overflow-hidden rounded-lg">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="py-2">
                        <div className="flex flex-wrap justify-between items-center gap-1 mb-1">
                          <span className="px-1.5 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[8px] font-semibold rounded">
                            {article.category}
                          </span>
                          <span className="text-[8px] text-gray-500">
                            <span className="font-medium">Date</span> {article.date}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* List Style News Items */}
            {allFeaturedNews.slice(3).length > 0 && (
              <div className="space-y-4 mb-6">
                {allFeaturedNews.slice(3).map((article, index) => (
                  <Link
                    key={`mobile-list-${index}-${article.id}`}
                    href={article.url}
                    className="group flex items-start gap-3"
                  >
                    {/* Left Image */}
                    <div className="relative w-28 h-20 overflow-hidden rounded-md shrink-0">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-fit transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Right Content */}
                    <div className="flex flex-col">
                      {/* Category Badge */}
                      <span className="text-[8px] font-medium text-[#00A7B5] border border-[#00A7B5] px-1.5 py-0.5 rounded w-fit mb-1 pr-1">
                        {article.category}
                      </span>

                      {/* Title */}
                      <h3 className="text-sm font-bold text-gray-900 leading-tighter group-hover:text-[#00A7B5] transition-colors">
                        {article.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Trending News Section - Mobile */}
            {trendingNews.length > 0 && (
              <div className="mb-6">
                <div className="bg-black">
                  <h2 className="text-white text-lg font-bold px-4 py-2">
                    Trending News
                  </h2>
                </div>
                <div className="bg-gray-50 rounded-b-lg">
                  <div className="divide-y divide-gray-200">
                    {trendingNews.map((item, index) => (
                      <Link
                        key={`mobile-trending-${index}-${item.id}`}
                        href={item.url}
                        className="flex gap-3 p-3 hover:bg-gray-100 transition-colors group"
                      >
                        <div className="relative w-26 h-16 shrink-0 overflow-hidden rounded">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                          <span className="inline-block px-1.5 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[8px] font-semibold rounded mb-1 w-fit">
                            {item.category}
                          </span>
                          <h4 className="text-base font-bold text-gray-900 line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
                            {item.title}
                          </h4>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Read More Button - Mobile */}
            {showReadMore && (
              <div className="flex justify-center">
                <Link
                  href={readMoreUrl}
                  className="px-8 py-2 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg text-sm"
                >
                  Read More
                </Link>
              </div>
            )}
          </div>

          {/* Tablet Layout (md) */}
          <div className="hidden md:block lg:hidden">
            {/* Hero Featured Article */}
            {allFeaturedNews[0] && (
              <Link href={allFeaturedNews[0].url} className="group block mb-6">
                <div className="bg-white overflow-hidden">
                  <div className="relative aspect-21/9 overflow-hidden rounded-xl">
                    <Image
                      src={allFeaturedNews[0].image}
                      alt={allFeaturedNews[0].title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="py-4">
                    <div className="flex items-center gap-3 mb-2 justify-between">
                      <span className="px-3 py-1 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                        {allFeaturedNews[0].category}
                      </span>
                      <span className="text-sm text-gray-500">
                        <span className="font-medium">Date</span> {allFeaturedNews[0].date}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
                      {allFeaturedNews[0].title}
                    </h2>
                  </div>
                </div>
              </Link>
            )}

            {/* Two Column Grid */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              {/* Left Column - News Cards */}
              {allFeaturedNews.slice(1, 5).length > 0 && (
                <div className="space-y-4">
                  {allFeaturedNews.slice(1, 5).map((article, index) => (
                    <Link key={`tablet-left-${index}-${article.id}`} href={article.url} className="group block">
                      <div className="bg-white overflow-hidden hover:shadow-lg transition-shadow duration-300 rounded-lg">
                        <div className="relative aspect-video overflow-hidden rounded-t-lg">
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-3">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                              {article.category}
                            </span>
                            <span className="text-xs text-gray-500">
                              <span className="font-medium">Date</span> {article.date}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
                            {article.title}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* Right Column - Trending News */}
              {trendingNews.length > 0 && (
                <div>
                  <div className="bg-black">
                    <h2 className="text-white text-lg font-bold px-4 py-2">
                      Trending News
                    </h2>
                  </div>
                  <div className="bg-gray-50 rounded-b-lg">
                    <div className="divide-y divide-gray-200">
                      {trendingNews.map((item, index) => (
                        <Link
                          key={`tablet-trending-${index}-${item.id}`}
                          href={item.url}
                          className="flex gap-3 p-3 hover:bg-gray-100 transition-colors group"
                        >
                          <div className="relative w-20 h-16 shrink-0 overflow-hidden rounded">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                          </div>
                          <div className="flex-1 min-w-0 flex flex-col justify-center">
                            <span className="inline-block px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-semibold rounded mb-1 w-fit">
                              {item.category}
                            </span>
                            <h4 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
                              {item.title}
                            </h4>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Read More Button - Tablet */}
            {showReadMore && (
              <div className="flex justify-center">
                <Link
                  href={readMoreUrl}
                  className="px-8 py-2 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
                >
                  Read More
                </Link>
              </div>
            )}
          </div>

          {/* Desktop Layout (lg+) - Original */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-12 gap-6">
              {/* Left Column - Small News Cards (IDs 1, 2 or first 2 non-trending) */}
              <div className="col-span-3">
                {leftColumnNews.length > 0 && (
                  <div className="space-y-6">
                    {leftColumnNews.map((article, index) => (
                      <Link key={`desktop-left-${index}-${article.id}`} href={article.url} className="group block">
                        <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
                          <div className="relative aspect-video overflow-hidden">
                            <Image
                              src={article.image}
                              alt={article.title}
                              fill
                              className="transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="py-1">
                            <div className="flex flex-col gap-2 mb-1">
                              <div className="flex items-center justify-between w-full mb-1">
                                <span className="px-3 py-1 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                                  {article.category}
                                </span>

                                <span className="text-xs text-gray-500">
                                  <span className="font-medium mr-1">Date</span> {article.date}
                                </span>
                              </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-700 group-hover:text-[#00A7B5] transition-colors line-clamp-3">
                              {article.title}
                            </h3>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Middle Column - Featured Cards (IDs 3, 4 or next 2 non-trending) */}
              <div className="col-span-6">
                <div className="space-y-2">
                  {/* First Featured Article - Large Image */}
                  {middleColumnNews[0] && (
                    <Link href={middleColumnNews[0].url} className="group block">
                      <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        <div className="relative aspect-video overflow-hidden">
                          <Image
                            src={middleColumnNews[0].image}
                            alt={middleColumnNews[0].title}
                            fill
                            className="transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-2">
                          <div className="flex items-center justify-between w-full mb-1">
                            <span className="px-3 py-1 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                              {middleColumnNews[0].category}
                            </span>

                            <span className="text-xs text-gray-500">
                              <span className="font-medium mr-1">Date</span> {middleColumnNews[0].date}
                            </span>
                          </div>

                          <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
                            {middleColumnNews[0].title}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  )}

                  {/* Second Featured Article - Small Thumbnail with Text */}
                  {middleColumnNews[1] && (
                    <Link href={middleColumnNews[1].url} className="group block">
                      <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        <div className="p-2 flex gap-4 items-start">
                          {/* Small Thumbnail Image */}
                          <div className="relative w-32 h-20 shrink-0 overflow-hidden">
                            <Image
                              src={middleColumnNews[1].image}
                              alt={middleColumnNews[1].title}
                              fill
                              className="transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          {/* Text Content */}
                          <div className="flex-1">
                            <div className="flex items-center justify-between w-full mb-1">
                              <span className="px-3 py-1 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                                {middleColumnNews[1].category}
                              </span>

                              <span className="text-xs text-gray-500">
                                <span className="font-medium mr-1">Date</span> {middleColumnNews[1].date}
                              </span>
                            </div>

                            <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
                              {middleColumnNews[1].title}
                            </h3>
                          </div>
                        </div>
                      </div>
                    </Link>
                  )}
                </div>
              </div>

              {/* Right Column - Trending News */}
              <div className="col-span-3">
                <div className="sticky top-4">
                  <div className="bg-gray-800">
                    <h2 className="text-white text-xl font-bold px-4 py-1">
                      Trending News
                    </h2>
                  </div>
                  {trendingNews.length > 0 ? (
                    <div className="space-y-3">
                      {trendingNews.map((item, index) => (
                        <Link
                          key={`desktop-trending-${index}-${item.id}`}
                          href={item.url}
                          className="flex gap-3 bg-white rounded-lg px-1 py-2 hover:shadow-lg transition-shadow duration-300 group"
                        >
                          <div className="relative w-26 h-[70px] shrink-0 overflow-hidden aspect-video">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              className="transition-transform duration-300 group-hover:scale-110"
                            />
                          </div>
                          <div className="flex-1 min-w-0 flex flex-col justify-center">
                            <span className="inline-block px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-semibold rounded mb-1 w-fit">
                              {item.category}
                            </span>
                            <h4 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
                              {item.title}
                            </h4>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-gray-500">
                      <p>No trending news available</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default NewsGridSection