import React from 'react'

const WhyVOH = () => {
    return (
        <section className='' style={{ background: 'linear-gradient(135deg, #e8f7fd 0%, #edfaf6 100%)' }}>
            <div className="py-10 md:py-14 lg:py-16 px-4 md:px-8 lg:px-12 rounded-[20px] sm:rounded-[40px]"
                style={{ backgroundColor: 'white' }}
            >
                <div className="max-w-6xl mx-auto">
                    {/* Main Heading */}
                    <h2
                        className="text-center text-2xl md:text-3xl lg:text-4xl font-bold text-[#111111] mb-2"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        Why Voice of Healthcare?
                    </h2>

                    {/* Description */}
                    <p
                        className="text-center text-sm md:text-base text-[#555555] leading-relaxed mt-2 mb-8 md:mb-10 max-w-2xl mx-auto"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        Because at VOH Network, you become part of a mission that impacts millions.
                    </p>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-24 max-w-5xl mx-auto">

                        {/* Card 1 - We're Domain-Deep */}
                        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-7 flex flex-col gap-3">
                            <h3
                                className="text-base md:text-lg font-semibold"
                                style={{ color: '#00adb5', fontFamily: "var(--font-poppins)" }}
                            >
                                We&apos;re Domain-Deep
                            </h3>
                            <p
                                className="text-sm text-[#444444] leading-relaxed"
                                style={{ fontFamily: "var(--font-poppins)" }}
                            >
                                Healthcare isn&apos;t a beat for us — it&apos;s our universe.
                            </p>
                            <ul className="flex flex-col gap-2 mt-1">
                                {[
                                    'Health policy & public health',
                                    'Hospitals & diagnostics',
                                    'Medtech & digital health',
                                    'Life sciences & biotech',
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-2 text-sm text-[#333333]"
                                        style={{ fontFamily: "var(--font-poppins)" }}>
                                        <span className="mt-1.5 w-2 h-2 rounded-full shrink-0" style={{ background: '#111111' }} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Card 2 - We're Media-Agile */}
                        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-7 flex flex-col gap-3">
                            <h3
                                className="text-base md:text-lg font-semibold"
                                style={{ color: '#00adb5', fontFamily: "var(--font-poppins)" }}
                            >
                                We&apos;re Media-Agile
                            </h3>
                            <ul className="flex flex-col gap-2 mt-1">
                                {[
                                    'Digital articles & feature stories',
                                    'Video explainers & interviews',
                                    'Podcasts & newsletters',
                                    'On-ground & virtual events',
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-2 text-sm text-[#333333]"
                                        style={{ fontFamily: "var(--font-poppins)" }}>
                                        <span className="mt-1.5 w-2 h-2 rounded-full shrink-0" style={{ background: '#111111' }} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Card 3 - We're Future-Focused */}
                        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-7 flex flex-col gap-3 md:col-span-2 lg:col-span-1">
                            <h3
                                className="text-base md:text-lg font-semibold"
                                style={{ color: '#00adb5', fontFamily: "var(--font-poppins)" }}
                            >
                                We&apos;re Future-Focused
                            </h3>
                            <p
                                className="text-sm text-[#444444] leading-relaxed"
                                style={{ fontFamily: "var(--font-poppins)" }}
                            >
                                From AI-led research to bold storytelling formats — we encourage experimentation and rapid execution.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>

    )
}

export default WhyVOH