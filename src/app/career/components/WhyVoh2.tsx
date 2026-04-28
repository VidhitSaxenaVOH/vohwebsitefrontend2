import React from 'react'

const benefitsData = [
    {
        id: 1,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
        title: 'Industry Connections',
    },
    {
        id: 2,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
        ),
        title: 'Creative Freedom',
    },
    {
        id: 3,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        ),
        title: 'Continuous Learning',
    },
    {
        id: 4,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        ),
        title: 'Professional grow budget',
    },
    {
        id: 5,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
        title: 'Health care Insurance',
    },
    {
        id: 6,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        title: 'Dynamic Team Culture',
    },
    {
        id: 7,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: 'National & Global Reach',
    },
]

const taglineItems = [
    'We work hard',
    'We celebrate wins',
    'And we never stop learning',
]

const WhyVOH = () => {
    return (
        <section className='' style={{ background: 'linear-gradient(135deg, #e8f7fd 0%, #edfaf6 100%)' }}>
            <div
                className="bg-white rounded-b-[20px] sm:rounded-b-[40px] py-5 md:py-7 lg:py-8 px-4 md:px-8 lg:px-12"
                
            >
                <div className="max-w-6xl mx-auto">

                    {/* Heading */}
                    <h2
                        className="text-center text-2xl md:text-3xl lg:text-4xl font-bold text-[#111111]"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        Why Voice of Healthcare?
                    </h2>

                    {/* Description */}
                    <p
                        className="text-center text-sm md:text-base text-[#696969] leading-relaxed mt-3 md:mt-4 max-w-2xl mx-auto"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        We're more than a healthcare media company. We're catalysts for positive change in the global healthcare ecosystem.
                    </p>

                    {/* Benefits pills — flex wrap, centered */}
                    <div className="flex flex-wrap justify-center gap-3 md:gap-6 mt-8 md:mt-10">
                        {benefitsData.map((benefit) => (
                            <div
                                key={benefit.id}
                                className="flex flex-row items-center justify-center gap-3 px-5 py-3 rounded-2xl min-w-[120px] md:min-w-[140px]"
                                style={{
                                    background: 'linear-gradient(to right, #CDF2EB, #CCE8FB)',
                                    border: '1px solid rgba(0, 173, 181, 0.2)',
                                }}
                            >
                                <span className="text-[#00adb5]">
                                    {benefit.icon}
                                </span>
                                <span
                                    className="text-sm md:text-base font-medium text-[#1a1a1a] text-center leading-snug"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    {benefit.title}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Tagline row */}
                    <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mt-8 md:mt-10">
                        {taglineItems.map((item, index) => (
                            <React.Fragment key={item}>
                                <span
                                    className="text-sm md:text-base text-[#444444]"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    {item}
                                </span>
                                {index < taglineItems.length - 1 && (
                                    <span className="text-[#00adb5] font-bold text-lg leading-none">•</span>
                                )}
                            </React.Fragment>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    )
}

export default WhyVOH