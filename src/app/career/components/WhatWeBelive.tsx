import React from 'react'

const WhatWeBelieveIn = () => {
    return (
        <section
            className="py-5 md:py-7 lg:py-8 px-4 md:px-8 lg:px-12"
            style={{ background: 'linear-gradient(135deg, #e8f7fd 0%, #edfaf6 100%)' }}
        >
            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <h2
                    className="text-center text-2xl md:text-3xl lg:text-4xl font-bold text-[#111111] mb-8 md:mb-10"
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    What We Believe In
                </h2>

                {/* Two column layout */}
                <div className="flex flex-col md:flex-row items-start gap-0 tracking-wider">

                    {/* Mission Column */}
                    <div className="flex-1 flex flex-col items-center md:items-end gap-4 pb-6 md:pb-0 md:pr-8">
                        {/* Badge */}
                        <div
                            className="inline-flex items-center justify-center px-6 py-2 bg-white rounded-full shadow-sm border border-[#e0f5f5]"
                            style={{ fontFamily: "var(--font-poppins)" }}
                        >
                            <span className="text-base md:text-lg font-bold text-[#00adb5]" style={{ fontFamily: "var(--font-ibm)" }}
>
                                Our Mission
                            </span>
                        </div>

                        {/* Text */}
                        <p
                            className="text-sm md:text-base text-[#444444] leading-relaxed text-center md:text-right max-w-xs md:max-w-sm"
                            style={{ fontFamily: "var(--font-poppins)" }}
                        >
                            To deliver accurate, insightful, and credible healthcare content that informs audiences, amplifies industry voices, and drives innovation, policy dialogue, and inclusive healthcare transformation.
                        </p>
                    </div>

                    {/* Divider */}
                    <div className="hidden md:flex flex-col items-center self-stretch pt-1">
                        <div className="w-1.5 rounded-full flex-1 mt-12" style={{ background: 'linear-gradient(to bottom, #02BD9A, #048DEF)' }} />
                    </div>

                    {/* Mobile Divider */}
                    <div className="md:hidden w-16 h-0.5 mx-auto my-2" style={{ background: 'linear-gradient(to right, #00adb5, #02bd9a)' }} />

                    {/* Vision Column */}
                    <div className="flex-1 flex flex-col items-center md:items-start gap-4 pt-6 md:pt-0 md:pl-8">
                        {/* Badge */}
                        <div
                            className="inline-flex items-center justify-center px-6 py-2 bg-white rounded-full shadow-sm border border-[#e0f5f5]"
                            style={{ fontFamily: "var(--font-poppins)" }}
                        >
                            <span className="text-base md:text-lg font-bold text-[#00adb5]" style={{ fontFamily: "var(--font-ibm)" }}
>
                                Our Vision
                            </span>
                        </div>

                        {/* Text */}
                        <p
                            className="text-sm md:text-base text-[#444444] leading-relaxed text-center md:text-left max-w-xs md:max-w-sm"
                            style={{ fontFamily: "var(--font-poppins)" }}
                        >
                            To be India&apos;s most trusted and influential healthcare media platform—shaping narratives with depth, integrity, and impact to support a stronger, more accessible, future-ready healthcare ecosystem.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default WhatWeBelieveIn