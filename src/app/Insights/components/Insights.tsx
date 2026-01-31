// import React from 'react'
// import Image from 'next/image'
// import Link from 'next/link'

// interface ListicleItem {
//     id: number
//     thumbnail: string
//     title: string
//     date: string
//     slug: string
// }

// const InsightsData: ListicleItem[] = [
//     {
//         id: 1,
//         thumbnail: '/Insights.jpg',
//         title: 'Patient Safety Champions 2025: Protecting Every Life',
//         date: '06. Nov 2025',
//         slug: 'patient-safety-champions-2025'
//     },
//     {
//         id: 2,
//         thumbnail: '/Insights2.jpg',
//         title: 'OncoMinds 2025: Marketing Leaders Powering Cancer Care',
//         date: '06. Nov 2025',
//         slug: 'onco-minds-2025'
//     },
//     {
//         id: 3,
//         thumbnail: '/Insights1.jpg',
//         title: 'Voices for Multiple sclerosis: United Organizations Advancing Equity, Access & Empowerment.',
//         date: '06. Nov 2025',
//         slug: 'voices-multiple-sclerosis'
//     },
//     {
//         id: 4,
//         thumbnail: '/Insights2.jpg',
//         title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
//         date: '06. Nov 2025',
//         slug: 'protecting-young-lungs-1'
//     },
//     {
//         id: 5,
//         thumbnail: '/Insights.jpg',
//         title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
//         date: '06. Nov 2025',
//         slug: 'protecting-young-lungs-2'
//     },
//     {
//         id: 6,
//         thumbnail: '/Insights1.jpg',
//         title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
//         date: '06. Nov 2025',
//         slug: 'protecting-young-lungs-3'
//     },
//     {
//         id: 7,
//         thumbnail: '/Insights2.jpg',
//         title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
//         date: '06. Nov 2025',
//         slug: 'protecting-young-lungs-4'
//     }
// ]

// const Insights = () => {
//     // Split data - first 3 for top row (center larger), rest for bottom row
//     const topRowItems = InsightsData.slice(0, 3)
//     const bottomRowItems = InsightsData.slice(3)

//     return (
//         <section className='bg-[#EBF2F3]'>
//             <div className='max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]'>
//                 <div className="py-8 md:py-12 max-w-7xl mx-auto">
//                     {/* Heading */}
//                     <h2
//                         className="text-3xl md:text-4xl lg:text-5xl font-black text-[#5D5D5D] text-center mb-8 md:mb-12 uppercase tracking-wide"
//                         style={{ fontFamily: "var(--font-poppins)" }}
//                     >
//                         Insights
//                     </h2>

//                     {/* Top Row - 3 Cards with Center Larger */}
//                     <div className="flex flex-col md:flex-row items-end justify-center align-middle gap-4 md:gap-10 mb-6 md:mb-10">
//                         {topRowItems.map((item, index) => {
//                             const isCenter = index === 1

//                             return (
//                                 <Link
//                                     key={item.id}
//                                     href={`/Insights/${item.slug}`}
//                                     className={`flex flex-col group w-full ${isCenter
//                                         ? 'md:w-[320px] lg:w-[420px]'
//                                         : 'md:w-[260px] lg:w-[340px]'
//                                         }`}
//                                 >
//                                     {/* Thumbnail */}
//                                     <div
//                                         className={`relative w-full rounded-xl md:rounded-2xl overflow-hidden shadow-md ${isCenter
//                                             ? 'aspect-video'
//                                             : 'aspect-video md:aspect-video'
//                                             }`}
//                                     >
//                                         <Image
//                                             src={item.thumbnail}
//                                             alt={item.title}
//                                             fill
//                                             className="transition-transform duration-300 group-hover:scale-105"
//                                         />
//                                     </div>

//                                     {/* Content */}
//                                     <div className="flex flex-col gap-1 mt-3">
//                                         {/* Date */}
//                                         <p
//                                             className="text-xs md:text-sm text-[#5D5D5D]"
//                                             style={{ fontFamily: "var(--font-poppins)" }}
//                                         >
//                                             <span className="font-semibold text-[#404040]">Date</span>  {item.date}
//                                         </p>

//                                         {/* Title */}
//                                         <h3
//                                             className={`font-bold text-[#363030] leading-snug tracking-wide line-clamp-3 group-hover:text-[#03A8BF] transition-colors ${isCenter
//                                                 ? 'text-base md:text-lg'
//                                                 : 'text-sm md:text-base'
//                                                 }`}
//                                             style={{ fontFamily: "var(--font-ibm)" }}
//                                         >
//                                             {item.title}
//                                         </h3>
//                                     </div>
//                                 </Link>
//                             )
//                         })}
//                     </div>

//                     {/* Bottom Row - 4 Equal Cards */}
//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
//                         {bottomRowItems.map((item) => (
//                             <Link
//                                 key={item.id}
//                                 href={`/Insights/${item.slug}`}
//                                 className="flex flex-col group"
//                             >
//                                 {/* Thumbnail */}
//                                 <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
//                                     <Image
//                                         src={item.thumbnail}
//                                         alt={item.title}
//                                         fill
//                                         className="transition-transform duration-300 group-hover:scale-105"
//                                     />
//                                 </div>

//                                 {/* Content */}
//                                 <div className="flex flex-col gap-1 mt-3">
//                                     {/* Date */}
//                                     <p
//                                         className="text-xs md:text-sm text-[#5D5D5D]"
//                                         style={{ fontFamily: "var(--font-poppins)" }}
//                                     >
//                                         <span className="font-semibold text-[#404040]">Date</span>  {item.date}
//                                     </p>

//                                     {/* Title */}
//                                     <h3
//                                         className="text-sm md:text-base font-bold text-[#363030] leading-snug tracking-wider line-clamp-3 group-hover:text-[#03A8BF] transition-colors"
//                                         style={{ fontFamily: "var(--font-ibm)" }}
//                                     >
//                                         {item.title}
//                                     </h3>
//                                 </div>
//                             </Link>
//                         ))}
//                     </div>

//                     {/* Load More Button */}
//                     <div className="flex justify-center mt-10 md:mt-14">
//                         <button
//                             className="px-8 py-1.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
//                             style={{ fontFamily: "var(--font-poppins)" }}
//                         >
//                             Load More
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default Insights


import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface ListicleItem {
  id: number
  thumbnail: string
  title: string
  date: string
  slug: string
}

const InsightsData: ListicleItem[] = [
  {
    id: 1,
    thumbnail: '/Insights.jpg',
    title: 'Patient Safety Champions 2025: Protecting Every Life',
    date: '06. Nov 2025',
    slug: 'patient-safety-champions-2025'
  },
  {
    id: 2,
    thumbnail: '/Insights2.jpg',
    title: 'OncoMinds 2025: Marketing Leaders Powering Cancer Care',
    date: '06. Nov 2025',
    slug: 'onco-minds-2025'
  },
  {
    id: 3,
    thumbnail: '/Insights1.jpg',
    title: 'Voices for Multiple sclerosis: United Organizations Advancing Equity, Access & Empowerment.',
    date: '06. Nov 2025',
    slug: 'voices-multiple-sclerosis'
  },
  {
    id: 4,
    thumbnail: '/Insights2.jpg',
    title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
    date: '06. Nov 2025',
    slug: 'protecting-young-lungs-1'
  },
  {
    id: 5,
    thumbnail: '/Insights.jpg',
    title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
    date: '06. Nov 2025',
    slug: 'protecting-young-lungs-2'
  },
  {
    id: 6,
    thumbnail: '/Insights1.jpg',
    title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
    date: '06. Nov 2025',
    slug: 'protecting-young-lungs-3'
  },
  {
    id: 7,
    thumbnail: '/Insights2.jpg',
    title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
    date: '06. Nov 2025',
    slug: 'protecting-young-lungs-4'
  }
]

const Insights = () => {
  const topRowItems = InsightsData.slice(0, 3)
  const bottomRowItems = InsightsData.slice(3)

  return (
    <section className="bg-[#EBF2F3]">
      <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
        <div className="py-8 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
          
          {/* Heading */}
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-black text-[#5D5D5D] 
                       text-center mb-8 md:mb-12 uppercase tracking-wide"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Insights
          </h2>

          {/* TOP ROW */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 md:flex 
                       items-end justify-center gap-4 md:gap-10 
                       mb-6 md:mb-10"
          >
            {topRowItems.map((item, index) => {
              const isCenter = index === 1

              return (
                <Link
                  key={item.id}
                  href={`/insights/${item.slug}`}
                  className={`flex flex-col group w-full
                    ${isCenter ? 'lg:w-[420px]' : 'lg:w-[340px]'}`}
                >
                  {/* Image */}
                  <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-1 mt-3">
                    <p
                      className="text-xs sm:text-sm text-[#5D5D5D]"
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      <span className="font-semibold text-[#404040] mr-1">
                        Date
                      </span>
                      {item.date}
                    </p>

                    <h3
                      className={`font-bold text-[#363030] leading-snug 
                                  tracking-wide line-clamp-3 
                                  group-hover:text-[#03A8BF] transition-colors
                                  ${isCenter
                                    ? 'text-sm sm:text-base md:text-lg'
                                    : 'text-sm sm:text-base'}`}
                      style={{ fontFamily: 'var(--font-ibm)' }}
                    >
                      {item.title}
                    </h3>
                  </div>
                </Link>
              )
            })}
          </div>

          {/* BOTTOM ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
                          gap-4 md:gap-5 lg:gap-6">
            {bottomRowItems.map((item) => (
              <Link
                key={item.id}
                href={`/Insights/${item.slug}`}
                className="flex flex-col group"
              >
                <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col gap-1 mt-3">
                  <p
                    className="text-xs sm:text-sm text-[#5D5D5D]"
                    style={{ fontFamily: 'var(--font-poppins)' }}
                  >
                    <span className="font-semibold text-[#404040] mr-1">
                      Date
                    </span>
                    {item.date}
                  </p>

                  <h3
                    className="text-sm sm:text-base font-bold text-[#363030] 
                               leading-snug tracking-wide line-clamp-3 
                               group-hover:text-[#03A8BF] transition-colors"
                    style={{ fontFamily: 'var(--font-ibm)' }}
                  >
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          {/* Load More */}
          <div className="flex justify-center mt-10 md:mt-14">
            <button
              className="px-8 py-1.5 bg-[#363030] text-white 
                         text-sm md:text-base font-medium rounded-full 
                         hover:bg-[#1e2d3a] transition-colors"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              Load More
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Insights
