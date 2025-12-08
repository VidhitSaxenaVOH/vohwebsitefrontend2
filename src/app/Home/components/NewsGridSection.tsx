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

// interface NewsGridSectionProps {
//   mainNews?: NewsArticle[]
//   trendingNews?: TrendingNewsItem[]
//   showReadMore?: boolean
//   readMoreUrl?: string
// }

// const NewsGridSection: React.FC<NewsGridSectionProps> = ({
//   mainNews,
//   trendingNews,
//   showReadMore = true,
//   readMoreUrl = '/news'
// }) => {
//   // Default main news data - 3 items for left column
//   const defaultMainNews: NewsArticle[] = [
//     {
//       id: 1,
//       title: "PM Modi Unveils India's First Indigenous CAR-T Cancer",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/images/news/pm-modi-cart.jpg',
//       url: '/news/pm-modi-cart-1'
//     },
//     {
//       id: 2,
//       title: "PM Modi Unveils India's First Indigenous CAR-T Cancer",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/images/news/pm-modi-cart-2.jpg',
//       url: '/news/pm-modi-cart-2'
//     },
    
//   ]

//   // Featured news data - 2 items for middle column
//   const defaultFeaturedNews: NewsArticle[] = [
//     {
//       id: 3,
//       title: "Omega Hospitals Acquires Cytecare, Marking Major Expansion Into Bengaluru's Oncology Market",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/images/news/omega-hospital.jpg',
//       url: '/news/omega-hospital'
//     },
//     {
//       id: 4,
//       title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
//       category: 'Pharma',
//       date: '06, Nov 2025',
//       image: '/images/news/apollo-stanford.jpg',
//       url: '/news/apollo-stanford'
//     }
//   ]

//   // Default trending news data
//   const defaultTrendingNews: TrendingNewsItem[] = [
//     {
//       id: 1,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Healthtech',
//       image: '/images/trending/trending-1.jpg',
//       url: '/news/trending-1'
//     },
//     {
//       id: 2,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Healthtech',
//       image: '/images/trending/trending-2.jpg',
//       url: '/news/trending-2'
//     },
//     {
//       id: 3,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Healthtech',
//       image: '/images/trending/trending-3.jpg',
//       url: '/news/trending-3'
//     },
//     {
//       id: 4,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Healthtech',
//       image: '/images/trending/trending-4.jpg',
//       url: '/news/trending-4'
//     },
//     {
//       id: 5,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Healthtech',
//       image: '/images/trending/trending-5.jpg',
//       url: '/news/trending-5'
//     }
//   ]

//   const mainNewsData = mainNews || defaultMainNews
//   const featuredNewsData = defaultFeaturedNews
//   const trendingNewsData = trendingNews || defaultTrendingNews

//   return (
//     <section className="py-8 md:py-12 bg-white">
//       <div className="container mx-auto px-4 max-w-7xl">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
//           {/* Left Column - 3 Small News Cards */}
//           <div className="lg:col-span-3">
//             <div className="space-y-6">
//               {mainNewsData.map((article) => (
//                 <Link
//                   key={article.id}
//                   href={article.url}
//                   className="group block"
//                 >
//                   <div className="bg-white rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
//                     {/* Image */}
//                     <div className="relative aspect-[4/3] overflow-hidden">
//                       <Image
//                         src={article.image}
//                         alt={article.title}
//                         fill
//                         className="object-cover transition-transform duration-300 group-hover:scale-105"
//                       />
//                     </div>

//                     {/* Content */}
//                     <div className="p-4">
//                       <div className="flex flex-col gap-2 mb-3">
//                         <div className="flex flex-row gap-2 mb-3">
//                             <span className="px-3 py-1 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-xs font-semibold rounded w-fit">
//                           {article.category}
//                         </span>
//                         <span className="text-xs text-gray-600">
//                           <span className="font-medium">Date</span> {article.date}
//                         </span>
//                         </div>
                        
//                       </div>
//                       <h3 className="text-base font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors line-clamp-3">
//                         {article.title}
//                       </h3>
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           </div>

//           {/* Middle Column - 2 Large Featured Cards */}
//           <div className="lg:col-span-6">
//             <div className="space-y-6">
//               {featuredNewsData.map((article) => (
//                 <Link
//                   key={article.id}
//                   href={article.url}
//                   className="group block"
//                 >
//                   <div className="bg-white rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
//                     {/* Image */}
//                     <div className="relative aspect-video overflow-hidden">
//                       <Image
//                         src={article.image}
//                         alt={article.title}
//                         fill
//                         className="object-cover transition-transform duration-300 group-hover:scale-105"
//                       />
//                     </div>

//                     {/* Content */}
//                     <div className="p-6">
//                       <div className="flex items-center gap-3 mb-3">
//                         <span className="px-3 py-1 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-xs font-semibold rounded">
//                           {article.category}
//                         </span>
//                         <span className="text-sm text-gray-600">
//                           <span className="font-medium">Date</span> {article.date}
//                         </span>
//                       </div>
//                       <h3 className="text-xl md:text-2xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
//                         {article.title}
//                       </h3>
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           </div>

//           {/* Right Column - Trending News */}
//           <div className="lg:col-span-3">
//             <div className="sticky top-4">
//               <div className="bg-gray-800">
//                 <h2 className="text-white text-xl font-bold px-4 py-1">
//                   Trending News
//                 </h2>
//               </div>
//               <div className=" p-3 space-y-3">
//                 {trendingNewsData.map((item) => (
//                   <Link
//                     key={item.id}
//                     href={item.url}
//                     className="flex gap-3 bg-white rounded-lg p-2 hover:shadow-lg transition-shadow duration-300 group"
//                   >
//                     {/* Thumbnail */}
//                     <div className="relative w-28 h-20 shrink-0 rounded overflow-hidden">
//                       <Image
//                         src={item.image}
//                         alt={item.title}
//                         fill
//                         className="object-cover transition-transform duration-300 group-hover:scale-110"
//                       />
//                     </div>

//                     {/* Content */}
//                     <div className="flex-1 min-w-0 flex flex-col justify-center">
//                       <span className="inline-block px-2 py-0.5 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-[10px] font-semibold rounded mb-1 w-fit">
//                         {item.category}
//                       </span>
//                       <h4 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
//                         {item.title}
//                       </h4>
//                     </div>
//                   </Link>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Read More Button */}
//         {showReadMore && (
//           <div className="flex justify-center mt-12">
//             <Link
//               href={readMoreUrl}
//               className="px-12 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
//             >
//               Read More
//             </Link>
//           </div>
//         )}
//       </div>
//     </section>
//   )
// }

// export default NewsGridSection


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

// interface NewsGridSectionProps {
//   mainNews?: NewsArticle[]
//   trendingNews?: TrendingNewsItem[]
//   showReadMore?: boolean
//   readMoreUrl?: string
// }

// const NewsGridSection: React.FC<NewsGridSectionProps> = ({
//   mainNews,
//   trendingNews,
//   showReadMore = true,
//   readMoreUrl = '/news'
// }) => {
//   // Default main news data - 3 items for left column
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

//   // Featured news data - 2 items for middle column
//   const defaultFeaturedNews: NewsArticle[] = [
//     {
//       id: 3,
//       title: "Omega Hospitals Acquires Cytecare, Marking Major Expansion Into Bengaluru's Oncology Market",
//       category: 'Hospitals & Providers',
//       date: '06, Nov 2025',
//       image: '/omega-hospital.png',
//       url: '/news/omega-hospital'
//     },
//     {
//       id: 4,
//       title: "12 Apollo Experts Featured in Stanford's 2025 Global Top 2% Scientists List",
//       category: 'Pharma',
//       date: '06, Nov 2025',
//       image: '/images/news/apollo-stanford.jpg',
//       url: '/news/apollo-stanford'
//     }
//   ]

//   // Default trending news data
//   const defaultTrendingNews: TrendingNewsItem[] = [
//     {
//       id: 1,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Healthtech',
//       image: '/trending.png',
//       url: '/news/trending-1'
//     },
//     {
//       id: 2,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Healthtech',
//       image: '/trending.png',
//       url: '/news/trending-2'
//     },
//     {
//       id: 3,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Healthtech',
//       image: '/trending.png',
//       url: '/news/trending-3'
//     },
//     {
//       id: 4,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Healthtech',
//       image: '/trending.png',
//       url: '/news/trending-4'
//     },
//     {
//       id: 5,
//       title: "12 Apollo Experts Featured in Stanford's",
//       category: 'Healthtech',
//       image: '/trending.png',
//       url: '/news/trending-5'
//     }
//   ]

//   const mainNewsData = mainNews || defaultMainNews
//   const featuredNewsData = defaultFeaturedNews
//   const trendingNewsData = trendingNews || defaultTrendingNews

//   return (
//     <section className="bg-[#EBF2F3] ">
//       <div className="py-8 md:py-12 rounded-t-[40px] bg-white">
//         <div className="container mx-auto px-4 max-w-7xl">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

//           {/* Left Column - 3 Small News Cards */}
//           <div className="lg:col-span-3">
//             <div className="space-y-6">
//               {mainNewsData.map((article) => (
//                 <Link key={article.id} href={article.url} className="group block">
//                   <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
//                     <div className="relative aspect-video overflow-hidden">
//                       <Image
//                         src={article.image}
//                         alt={article.title}
//                         fill
//                         className="object-cover transition-transform duration-300 group-hover:scale-105"
//                       />
//                     </div>
//                     <div className="py-1">
//                       <div className="flex flex-col gap-2 mb-1">
//                         <div className="flex flex-row gap-4 mb-1">
//                           <span className="px-3 py-1 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-xs font-semibold rounded w-fit">
//                             {article.category}
//                           </span>
//                           <div className='flex flex-col justify-center'>
//                             <span className="text-xs text-gray-600">
//                                 <span className="font-medium">Date</span> {article.date}
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                       <h3 className="text-xl font-bold text-gray-700 group-hover:text-[#00A7B5] transition-colors line-clamp-3">
//                         {article.title}
//                       </h3>
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           </div>

//           {/* Middle Column - Featured Cards */}
//           <div className="lg:col-span-6">
//             <div className="space-y-2">
//               {featuredNewsData.map((article, index) => (
//                 <Link key={article.id} href={article.url} className="group block">
//                   <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">

//                     {/* Only first featured card shows image */}
//                     {index === 0 && (
//                       <div className="relative aspect-video overflow-hidden">
//                         <Image
//                           src={article.image}
//                           alt={article.title}
//                           fill
//                           className="object-cover transition-transform duration-300 group-hover:scale-105"
//                         />
//                       </div>
//                     )}

//                     <div className="p-2">
//                       <div className="flex items-center gap-3 mb-1">
//                         <span className="px-3 py-1 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-xs font-semibold rounded">
//                           {article.category}
//                         </span>
//                         <span className="text-sm text-gray-600">
//                           <span className="font-medium">Date</span> {article.date}
//                         </span>
//                       </div>
//                       <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
//                         {article.title}
//                       </h3>
//                     </div>

//                   </div>
//                 </Link>
//               ))}
//             </div>
//           </div>

//           {/* Right Column - Trending News */}
//           <div className="lg:col-span-3">
//             <div className="sticky top-4">
//               <div className="bg-gray-800">
//                 <h2 className="text-white text-xl font-bold px-4 py-1">
//                   Trending News
//                 </h2>
//               </div>
//               <div className=" space-y-3">
//                 {trendingNewsData.map((item) => (
//                   <Link key={item.id} href={item.url} className="flex gap-3 bg-white rounded-lg px-1 py-2 hover:shadow-lg transition-shadow duration-300 group">
//                     <div className="relative w-22 h-16 shrink-0 overflow-hidden">
//                       <Image
//                         src={item.image}
//                         alt={item.title}
//                         fill
//                         className="object-cover transition-transform duration-300 group-hover:scale-110"
//                       />
//                     </div>
//                     <div className="flex-1 min-w-0 flex flex-col justify-center">
//                       <span className="inline-block px-2 py-0.5 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-[10px] font-semibold rounded mb-1 w-fit">
//                         {item.category}
//                       </span>
//                       <h4 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
//                         {item.title}
//                       </h4>
//                     </div>
//                   </Link>
//                 ))}
//               </div>
//             </div>
//           </div>

//         </div>

//         {/* Read More Button */}
//         {showReadMore && (
//           <div className="flex justify-center mt-4">
//             <Link
//               href={readMoreUrl}
//               className="px-12 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
//             >
//               Read More
//             </Link>
//           </div>
//         )}
//       </div>
//       </div>
//     </section>
//   )
// }

// export default NewsGridSection




'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface NewsArticle {
  id: number
  title: string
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
  mainNews?: NewsArticle[]
  trendingNews?: TrendingNewsItem[]
  showReadMore?: boolean
  readMoreUrl?: string
}

const NewsGridSection: React.FC<NewsGridSectionProps> = ({
  mainNews,
  trendingNews,
  showReadMore = true,
  readMoreUrl = '/news'
}) => {
  // Default main news data
  const defaultMainNews: NewsArticle[] = [
    {
      id: 1,
      title: "PM Modi Unveils India's First Indigenous CAR-T Cancer",
      category: 'Hospitals & Providers',
      date: '06, Nov 2025',
      image: '/pm-modi-cart.png',
      url: '/news/pm-modi-cart-1'
    },
    {
      id: 2,
      title: "PM Modi Unveils India's First Indigenous CAR-T Cancer",
      category: 'Hospitals & Providers',
      date: '06, Nov 2025',
      image: '/pm-modi-cart.png',
      url: '/news/pm-modi-cart-2'
    },
  ]

  // Featured news data
  const defaultFeaturedNews: NewsArticle[] = [
    {
      id: 3,
      title: "REC Ltd's ₹3.60 Cr Push Brings Mobile Medical Units To Remote Tripura Districts",
      category: 'Hospitals & Providers',
      date: '06, Nov 2025',
      image: '/omega-hospital.png',
      url: '/news/omega-hospital'
    },
    {
      id: 4,
      title: "Apollo Hospitals And Coal India Sign MoU To Expand",
      category: 'Hospitals & Providers',
      date: '06, Nov 2025',
      image: '/pm-modi-cart.png',
      url: '/news/apollo-stanford'
    },
    {
      id: 5,
      title: "Obesity Linked To Rapid Alzheimer's Protein Build-Up",
      category: 'Hospitals & Providers',
      date: '06, Nov 2025',
      image: '/pm-modi-cart.png',
      url: '/news/obesity'
    },
    {
      id: 6,
      title: "Goa's Health Mission: 800 Camps Deliver Care To Over 20,000 Residents",
      category: 'Hospitals & Providers',
      date: '06, Nov 2025',
      image: '/images/news/goa-health.jpg',
      url: '/news/goa-health'
    }
  ]

  // Default trending news data
  const defaultTrendingNews: TrendingNewsItem[] = [
    {
      id: 1,
      title: "12 Apollo Experts Featured in Stanford's",
      category: 'Hospitals & Providers',
      image: '/trending.png',
      url: '/news/trending-1'
    },
    {
      id: 2,
      title: "12 Apollo Experts Featured in Stanford's",
      category: 'Hospitals & Providers',
      image: '/trending.png',
      url: '/news/trending-2'
    },
    {
      id: 3,
      title: "12 Apollo Experts Featured in Stanford's",
      category: 'Hospitals & Providers',
      image: '/trending.png',
      url: '/news/trending-3'
    },
    {
      id: 4,
      title: "12 Apollo Experts Featured in Stanford's",
      category: 'Hospitals & Providers',
      image: '/trending.png',
      url: '/news/trending-4'
    },
    {
      id: 5,
      title: "12 Apollo Experts Featured in Stanford's",
      category: 'Hospitals & Providers',
      image: '/trending.png',
      url: '/news/trending-5'
    }
  ]

  const mainNewsData = mainNews || defaultMainNews
  const featuredNewsData = defaultFeaturedNews
  const trendingNewsData = trendingNews || defaultTrendingNews

  return (
    <section className="bg-[#EBF2F3]">
      <div className="py-8 md:py-12 rounded-t-[20px] sm:rounded-t-[40px] bg-white">
        <div className="container mx-auto px-4 max-w-7xl" style={{ fontFamily: "var(--font-ibm)" }}>

          {/* Mobile Layout */}
          <div className="lg:hidden">
            {/* Hero Featured Article */}
            <Link href={featuredNewsData[0].url} className="group block mb-4">
              <div className="bg-white overflow-hidden">
                <div className="relative aspect-16/10 overflow-hidden rounded-lg">
                  <Image
                    src={featuredNewsData[0].image}
                    alt={featuredNewsData[0].title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="py-3">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-2 py-0.5 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-[10px] font-semibold rounded">
                      {featuredNewsData[0].category}
                    </span>
                    <span className="text-xs text-gray-500">
                      <span className="font-medium">Date</span> {featuredNewsData[0].date}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
                    {featuredNewsData[0].title}
                  </h2>
                </div>
              </div>
            </Link>

            {/* Two Column Grid - Small Cards */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {featuredNewsData.slice(1, 3).map((article) => (
                <Link key={`mobile-grid-${article.id}`} href={article.url} className="group block">
                  <div className="bg-white overflow-hidden">
                    <div className="relative aspect-4/3 overflow-hidden rounded-lg">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="py-2">
                      <div className="flex flex-wrap items-center gap-1 mb-1">
                        <span className="px-1.5 py-0.5 bg-white border border-[#00A7B5] text-[#00A7B5] text-[8px] font-semibold rounded">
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

            {/* List Style News Items */}
            <div className="space-y-3 mb-6">
              {featuredNewsData.slice(3).map((article) => (
                <Link key={`mobile-list-${article.id}`} href={article.url} className="group block">
                  <div className="py-2 border-b border-gray-100">
                    <span className="text-[10px] text-gray-500 mb-1 block">
                      <span className="font-medium">Date</span> {article.date}
                    </span>
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
                      {article.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>

            {/* Trending News Section - Mobile */}
            <div className="mb-6">
              <div className="bg-black">
                <h2 className="text-white text-lg font-bold px-4 py-2">
                  Trending News
                </h2>
              </div>
              <div className="bg-gray-50 rounded-b-lg">
                <div className="divide-y divide-gray-200">
                  {trendingNewsData.map((item) => (
                    <Link
                      key={`mobile-trending-${item.id}`}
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
                        <span className="inline-block px-1.5 py-0.5 bg-white border border-[#00A7B5] text-[#00A7B5] text-[8px] font-semibold rounded mb-1 w-fit">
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
            <Link href={featuredNewsData[0].url} className="group block mb-6">
              <div className="bg-white overflow-hidden">
                <div className="relative aspect-21/9 overflow-hidden rounded-xl">
                  <Image
                    src={featuredNewsData[0].image}
                    alt={featuredNewsData[0].title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="py-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-xs font-semibold rounded">
                      {featuredNewsData[0].category}
                    </span>
                    <span className="text-sm text-gray-500">
                      <span className="font-medium">Date</span> {featuredNewsData[0].date}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
                    {featuredNewsData[0].title}
                  </h2>
                </div>
              </div>
            </Link>

            {/* Two Column Grid */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              {/* Left Column - News Cards */}
              <div className="space-y-4">
                {[...mainNewsData, ...featuredNewsData.slice(1, 3)].map((article) => (
                  <Link key={`tablet-left-${article.id}`} href={article.url} className="group block">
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
                          <span className="px-2 py-0.5 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-xs font-semibold rounded">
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

              {/* Right Column - Trending News */}
              <div>
                <div className="bg-black">
                  <h2 className="text-white text-lg font-bold px-4 py-2">
                    Trending News
                  </h2>
                </div>
                <div className="bg-gray-50 rounded-b-lg">
                  <div className="divide-y divide-gray-200">
                    {trendingNewsData.map((item) => (
                      <Link
                        key={`tablet-trending-${item.id}`}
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
                          <span className="inline-block px-2 py-0.5 bg-white border border-[#00A7B5] text-[#00A7B5] text-[10px] font-semibold rounded mb-1 w-fit">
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
              {/* Left Column - Small News Cards */}
              <div className="col-span-3">
                <div className="space-y-6">
                  {mainNewsData.map((article) => (
                    <Link key={article.id} href={article.url} className="group block">
                      <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        <div className="relative aspect-video overflow-hidden">
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="py-1">
                          <div className="flex flex-col gap-2 mb-1">
                            <div className="flex flex-row gap-4 mb-1">
                              <span className="px-3 py-1 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-xs font-semibold rounded w-fit">
                                {article.category}
                              </span>
                              <div className="flex flex-col justify-center">
                                <span className="text-xs text-gray-600">
                                  <span className="font-medium">Date</span> {article.date}
                                </span>
                              </div>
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
              </div>

              {/* Middle Column - Featured Cards */}
              <div className="col-span-6">
                <div className="space-y-2">
                  {featuredNewsData.slice(0, 2).map((article, index) => (
                    <Link key={article.id} href={article.url} className="group block">
                      <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        {index === 0 && (
                          <div className="relative aspect-video overflow-hidden">
                            <Image
                              src={article.image}
                              alt={article.title}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                        )}
                        <div className="p-2">
                          <div className="flex items-center gap-3 mb-1">
                            <span className="px-3 py-1 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-xs font-semibold rounded">
                              {article.category}
                            </span>
                            <span className="text-sm text-gray-600">
                              <span className="font-medium">Date</span> {article.date}
                            </span>
                          </div>
                          <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
                            {article.title}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  ))}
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
                  <div className="space-y-3">
                    {trendingNewsData.map((item) => (
                      <Link
                        key={item.id}
                        href={item.url}
                        className="flex gap-3 bg-white rounded-lg px-1 py-2 hover:shadow-lg transition-shadow duration-300 group"
                      >
                        <div className="relative w-22 h-16 shrink-0 overflow-hidden">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                          <span className="inline-block px-2 py-0.5 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-[10px] font-semibold rounded mb-1 w-fit">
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
            </div>

            {/* Read More Button - Desktop */}
            {showReadMore && (
              <div className="flex justify-center mt-4">
                <Link
                  href={readMoreUrl}
                  className="px-12 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
                >
                  Read More
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}

export default NewsGridSection