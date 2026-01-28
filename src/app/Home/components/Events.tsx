// 'use client'
// import Button from '@/app/components/Button'
// import Heading from '@/app/components/heading'
// import React from 'react'
// import EventsCarousel from '@/app/components/EventsCarousel'
// const Events = () => {
//     return (
//         <section className='bg-[#EBF2F3]'>
//             <div className='bg-white rounded-b-[40px]'>
//                 <Heading
//                 title="EVENTS"
//                 linkText="ALL EVENTS"
//                 linkHref="/events"
//             />
//             <div className='my-0 -mt-16 pb-8'>
//                 <EventsCarousel />
//             </div>
//             <div className='text-center'>
//                 {/* <Button 
//         text="Submit My Story"
//         onClick={() => alert("Button clicked!")}
//         className='mb-8'
//       /> */}
//             </div>
//             </div>
//         </section>
//     )
// }

// export default Events



'use client'

import React from 'react'
import Link from 'next/link'
import EventsCarousel from '@/app/components/EventsCarousel'
import Heading from '@/app/components/heading'

const Events = () => {
  return (
    <section className='bg-[#EBF2F3]'>
      <div className='bg-white rounded-b-[20px] sm:rounded-b-[40px]'>
        {/* Heading */}
        <Heading
          title="EVENTS"
          linkText="ALL EVENTS"
          linkHref="/events"
        />

        {/* Events Carousel */}
        <div className='my-0 -mt-8 md:-mt-12 lg:-mt-16 pb-4 md:pb-6 lg:pb-8' style={{ fontFamily: "var(--font-ibm)" }}>
          <EventsCarousel />
        </div>

        {/* Load More Button */}
        <div className='flex justify-center pb-6 md:pb-8' style={{ fontFamily: "var(--font-ibm)" }}>
          {/* <Link
            href="/events"
            className='px-8 md:px-10 py-2 md:py-2.5 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg text-sm md:text-base'
          >
            Load More
          </Link> */}
          <Link
            href="https://event.vohnetwork.com/events"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 md:px-10 py-2 md:py-2.5 bg-gray-800 hover:bg-gray-600 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg text-sm md:text-base"
          >
            See More
          </Link>

        </div>
      </div>
    </section>
  )
}

export default Events