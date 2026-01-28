// import WebStoriesCarousel from '@/app/components/WebStoriesCarousel'
// import React from 'react'

// const WebStories = () => {
//     return (
//         <section className='bg-[#EBF2F3]'>
//             <div className='w-full bg-[#333333] px-2 md:px-20 py-2 rounded-[40px]'>
//             <div>
//                 <div className='text-center '>
//                     <h1 className='text-white text-[28px] sm:text-[36px] md:text-[44px] lg:text-[56px] font-extrabold tracking-wide'>WEB STORIES</h1>
//                 </div>
//                 <div className='max-w-6xl mx-auto'>
//                     <WebStoriesCarousel />
//                 </div>
//             </div>
//         </div>
//         </section>
//     )
// }

// export default WebStories



'use client'

import WebStoriesCarousel from '@/app/components/WebStoriesCarousel'
import Link from "next/link";
import React from 'react'

const WebStories = () => {
    return (
        <section className='bg-[#EBF2F3]'>
            <div className='w-full bg-[#333333]/80 px-2 sm:px-4 md:px-12 lg:px-20 py-4 sm:py-6 md:py-8 rounded-[20px] sm:rounded-[40px] md:rounded-[40px]'>
                <div>
                    {/* Heading */}
                    <div className='text-center mb-2 sm:mb-4'>
                        <h1 className='text-white text-2xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[52px] font-extrabold tracking-wide' style={{ fontFamily: "var(--font-poppins)" }}>
                            WEB STORIES
                        </h1>
                    </div>

                    {/* Carousel */}
                    <div className='max-w-6xl mx-auto'>
                        <WebStoriesCarousel />
                    </div>

                    {/* <div className="flex justify-center mt-0">
                        <Link
                            href="/Web-Stories"
                            className="px-4 py-1 sm:px-8 sm:py-2 bg-transparent text-white font-medium rounded-full transition-colors border border-2-white hover:scale-105"
                            style={{ fontFamily: "var(--font-ibm)" }}

                        >
                            Read More
                        </Link>
                    </div> */}
                </div>
            </div>
        </section>
    )
}

export default WebStories