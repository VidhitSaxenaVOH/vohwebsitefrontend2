import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const JoinTheTeam = () => {
    return (
        <section className="py-5 md:py-7 lg:py-8 px-4 md:px-8 lg:px-12">
            <div className="max-w-5xl mx-auto">
                {/* Main Heading */}
                <h1
                    className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-[#363030]"
                    style={{ fontFamily: "var(--font-ibm)" }}
                >
                    Join the team
                </h1>

                {/* Description */}
                <p
                    className="text-center text-sm md:text-base lg:text-lg text-[#5D5D5D] leading-relaxed mt-4 md:mt-6 max-w-4xl mx-auto"
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    Voice of healthcare is an employee-centred company that looks after every employee, gives autonomy to make choices, supports self-development and career growth. Our development team is always in search of talented individuals to join our employee-centred culture.
                </p>

                {/* VOH Image - Placeholder */}
                <div className="relative w-full max-w-3xl mx-auto mt-8 md:mt-10 lg:mt-12">
                    <div className="relative w-full aspect-video md:aspect-2/1">
                        <Image
                            src="/images/voh-team-collage.png"
                            alt="Voice of Healthcare"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </div>

                {/* About Us Button */}
                <div className="flex justify-center mt-6 md:mt-8">
                    <Link
                        href="/about"
                        className="inline-flex items-center justify-center px-8 md:px-10 py-2.5 md:py-3 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        About Us
                    </Link>
                </div>

                {/* Bottom Text */}
                <p
                    className="text-center text-sm md:text-base text-[#5D5D5D] mt-6 md:mt-8"
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    Navigate below to see our current open positions!
                </p>
            </div>
        </section>
    )
}

export default JoinTheTeam