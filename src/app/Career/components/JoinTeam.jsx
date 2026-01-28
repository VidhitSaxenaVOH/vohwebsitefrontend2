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
            <div className="relative z-10 max-w-6xl mx-auto px-0 md:px-0 lg:px-0">
                {/* Intro Text */}
                <p
                    className="text-center text-sm md:text-base lg:text-lg font-medium text-[#333333] leading-relaxed max-w-4xl mx-auto tracking-wider"
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    Fill out the form below and take your first step toward shaping the future of healthcare with Voice of Healthcare.
                </p>

                {/* Main Heading */}
                <h2
                    className="text-center text-2xl md:text-3xl lg:text-4xl font-bold mt-6 md:mt-8"
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    <span className="text-[#363030]">Join the </span>
                    <span className="bg-linear-to-r from-[#048DEF] to-[#02BD9A] bg-clip-text text-transparent">
                        VOH Team
                    </span>
                </h2>

                {/* Sub Heading */}
                <h3
                    className="text-center text-xl md:text-2xl lg:text-3xl font-bold text-[#363030] mt-2 md:mt-3"
                    style={{ fontFamily: "var(--font-ibm)" }}
                >
                    Apply Now
                </h3>

                {/* Instructions Row */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-0 mt-8 md:mt-10">
                    {/* Step 1 */}
                    <div className="flex-1 text-center px-4 md:px-6">
                        <p
                            className="text-sm md:text-base text-[#575757] font-semibold"
                            style={{ fontFamily: "var(--font-poppins)" }}
                        >
                            Browse our current openings below.
                        </p>
                    </div>

                    {/* Divider */}
                    <div className="hidden md:block w-px h-12 bg-[#03A8BF]"></div>
                    <div className="block md:hidden w-16 h-px bg-[#03A8BF]"></div>

                    {/* Step 2 */}
                    <div className="flex-1 text-center px-4 md:px-6">
                        <p
                            className="text-sm md:text-base text-[#575757] font-semibold"
                            style={{ fontFamily: "var(--font-poppins)" }}
                        >
                            Send your CV and a short statement on why you'd like to work with us to{' '}
                            <a
                                href="mailto:hr@vohnetwork.com"
                                className="text-[#03A8BF] font-medium hover:underline"
                            >
                                hr@vohnetwork.com
                            </a>
                            .
                        </p>
                    </div>

                    {/* Divider */}
                    <div className="hidden md:block w-px h-12 bg-[#03A8BF]"></div>
                    <div className="block md:hidden w-16 h-px bg-[#03A8BF]"></div>

                    {/* Step 3 */}
                    <div className="flex-1 text-center px-4 md:px-6">
                        <p
                            className="text-sm md:text-base text-[#575757] font-semibold"
                            style={{ fontFamily: "var(--font-poppins)" }}
                        >
                            Email Subject Line: Application – [Role]
                        </p>
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mt-8 md:mt-10">
                    {/* Apply Now Button */}
                    <Link
                        href="/careers/apply"
                        className="inline-flex items-center gap-2 px-6 md:px-6 py-2 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        Apply Now
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                        </svg>
                    </Link>

                    {/* About Us Button */}
                    <Link
                        href="/about"
                        className="inline-flex items-center justify-center px-6 md:px-6 py-2 bg-transparent text-[#363030] text-sm md:text-base font-medium rounded-full border-2 border-[#363030] hover:bg-[#363030] hover:text-white transition-colors"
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