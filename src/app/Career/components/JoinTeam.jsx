import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const JoinTeam = () => {
    return (
        <section className="relative bg-[#E8F4F5] py-6 md:py-8 lg:py-10 overflow-hidden">
            {/* Decorative Ring - Left */}
            <div className="absolute -top-20 -left-16 md:-left-20 lg:-left-12 w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48">
                <Image
                    src="/ring-left.png"
                    alt=""
                    fill
                    className="object-contain"
                    aria-hidden="true"
                />
            </div>

            {/* Decorative Ring - Right */}
            <div className="absolute bottom-30 -right-16 md:-right-20 lg:-right-16 w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48">
                <Image
                    src="/ring-right.png"
                    alt=""
                    fill
                    className="object-contain"
                    aria-hidden="true"
                />
            </div>

            {/* Content Container */}
            <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 lg:px-12">

                {/* Main Heading */}
                <h2
                    className="text-center text-2xl md:text-3xl lg:text-4xl font-bold"
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    <span className="text-[#363030]">Ready to Join the </span>
                    <span style={{ background: 'linear-gradient(to right, #048DEF, #02BD9A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                        VOH Network?
                    </span>
                </h2>

                {/* Body Text */}
                <p
                    className="text-center text-sm md:text-base text-[#444444] leading-relaxed mt-4 md:mt-5 max-w-2xl mx-auto"
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    If the world of healthcare excites you— If storytelling gives you a spark—<br className="hidden sm:block" />
                    If you want your work to matter—<br className="hidden sm:block" />
                    Then VOH Network is the place for you.
                </p>

                {/* Apply email link */}
                <p
                    className="text-center mt-4 md:mt-5 text-sm md:text-base font-medium"
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    Apply at:{' '}
                    <a
                        href="mailto:careers@vohnetwork.com"
                        className="text-[#03A8BF] hover:underline"
                    >
                        careers@vohnetwork.com
                    </a>
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mt-6 md:mt-8">
                    {/* Apply Now Button */}
                    <Link
                        href="/forms/career-form"
                        className="inline-flex items-center gap-2 px-6 md:px-8 py-2.5 bg-[#1a1a1a] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#333333] transition-colors"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        Apply Now
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>

                    {/* About Us Button */}
                    <Link
                        href="/about-us"
                        className="inline-flex items-center justify-center px-6 md:px-8 py-2.5 bg-transparent text-[#363030] text-sm md:text-base font-medium rounded-full border-2 border-[#363030] hover:bg-[#363030] hover:text-white transition-colors"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        About Us
                    </Link>
                </div>

            </div>
        </section>
    )
}

export default JoinTeam