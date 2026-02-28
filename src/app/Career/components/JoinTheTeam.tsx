import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const JoinTheTeam = () => {
    return (
        <section
            className="py-5 md:py-7 lg:py-8 px-4 md:px-8 lg:px-12"
            style={{ background: 'linear-gradient(135deg, #e8f7fd 0%, #edfaf6 100%)' }}
        >
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-4">

                    {/* Left Content */}
                    <div className="flex-1 flex flex-col items-start gap-4 w-full">

                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-12 py-4 bg-white rounded-full shadow-sm"
                            style={{ fontFamily: "var(--font-poppins)" }}
                        >
                            <span className="w-2.5 h-2.5 rounded-full bg-[#00adb5] shrink-0" />
                            <span className="text-2xl font-semibold text-[#00adb5]">
                                Careers at VOH Network
                            </span>
                        </div>

                        {/* Main Heading */}
                        <h1
                            className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#363030] leading-14"
                            style={{ fontFamily: "var(--font-ibm)" }}
                        >
                            Where Healthcare Meets Innovation.<br />
                            And You Meet Your Next Big Leap.
                        </h1>

                        {/* Paragraphs */}
                        <div className="flex flex-col gap-3 mt-1">
                            <p
                                className="text-sm md:text-base text-[#444444] leading-relaxed"
                                style={{ fontFamily: "var(--font-poppins)" }}
                            >
                                Welcome to <strong>VOH Network – Voice of Healthcare</strong>, India&apos;s largest dedicated healthcare media platform.
                            </p>
                            <p
                                className="text-sm md:text-base text-[#444444] leading-relaxed"
                                style={{ fontFamily: "var(--font-poppins)" }}
                            >
                                If you&apos;re passionate about shaping the future of healthcare—through storytelling, data, technology, strategy, or creative innovation—you&apos;re in the right place.
                            </p>
                            <p
                                className="text-sm md:text-base text-[#444444] leading-relaxed"
                                style={{ fontFamily: "var(--font-poppins)" }}
                            >
                                At VOH Network, you won&apos;t just &quot;<strong>work</strong>.&quot;<br />
                                You&apos;ll <strong>build, create, collaborate, and lead</strong> conversations that matter to the healthcare ecosystem.
                            </p>
                        </div>

                        {/* About Us Button */}
                        
                    </div>

                    {/* Right Image */}
                    <div className="flex-1 w-full flex items-center justify-center">
                        <div className="relative w-full max-w-sm md:max-w-md lg:max-w-lg aspect-square">
                            <Image
                                src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772274967426%3A0.5813748749100447.png"
                                alt="Careers at VOH Network"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>


                </div>

                
                    <div className="mt-0 text-center">
                            <Link
                                href="/about-us"
                                className="inline-flex items-center justify-center px-10 py-3 bg-[#363030] text-white text-sm font-semibold rounded-full hover:bg-[#333333] transition-colors"
                                style={{ fontFamily: "var(--font-poppins)" }}
                            >
                                About Us
                            </Link>
                        </div>
            </div>
        </section>
    )
}

export default JoinTheTeam