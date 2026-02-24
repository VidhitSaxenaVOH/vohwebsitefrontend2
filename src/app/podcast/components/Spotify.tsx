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
                                <span className="inline-block w-fit px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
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