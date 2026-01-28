// import Heading from '@/app/components/heading'
// import React from 'react'
// import Image from 'next/image'
// import Link from 'next/link'

// interface SpotifyItem {
//     id: number
//     thumbnail: string
//     category: string
//     featuring: string
//     date: string
//     watchLink: string
// }

// const SpotifyData: SpotifyItem[] = [
//     {
//         id: 1,
//         thumbnail: '/images/big-idea/pink-beyond-lines.jpg',
//         category: 'Spotify',
//         featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
//         date: '27 Oct 2025',
//         watchLink: '/big-idea/pink-beyond-lines'
//     },
//     {
//         id: 2,
//         thumbnail: '/images/big-idea/rheumatology.jpg',
//         category: 'Spotify',
//         featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
//         date: '27 Oct 2025',
//         watchLink: '/big-idea/rheumatology'
//     },
//     {
//         id: 3,
//         thumbnail: '/images/big-idea/heart-health.jpg',
//         category: 'Spotify',
//         featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
//         date: '27 Oct 2025',
//         watchLink: '/big-idea/heart-health'
//     },
//     {
//         id: 4,
//         thumbnail: '/images/big-idea/hematological-disorders.jpg',
//         category: 'Spotify',
//         featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
//         date: '27 Oct 2025',
//         watchLink: '/big-idea/hematological-disorders'
//     },
//     {
//         id: 5,
//         thumbnail: '/images/big-idea/protect-every-beat.jpg',
//         category: 'Spotify',
//         featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
//         date: '27 Oct 2025',
//         watchLink: '/big-idea/protect-every-beat'
//     },
//     {
//         id: 6,
//         thumbnail: '/images/big-idea/healthcare-leadership.jpg',
//         category: 'Spotify',
//         featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
//         date: '27 Oct 2025',
//         watchLink: '/big-idea/healthcare-leadership'
//     }
// ]

// const Spotify = () => {
//     return (
//         <section className="">
//             {/* Header */}
//             <Heading title="SPOTIFY" linkText="EXPLORE ALL" linkHref="/spotify" />
//             <div className='py-2 md:py-4 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto' style={{ fontFamily: "var(--font-ibm)" }}
// >
//                 {/* Grid Layout */}
//                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 md:gap-4 mt-2 md:mt-4">
//                     {SpotifyData.map((item) => (
//                         <div
//                             key={item.id}
//                             className="flex flex-col sm:flex-row gap-1 bg-white rounded-lg overflow-hidden"
//                         >
//                             {/* Thumbnail */}
//                             <div className="relative w-full sm:w-[280px] md:w-[320px] h-[200px] sm:h-[180px] shrink-0 rounded-lg overflow-hidden">
//                                 <Image
//                                     src={item.thumbnail}
//                                     alt={item.category}
//                                     fill
//                                     className="object-cover"
//                                 />
//                             </div>

//                             {/* Content */}
//                             <div className="flex flex-col justify-center gap-2 py-2">
//                                 {/* Category Tag */}
//                                 <span className="inline-block w-fit px-3 py-1 text-xs font-semibold text-[#03A8BF] border border-[#03A8BF]">
//                                     {item.category}
//                                 </span>

//                                 {/* Featuring Text */}
//                                 <p className="text-sm md:text-base text-[#5D5D5D] font-bold leading-snug">
//                                     {item.featuring}
//                                 </p>

//                                 {/* Date */}
//                                 <p className="text-sm text-[#5D5D5D]">{item.date}</p>

//                                 {/* Watch Now Button */}
//                                 <Link
//                                     href={item.watchLink}
//                                     className="inline-flex items-center justify-center w-fit mt-0 px-3.5 py-1.5 bg-[#363030] text-white text-sm font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
//                                 >
//                                     Watch now
//                                 </Link>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Load More Button */}
//                 <div className="flex justify-center mt-10 md:mt-14">
//                     <button className="px-6 py-2 bg-[#363030] text-white text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors">
//                         Load More
//                     </button>
//                 </div>
//             </div>

//         </section>
//     )
// }

// export default Spotify



import Heading from '@/app/components/heading'
import React from 'react'
import Image from 'next/image'

interface SpotifyItem {
    id: number
    thumbnail: string
    category: string
    featuring: string
}

const SpotifyData: SpotifyItem[] = [
    {
        id: 1,
        thumbnail: '/aaaaaa.png',
        category: 'Spotify',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
    },
    {
        id: 2,
        thumbnail: '/aaaaaa.png',
        category: 'Spotify',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
    },
    {
        id: 3,
        thumbnail: '/aaaaaa.png',
        category: 'Spotify',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
    },
    {
        id: 4,
        thumbnail: '/aaaaaa.png',
        category: 'Spotify',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
    },
    {
        id: 5,
        thumbnail: '/aaaaaa.png',
        category: 'Spotify',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
    },
    {
        id: 6,
        thumbnail: '/aaaaaa.png',
        category: 'Spotify',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
    }
]

const Spotify = () => {
    return (
        <section className="bg-[#EBF2F3]">
            <div className=' pb-10 rounded-b-[20px] sm:rounded-b-[40px] bg-white'>
                {/* Header */}
            <Heading title="VOICE OF CHANGE" linkText="EXPLORE ALL" linkHref="/spotify" />
            
            <div 
                className='py-2 md:py-4 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto' 
                style={{ fontFamily: "var(--font-ibm)" }}
            >
                {/* Grid Layout - 4 columns on large, 3 on medium, 2 on small, 1 on mobile */}
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-1 md:gap-5 mt-4 md:mt-6">
                    {SpotifyData.map((item) => (
                        <div
                            key={item.id}
                            className="flex flex-col lg:flex-row gap-1 lg:gap-3 bg-white rounded-lg overflow-hidden"
                        >
                            {/* Thumbnail - Square and smaller */}
                            <div className="relative  w-full sm:w-[140px] h-[100px] shrink-0 rounded-lg overflow-hidden">
                                <Image
                                    src={item.thumbnail}
                                    alt={item.category}
                                    fill
                                    className=""
                                />
                            </div>

                            {/* Content */}
                            <div className="flex flex-col justify-start gap-1.5 py-1">
                                {/* Category Tag */}
                                <span className="inline-block w-fit px-2 py-0.5 text-xs font-semibold text-[#03A8BF] border border-[#03A8BF]/50">
                                    {item.category}
                                </span>

                                {/* Featuring Text */}
                                <p className="text-sm sm:text-base text-[#5D5D5D] font-bold tracking-tighter sm:tracking-normal sm:leading-tight line-clamp-4">
                                    {item.featuring}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Load More Button */}
                <div className="flex justify-center mt-8 md:mt-12">
                    <button className="px-4 py-1.5 sm:px-6 sm:py-2 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors">
                        Load More
                    </button>
                </div>
            </div>
            </div>
            
        </section>
    )
}

export default Spotify