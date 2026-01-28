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

// const listiclesData: ListicleItem[] = [
//     {
//         id: 1,
//         thumbnail: '/Listicles.jpg',
//         title: 'Patient Safety Champions 2025: Protecting Every Life',
//         date: '06. Nov 2025',
//         slug: 'patient-safety-champions-2025'
//     },
//     {
//         id: 2,
//         thumbnail: '/Listicles2.jpg',
//         title: 'OncoMinds 2025: Marketing Leaders Powering Cancer Care',
//         date: '06. Nov 2025',
//         slug: 'onco-minds-2025'
//     },
//     {
//         id: 3,
//         thumbnail: '/Listicles1.jpg',
//         title: 'Voices for Multiple sclerosis: United Organizations Advancing Equity, Access & Empowerment.',
//         date: '06. Nov 2025',
//         slug: 'voices-multiple-sclerosis'
//     },
//     {
//         id: 4,
//         thumbnail: '/Listicles2.jpg',
//         title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
//         date: '06. Nov 2025',
//         slug: 'protecting-young-lungs-1'
//     },
//     {
//         id: 5,
//         thumbnail: '/Listicles.jpg',
//         title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
//         date: '06. Nov 2025',
//         slug: 'protecting-young-lungs-2'
//     },
//     {
//         id: 6,
//         thumbnail: '/Listicles1.jpg',
//         title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
//         date: '06. Nov 2025',
//         slug: 'protecting-young-lungs-3'
//     },
//     {
//         id: 7,
//         thumbnail: '/Listicles2.jpg',
//         title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
//         date: '06. Nov 2025',
//         slug: 'protecting-young-lungs-4'
//     }
// ]

// const Listicles = () => {
//     // Split data - first 3 for top row (center larger), rest for bottom row
//     const topRowItems = listiclesData.slice(0, 3)
//     const bottomRowItems = listiclesData.slice(3)

//     return (
//         <section className='bg-[#EBF2F3]'>
//             <div className='max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]'>
//                 <div className="py-8 md:py-12 max-w-7xl mx-auto">
//                     {/* Heading */}
//                     <h2
//                         className="text-3xl md:text-4xl lg:text-5xl font-black text-[#5D5D5D] text-center mb-8 md:mb-12 uppercase tracking-wide"
//                         style={{ fontFamily: "var(--font-poppins)" }}
//                     >
//                         Listicles
//                     </h2>

//                     {/* Top Row - 3 Cards with Center Larger */}
//                     <div className="flex flex-col md:flex-row items-end justify-center align-middle gap-4 md:gap-10 mb-6 md:mb-10">
//                         {topRowItems.map((item, index) => {
//                             const isCenter = index === 1

//                             return (
//                                 <Link
//                                     key={item.id}
//                                     href={`/listicles/${item.slug}`}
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
//                                             className="object-fit transition-transform duration-300 group-hover:scale-105"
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
//                                 href={`/listicles/${item.slug}`}
//                                 className="flex flex-col group"
//                             >
//                                 {/* Thumbnail */}
//                                 <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-md">
//                                     <Image
//                                         src={item.thumbnail}
//                                         alt={item.title}
//                                         fill
//                                         className="object-fit transition-transform duration-300 group-hover:scale-105"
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

// export default Listicles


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

const listiclesData: ListicleItem[] = [
    {
        id: 1,
        thumbnail: '/Listicles.jpg',
        title: 'Patient Safety Champions 2025: Protecting Every Life',
        date: '06. Nov 2025',
        slug: 'patient-safety-champions-2025'
    },
    {
        id: 2,
        thumbnail: '/Listicles2.jpg',
        title: 'OncoMinds 2025: Marketing Leaders Powering Cancer Care',
        date: '06. Nov 2025',
        slug: 'onco-minds-2025'
    },
    {
        id: 3,
        thumbnail: '/Listicles1.jpg',
        title: 'Voices for Multiple sclerosis: United Organizations Advancing Equity, Access & Empowerment.',
        date: '06. Nov 2025',
        slug: 'voices-multiple-sclerosis'
    },
    {
        id: 4,
        thumbnail: '/Listicles2.jpg',
        title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
        date: '06. Nov 2025',
        slug: 'protecting-young-lungs-1'
    },
    {
        id: 5,
        thumbnail: '/Listicles.jpg',
        title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
        date: '06. Nov 2025',
        slug: 'protecting-young-lungs-2'
    },
    {
        id: 6,
        thumbnail: '/Listicles1.jpg',
        title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
        date: '06. Nov 2025',
        slug: 'protecting-young-lungs-3'
    },
    {
        id: 7,
        thumbnail: '/Listicles2.jpg',
        title: 'Protecting Young Lungs: Understanding and Preventing Childhood Pneumonia',
        date: '06. Nov 2025',
        slug: 'protecting-young-lungs-4'
    }
]

const Listicles = () => {
    // Split data - first 3 for top row (center larger), rest for bottom row
    const topRowItems = listiclesData.slice(0, 3)
    const bottomRowItems = listiclesData.slice(3)

    return (
        <section className='bg-[#EBF2F3]'>
            <div className='max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]'>
                <div className="py-6 sm:py-8 md:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    {/* Heading */}
                    <h2
                        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-[#5D5D5D] text-center mb-6 sm:mb-8 md:mb-12 uppercase tracking-wide"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        Listicles
                    </h2>

                    {/* Top Row - Mobile: Stacked with first item featured, Tablet+: 3 Cards with Center Larger */}

                    {/* Mobile Layout (< 640px) - Featured first item + 2 side by side */}
                    <div className="sm:hidden flex flex-col gap-4 mb-6">
                        {/* Featured Item (Center item on desktop) */}
                        <Link
                            href={`/Exclusives/listicles/${topRowItems[1].slug}`}
                            className="flex flex-col group w-full"
                        >
                            <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-md">
                                <Image
                                    src={topRowItems[1].thumbnail}
                                    alt={topRowItems[1].title}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="flex flex-col gap-1 mt-2">
                                <p
                                    className="text-[10px] text-[#5D5D5D]"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    <span className="font-semibold text-[#404040]">Date</span>  {topRowItems[1].date}
                                </p>
                                <h3
                                    className="text-sm font-bold text-[#363030] leading-snug tracking-wide line-clamp-2 group-hover:text-[#03A8BF] transition-colors"
                                    style={{ fontFamily: "var(--font-ibm)" }}
                                >
                                    {topRowItems[1].title}
                                </h3>
                            </div>
                        </Link>

                        {/* Two side items */}
                        <div className="grid grid-cols-2 gap-3">
                            {[topRowItems[0], topRowItems[2]].map((item) => (
                                <Link
                                    key={item.id}
                                    href={`/Exclusives/listicles/${item.slug}`}
                                    className="flex flex-col group"
                                >
                                    <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-md">
                                        <Image
                                            src={item.thumbnail}
                                            alt={item.title}
                                            fill
                                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-0.5 mt-2">
                                        <p
                                            className="text-[9px] text-[#5D5D5D]"
                                            style={{ fontFamily: "var(--font-poppins)" }}
                                        >
                                            <span className="font-semibold text-[#404040]">Date</span>  {item.date}
                                        </p>
                                        <h3
                                            className="text-xs font-bold text-[#363030] leading-snug tracking-wide line-clamp-2 group-hover:text-[#03A8BF] transition-colors"
                                            style={{ fontFamily: "var(--font-ibm)" }}
                                        >
                                            {item.title}
                                        </h3>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Tablet & Desktop Layout (>= 640px) - Original 3 Cards with Center Larger */}
                    <div className="hidden sm:flex flex-row items-end justify-center gap-4 md:gap-6 lg:gap-10 mb-6 md:mb-10">
                        {topRowItems.map((item, index) => {
                            const isCenter = index === 1

                            return (
                                <Link
                                    key={item.id}
                                    href={`/listicles/${item.slug}`}
                                    className={`flex flex-col group ${isCenter
                                        ? 'w-[200px] sm:w-60 md:w-[320px] lg:w-[420px]'
                                        : 'w-40 sm:w-[180px] md:w-[260px] lg:w-[340px]'
                                        }`}
                                >
                                    {/* Thumbnail */}
                                    <div
                                        className={`relative w-full rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-md ${isCenter
                                            ? 'aspect-video'
                                            : 'aspect-video md:aspect-video'
                                            }`}
                                    >
                                        <Image
                                            src={item.thumbnail}
                                            alt={item.title}
                                            fill
                                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    </div>

                                    {/* Content */}
                                    <div className="flex flex-col gap-0.5 sm:gap-1 mt-2 sm:mt-3">
                                        {/* Date */}
                                        <p
                                            className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm text-[#5D5D5D]"
                                            style={{ fontFamily: "var(--font-poppins)" }}
                                        >
                                            <span className="font-semibold text-[#404040]">Date</span>  {item.date}
                                        </p>

                                        {/* Title */}
                                        <h3
                                            className={`font-bold text-[#363030] leading-snug tracking-wide line-clamp-2 sm:line-clamp-3 group-hover:text-[#03A8BF] transition-colors ${isCenter
                                                ? 'text-xs sm:text-sm md:text-base lg:text-lg'
                                                : 'text-[10px] sm:text-xs md:text-sm lg:text-base'
                                                }`}
                                            style={{ fontFamily: "var(--font-ibm)" }}
                                        >
                                            {item.title}
                                        </h3>
                                    </div>
                                </Link>
                            )
                        })}
                    </div>

                    {/* Bottom Row - 2 cols on mobile, 4 cols on tablet+ */}
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                        {bottomRowItems.map((item) => (
                            <Link
                                key={item.id}
                                href={`/Exclusives/listicles/${item.slug}`}
                                className="flex flex-col group"
                            >
                                {/* Thumbnail */}
                                <div className="relative w-full aspect-video rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-md">
                                    <Image
                                        src={item.thumbnail}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>

                                {/* Content */}
                                <div className="flex flex-col gap-0.5 sm:gap-1 mt-2 sm:mt-3">
                                    {/* Date */}
                                    <p
                                        className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm text-[#5D5D5D]"
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        <span className="font-semibold text-[#404040]">Date</span>  {item.date}
                                    </p>

                                    {/* Title */}
                                    <h3
                                        className="text-[10px] sm:text-xs md:text-sm lg:text-base font-bold text-[#363030] leading-snug tracking-wider line-clamp-2 sm:line-clamp-3 group-hover:text-[#03A8BF] transition-colors"
                                        style={{ fontFamily: "var(--font-ibm)" }}
                                    >
                                        {item.title}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Load More Button */}
                    <div className="flex justify-center mt-8 sm:mt-10 md:mt-14">
                        <button
                            className="px-6 sm:px-8 py-1.5 bg-[#363030] text-white text-xs sm:text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
                            style={{ fontFamily: "var(--font-poppins)" }}
                        >
                            Load More
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Listicles