// import React from 'react'

// interface BenefitItem {
//     id: number
//     icon: React.ReactNode
//     title: string
// }

// const benefitsData: BenefitItem[] = [
//     {
//         id: 1,
//         icon: (
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//             </svg>
//         ),
//         title: 'Employee referral bonus'
//     },
//     {
//         id: 2,
//         icon: (
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//             </svg>
//         ),
//         title: 'Industry Connections'
//     },
//     {
//         id: 3,
//         icon: (
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
//             </svg>
//         ),
//         title: 'Creative Freedom'
//     },
//     {
//         id: 4,
//         icon: (
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
//             </svg>
//         ),
//         title: 'Continuous Learning'
//     },
//     {
//         id: 5,
//         icon: (
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
//             </svg>
//         ),
//         title: 'Professional grow budget'
//     },
//     {
//         id: 6,
//         icon: (
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
//             </svg>
//         ),
//         title: 'Health care Insurance'
//     },
//     {
//         id: 7,
//         icon: (
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//             </svg>
//         ),
//         title: 'Fun team events'
//     },
//     {
//         id: 8,
//         icon: (
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
//             </svg>
//         ),
//         title: 'Dynamic Team Culture'
//     },
//     {
//         id: 9,
//         icon: (
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//             </svg>
//         ),
//         title: 'National & Global Reach'
//     }
// ]

// const WhyVOH = () => {
//     // Split benefits for two rows
//     const firstRowBenefits = benefitsData.slice(0, 5)
//     const secondRowBenefits = benefitsData.slice(5)

//     return (
//         <section className="py-5 md:py-6 lg:py-0 lg:mb-10 px-2 md:px-4 lg:px-6">
//             <div className="max-w-6xl mx-auto">
//                 {/* Main Heading */}
//                 <h2
//                     className="text-center text-2xl md:text-3xl lg:text-4xl font-bold text-[#000000]"
//                     style={{ fontFamily: "var(--font-poppins)" }}
//                 >
//                     Why Voice of Healthcare?
//                 </h2>

//                 {/* Description */}
//                 <p
//                     className="text-center text-sm md:text-base text-[#696969] leading-relaxed mt-3 md:mt-4 max-w-3xl mx-auto"
//                     style={{ fontFamily: "var(--font-poppins)" }}
//                 >
//                     We're more than a healthcare media company. We're catalysts for positive change in the global healthcare ecosystem.
//                 </p>

//                 {/* Benefits Grid */}
//                 <div className="mt-8 md:mt-10">
//                     {/* First Row - 5 items on desktop */}
//                     <div className="flex flex-wrap justify-center gap-3 md:gap-8  max-w-6xl mx-auto">
//                         {firstRowBenefits.map((benefit) => (
//                             <div
//                                 key={benefit.id}
//                                 className="flex items-center gap-2 px-4 py-2.5 bg-linear-to-r from-[#048DEF]/40 to-[#02BD9A]/40 rounded-lg hover:bg-[#C5EFF2] transition-colors"
//                             >
//                                 <span className="text-[#000000]">
//                                     {benefit.icon}
//                                 </span>
//                                 <span
//                                     className="text-sm md:text-base font-medium text-[#000000] whitespace-nowrap"
//                                     style={{ fontFamily: "var(--font-poppins)" }}
//                                 >
//                                     {benefit.title}
//                                 </span>
//                             </div>
//                         ))}
//                     </div>

//                     {/* Second Row - 4 items on desktop */}
//                     <div className="flex flex-wrap justify-center gap-3 md:gap-8 mt-3 md:mt-8 max-w-6xl mx-auto">
//                         {secondRowBenefits.map((benefit) => (
//                             <div
//                                 key={benefit.id}
//                                 className="flex items-center gap-2 px-4 py-2.5 bg-linear-to-r from-[#048DEF]/40 to-[#02BD9A]/40 rounded-lg hover:bg-[#C5EFF2] transition-colors"
//                             >
//                                 <span className="text-[#000000]">
//                                     {benefit.icon}
//                                 </span>
//                                 <span
//                                     className="text-sm md:text-base font-medium text-[#000000] whitespace-nowrap"
//                                     style={{ fontFamily: "var(--font-poppins)" }}
//                                 >
//                                     {benefit.title}
//                                 </span>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default WhyVOH



import React from 'react'

interface BenefitItem {
    id: number
    icon: React.ReactNode
    title: string
}

const benefitsData: BenefitItem[] = [
    {
        id: 1,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: 'Employee referral bonus'
    },
    {
        id: 2,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
        title: 'Industry Connections'
    },
    {
        id: 3,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
        ),
        title: 'Creative Freedom'
    },
    {
        id: 4,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        ),
        title: 'Continuous Learning'
    },
    {
        id: 5,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        ),
        title: 'Professional grow budget'
    },
    {
        id: 6,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        ),
        title: 'Health care Insurance'
    },
    {
        id: 7,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: 'Fun team events'
    },
    {
        id: 8,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        title: 'Dynamic Team Culture'
    },
    {
        id: 9,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: 'National & Global Reach'
    }
]

const WhyVOH = () => {
    return (
        <section className="py-5 md:py-6 lg:py-0 lg:mb-10 px-2 md:px-4 lg:px-6">
            <div className="max-w-6xl mx-auto">
                {/* Main Heading */}
                <h2
                    className="text-center text-2xl md:text-3xl lg:text-4xl font-bold text-[#000000]"
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    Why Voice of Healthcare?
                </h2>

                {/* Description */}
                <p
                    className="text-center text-sm md:text-base text-[#696969] leading-relaxed mt-3 md:mt-4 max-w-3xl mx-auto"
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    We're more than a healthcare media company. We're catalysts for positive change in the global healthcare ecosystem.
                </p>

                {/* Benefits Grid - 4 items per row */}
                <div className="flex justify-center mt-8 md:mt-10">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-5">
                        {benefitsData.map((benefit) => (
                            <div
                                key={benefit.id}
                                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg hover:opacity-80 transition-opacity min-w-40 md:min-w-[180px] lg:min-w-[200px]"
                                style={{
                                    background: 'linear-gradient(to right, rgba(4, 141, 239, 0.4), rgba(2, 189, 154, 0.4))'
                                }}
                            >
                                <span className="text-[#000000] shrink-0">
                                    {benefit.icon}
                                </span>
                                <span
                                    className="text-xs md:text-sm font-medium text-[#000000] whitespace-nowrap"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    {benefit.title}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WhyVOH