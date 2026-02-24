import Heading from '@/app/components/heading'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface EpisodesItem {
    id: number
    thumbnail: string
    category: string
    featuring: string
    date: string
    watchLink: string
}

const EpisodesData: EpisodesItem[] = [
    {
        id: 1,
        thumbnail: '/aaaaaa.png',
        category: 'Bold Voices',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        date: '27 Oct 2025',
        watchLink: '/Bold-Voices/pink-beyond-lines'
    },
    {
        id: 2,
        thumbnail: '/aaaaaa.png',
        category: 'Bold Voices',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        date: '27 Oct 2025',
        watchLink: '/Bold-Voices/rheumatology'
    },
    {
        id: 3,
        thumbnail: '/aaaaaa.png',
        category: 'Bold Voices',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        date: '27 Oct 2025',
        watchLink: '/Bold-Voices/heart-health'
    },
    {
        id: 4,
        thumbnail: '/aaaaaa.png',
        category: 'Bold Voices',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        date: '27 Oct 2025',
        watchLink: '/Bold-Voices/hematological-disorders'
    },
    {
        id: 5,
        thumbnail: '/aaaaaa.png',
        category: 'Bold Voices',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        date: '27 Oct 2025',
        watchLink: '/Bold-Voices/protect-every-beat'
    },
    {
        id: 6,
        thumbnail: '/aaaaaa.png',
        category: 'Bold Voices',
        featuring: 'Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
        date: '27 Oct 2025',
        watchLink: '/Bold-Voices/healthcare-leadership'
    }
]

const Episodes = () => {
    return (
        <section className="">
            {/* Header */}
            <div className='text-2xl sm:text-3xl md:text-4xl text-center font-black py-2' style={{ fontFamily: "var(--font-poppins)" }}>
                <h1>EPISODES</h1>
            </div>
            <div className='py-2 md:py-4 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto' style={{ fontFamily: "var(--font-ibm)" }}
>
                {/* Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mt-2 md:mt-4">
                    {EpisodesData.map((item) => (
                        <div
                            key={item.id}
                            className="flex flex-col sm:flex-row gap-1 bg-white rounded-lg overflow-hidden"
                        >
                            {/* Thumbnail */}
                            <div className="relative w-full sm:w-[280px] md:w-[320px] h-[200px] sm:h-[180px] shrink-0 rounded-lg overflow-hidden">
                                <Image
                                    src={item.thumbnail}
                                    alt={item.category}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div className="flex flex-col justify-center gap-2 py-2">
                                {/* Category Tag */}
                                <span className="inline-block w-fit px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                                    {item.category}
                                </span>

                                {/* Featuring Text */}
                                <p className="text-sm md:text-base text-[#5D5D5D] font-bold leading-snug">
                                    {item.featuring}
                                </p>

                                {/* Date */}
                                <p className="text-sm text-[#5D5D5D]">{item.date}</p>

                                {/* Watch Now Button */}
                                <Link
                                    href={item.watchLink}
                                    className="inline-flex items-center justify-center w-fit mt-0 px-3.5 py-1.5 bg-[#363030] text-white text-sm font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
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

export default Episodes