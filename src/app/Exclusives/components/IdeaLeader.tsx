// // import Heading from '@/app/components/heading'
// // import React from 'react'

// // const IdeaLeader = () => {
// //   return (
// //     <>
// //     <Heading title="IDEA LEADERS" linkText="EXPLORE ALL" linkHref="/idea-leader" />
// //     </>
// //   )
// // }

// // export default IdeaLeader



// import Heading from '@/app/components/heading'
// import React from 'react'
// import Image from 'next/image'
// import Link from 'next/link'

// interface IdeaLeaderItem {
//     id: number
//     name: string
//     image: string
//     title: string
//     date: string
//     slug: string
// }

// const ideaLeadersData: IdeaLeaderItem[] = [
//     {
//         id: 1,
//         name: 'Anurag Gupta',
//         image: '/images/idea-leaders/anurag-gupta.jpg',
//         title: 'Empowering the Dental Ecosystem Through Purpose-Driven Innovation',
//         date: '06. Nov 2025',
//         slug: 'anurag-gupta-dental-ecosystem'
//     },
//     {
//         id: 2,
//         name: 'Anurag Gupta',
//         image: '/images/idea-leaders/anurag-gupta.jpg',
//         title: 'Empowering the Dental Ecosystem Through Purpose-Driven Innovation',
//         date: '06. Nov 2025',
//         slug: 'anurag-gupta-dental-ecosystem-2'
//     },
//     {
//         id: 3,
//         name: 'Anurag Gupta',
//         image: '/images/idea-leaders/anurag-gupta.jpg',
//         title: 'Empowering the Dental Ecosystem Through Purpose-Driven Innovation',
//         date: '06. Nov 2025',
//         slug: 'anurag-gupta-dental-ecosystem-3'
//     },
//     {
//         id: 4,
//         name: 'Anurag Gupta',
//         image: '/images/idea-leaders/anurag-gupta.jpg',
//         title: 'Empowering the Dental Ecosystem Through Purpose-Driven Innovation',
//         date: '06. Nov 2025',
//         slug: 'anurag-gupta-dental-ecosystem-4'
//     },
//     {
//         id: 5,
//         name: 'Anurag Gupta',
//         image: '/images/idea-leaders/anurag-gupta.jpg',
//         title: 'Empowering the Dental Ecosystem Through Purpose-Driven Innovation',
//         date: '06. Nov 2025',
//         slug: 'anurag-gupta-dental-ecosystem-5'
//     },
//     {
//         id: 6,
//         name: 'Anurag Gupta',
//         image: '/images/idea-leaders/anurag-gupta.jpg',
//         title: 'Empowering the Dental Ecosystem Through Purpose-Driven Innovation',
//         date: '06. Nov 2025',
//         slug: 'anurag-gupta-dental-ecosystem-6'
//     },
//     {
//         id: 7,
//         name: 'Anurag Gupta',
//         image: '/images/idea-leaders/anurag-gupta.jpg',
//         title: 'Empowering the Dental Ecosystem Through Purpose-Driven Innovation',
//         date: '06. Nov 2025',
//         slug: 'anurag-gupta-dental-ecosystem-7'
//     }
// ]

// const IdeaLeader = () => {
//     // Split data for two rows - first 3 for horizontal layout, rest for vertical layout
//     const horizontalCards = ideaLeadersData.slice(0, 3)
//     const verticalCards = ideaLeadersData.slice(3)

//     return (
//         <section className="py-8 md:py-12">
//             {/* Header */}
//             <Heading title="IDEA LEADER" linkText="EXPLORE ALL" linkHref="/idea-leader" />

//             <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 mt-6 md:mt-10">
//                 {/* First Row - Horizontal Cards (3 columns) */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
//                     {horizontalCards.map((leader) => (
//                         <Link
//                             key={leader.id}
//                             href={`/idea-leader/${leader.slug}`}
//                             className="flex items-start gap-4 group"
//                         >
//                             {/* Circular Image */}
//                             <div className="relative w-20 h-20 md:w-[90px] md:h-[90px] rounded-full overflow-hidden shrink-0 border-2 border-gray-100">
//                                 <Image
//                                     src={leader.image}
//                                     alt={leader.name}
//                                     fill
//                                     className="object-cover"
//                                 />
//                             </div>

//                             {/* Content */}
//                             <div className="flex flex-col gap-1 pt-1">
//                                 {/* Title with Name */}
//                                 <h3
//                                     className="text-sm md:text-base font-bold text-[#1A1A1A] leading-snug group-hover:text-[#03A8BF] transition-colors"
//                                     style={{ fontFamily: "var(--font-ibm)" }}
//                                 >
//                                     {leader.name}: {leader.title}
//                                 </h3>

//                                 {/* Date */}
//                                 <p
//                                     className="text-xs md:text-sm text-[#5D5D5D]"
//                                     style={{ fontFamily: "var(--font-poppins)" }}
//                                 >
//                                     {leader.date}
//                                 </p>
//                             </div>
//                         </Link>
//                     ))}
//                 </div>

//                 {/* Second Row - Vertical Cards (4 columns) */}
//                 <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-10 md:mt-14">
//                     {verticalCards.map((leader) => (
//                         <Link
//                             key={leader.id}
//                             href={`/idea-leader/${leader.slug}`}
//                             className="flex flex-col items-center text-center group"
//                         >
//                             {/* Circular Image */}
//                             <div className="relative w-[100px] h-[100px] md:w-[120px] md:h-[120px] rounded-full overflow-hidden border-2 border-gray-100 mb-3">
//                                 <Image
//                                     src={leader.image}
//                                     alt={leader.name}
//                                     fill
//                                     className="object-cover"
//                                 />
//                             </div>

//                             {/* Name */}
//                             <h3
//                                 className="text-base md:text-lg font-bold text-[#363030] group-hover:text-[#03A8BF] transition-colors"
//                                 style={{ fontFamily: "var(--font-ibm)" }}
//                             >
//                                 {leader.name}
//                             </h3>

//                             {/* Title */}
//                             <p
//                                 className="text-sm md:text-base text-[#1A1A1A] font-medium leading-snug mt-1 line-clamp-2"
//                                 style={{ fontFamily: "var(--font-ibm)" }}
//                             >
//                                 {leader.title}
//                             </p>

//                             {/* Date */}
//                             <p
//                                 className="text-xs md:text-sm text-[#5D5D5D] mt-1"
//                                 style={{ fontFamily: "var(--font-poppins)" }}
//                             >
//                                 {leader.date}
//                             </p>
//                         </Link>
//                     ))}
//                 </div>

//                 {/* Read More Button */}
//                 <div className="flex justify-center mt-10 md:mt-14">
//                     <Link
//                         href="/idea-leader"
//                         className="px-8 py-1.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
//                         style={{ fontFamily: "var(--font-poppins)" }}
//                     >
//                         Read More
//                     </Link>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default IdeaLeader


import Heading from '@/app/components/heading'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface IdeaLeaderItem {
    id: number
    name: string
    image: string
    title: string
    date: string
    slug: string
}

const ideaLeadersData: IdeaLeaderItem[] = [
    {
        id: 1,
        name: 'Dr. Naresh Trehan',
        image: '/images/idea-leaders/dr-naresh-trehan.jpg',
        title: 'Empowering the Dental Ecosystem Through',
        date: '06. Nov 2025',
        slug: 'dr-naresh-trehan-dental-ecosystem'
    },
    {
        id: 2,
        name: 'Dr. Naresh Trehan',
        image: '/images/idea-leaders/dr-naresh-trehan.jpg',
        title: 'Empowering the Dental Ecosystem Through',
        date: '06. Nov 2025',
        slug: 'dr-naresh-trehan-dental-ecosystem-2'
    },
    {
        id: 3,
        name: 'Dr. Naresh Trehan',
        image: '/images/idea-leaders/dr-naresh-trehan.jpg',
        title: 'Empowering the Dental Ecosystem Through',
        date: '06. Nov 2025',
        slug: 'dr-naresh-trehan-dental-ecosystem-3'
    },
    {
        id: 4,
        name: 'Dr. Naresh Trehan',
        image: '/images/idea-leaders/dr-naresh-trehan.jpg',
        title: 'Empowering the Dental Ecosystem Through',
        date: '06. Nov 2025',
        slug: 'dr-naresh-trehan-dental-ecosystem-4'
    }
]

const IdeaLeader = () => {
    return (
        <section className="py-8 md:py-12">
            {/* Header */}
            <Heading title="IDEA LEADER" linkText="EXPLORE ALL" linkHref="/idea-leader" />

            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 mt-6 md:mt-10">
                {/* Cards Grid - 2 columns on mobile, 3 on medium, 4 on large */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
                    {ideaLeadersData.map((leader) => (
                        <Link
                            key={leader.id}
                            href={`/idea-leader/${leader.slug}`}
                            className="flex flex-col bg-white rounded-2xl md:rounded-3xl p-4 md:p-5 shadow-[0_2px_15px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-shadow group"
                        >
                            {/* Top Section - Image and Name */}
                            <div className="flex items-center gap-3 md:gap-4">
                                {/* Circular Image with Border */}
                                <div className="relative w-[70px] h-[70px] md:w-26 md:h-26 rounded-full overflow-hidden shrink-0 border-[3px] border-[#03A8BF]/30">
                                    <Image
                                        src={leader.image}
                                        alt={leader.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                {/* Name */}
                                <h3
                                    className="text-sm md:text-base lg:text-lg font-bold text-[#363030] leading-tight"
                                    style={{ fontFamily: "var(--font-ibm)" }}
                                >
                                    {leader.name}
                                </h3>
                            </div>

                            {/* Title - Centered */}
                            <p
                                className="text-sm md:text-base text-[#000000] font-semibold text-center leading-snug mt-4 line-clamp-2"
                                style={{ fontFamily: "var(--font-poppins)" }}
                            >
                                {leader.title}
                            </p>

                            {/* Date - Centered */}
                            <p
                                className="text-xs md:text-sm text-[#5D5D5D] text-center mt-2"
                                style={{ fontFamily: "var(--font-poppins)" }}
                            >
                                {leader.date}
                            </p>
                        </Link>
                    ))}
                </div>

                {/* Read More Button */}
                <div className="flex justify-center mt-8 md:mt-12">
                    <Link
                        href="/idea-leader"
                        className="px-8 py-2 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        Read More
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default IdeaLeader