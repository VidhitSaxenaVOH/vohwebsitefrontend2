// import Heading from '@/app/components/heading'
// import React from 'react'

// const BoldVoices = () => {
//   return (
//     <section>
//         <Heading title="BOLD VOICES" linkText="EXPLORE ALL" linkHref="/bold-voices" />
//     </section>
//     )
// }

// export default BoldVoices


import Heading from '@/app/components/heading'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface BoldVoicesItem {
    id: number
    thumbnail: string
    category: string
    featuring: string
    date: string
    watchLink: string
}

const BoldVoicesData: BoldVoicesItem[] = [
    {
        id: 1,
        thumbnail: '/aaaaaa.png',
        category: 'Bold Voices',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        date: '27 Oct 2025',
        watchLink: '/big-idea/pink-beyond-lines'
    },
    {
        id: 2,
        thumbnail: '/aaaaaa.png',
        category: 'Bold Voices',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        date: '27 Oct 2025',
        watchLink: '/big-idea/rheumatology'
    },
    {
        id: 3,
        thumbnail: '/aaaaaa.png',
        category: 'Bold Voices',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        date: '27 Oct 2025',
        watchLink: '/big-idea/heart-health'
    },
    {
        id: 4,
        thumbnail: '/aaaaaa.png',
        category: 'Bold Voices',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        date: '27 Oct 2025',
        watchLink: '/big-idea/hematological-disorders'
    },
    {
        id: 5,
        thumbnail: '/aaaaaa.png',
        category: 'Bold Voices',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        date: '27 Oct 2025',
        watchLink: '/big-idea/protect-every-beat'
    },
    {
        id: 6,
        thumbnail: '/aaaaaa.png',
        category: 'Bold Voices',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        date: '27 Oct 2025',
        watchLink: '/big-idea/healthcare-leadership'
    }
]

const BoldVoices = () => {
    return (
        <section className="">
            {/* Header */}
            <Heading title="BOLD VOICES" linkText="EXPLORE ALL" linkHref="/bold-voices" />
            <div className='py-2 md:py-4 px-8 md:px-8 lg:px-16 max-w-7xl mx-auto' style={{ fontFamily: "var(--font-ibm)" }}
            >
                {/* Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mt-2 md:mt-4">
                    {BoldVoicesData.map((item) => (
                        <div
                            key={item.id}
                            className="flex flex-row gap-2 bg-white rounded-lg overflow-hidden"
                        >
                            {/* Thumbnail */}
                            <div className="relative w-[180px] sm:w-[200px] md:w-[280px] h-[140px] sm:h-[130px] md:h-[180px] shrink-0 rounded-lg overflow-hidden">
                                <Image
                                    src={item.thumbnail}
                                    alt={item.category}
                                    fill
                                    className=""
                                />
                            </div>

                            {/* Content */}
                            <div className="flex flex-col justify-between py-1">
                                {/* Category */}
                                <span className="inline-block w-fit px-2 py-0.5 text-[10px] font-semibold text-[#03A8BF] border border-[#03A8BF]/50">
                                    {item.category}
                                </span>

                                {/* Featuring */}
                                <p className="text-xs sm:text-sm md:text-base text-[#5D5D5D] font-bold leading-snug line-clamp-3">
                                    {item.featuring}
                                </p>

                                {/* Date */}
                                <p className="text-xs sm:text-sm text-[#5D5D5D]">
                                    {item.date}
                                </p>

                                {/* Button */}
                                <Link
                                    href={item.watchLink}
                                    className="inline-flex items-center justify-center w-fit px-3 py-1 bg-[#363030] text-white text-xs sm:text-sm font-medium rounded-full"
                                >
                                    Watch now
                                </Link>
                            </div>
                        </div>

                    ))}
                </div>

                {/* Load More Button */}
                <div className="flex justify-center mt-10 md:mt-14">
                    <button className="px-4 py-1.5 sm:px-6 sm:py-2 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors">
                        Load More
                    </button>
                </div>
            </div>

        </section>
    )
}

export default BoldVoices