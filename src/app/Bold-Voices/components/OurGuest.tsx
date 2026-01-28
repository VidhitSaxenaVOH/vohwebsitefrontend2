import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface Guest {
    id: number
    name: string
    title: string
    organization: string
    image: string
    slug: string
}

const guestsData: Guest[] = [
    {
        id: 1,
        name: 'Dr. Naresh Trehan',
        title: 'The Chairman and Managing Director',
        organization: 'Medanta',
        image: '/KN 1.png',
        slug: 'dr-naresh-trehan'
    },
    {
        id: 2,
        name: 'Dr. Naresh Trehan',
        title: 'The Chairman and Managing Director',
        organization: 'Medanta',
        image: '/KN 1.png',
        slug: 'dr-naresh-trehan-2'
    },
    {
        id: 3,
        name: 'Dr. Naresh Trehan',
        title: 'The Chairman and Managing Director',
        organization: 'Medanta',
        image: '/KN 1.png',
        slug: 'dr-naresh-trehan-3'
    },
    {
        id: 4,
        name: 'Dr. Naresh Trehan',
        title: 'The Chairman and Managing Director',
        organization: 'Medanta',
        image: '/KN 1.png',
        slug: 'dr-naresh-trehan-4'
    },
    {
        id: 5,
        name: 'Dr. Naresh Trehan',
        title: 'The Chairman and Managing Director',
        organization: 'Medanta',
        image: '/KN 1.png',
        slug: 'dr-naresh-trehan-5'
    }
]

const OurGuests = () => {
    return (
        <section className="py-6 md:py-8 px-4 md:px-8 lg:px-10 max-w-6xl mx-auto">
            {/* Heading */}
            <h2
                className="text-3xl md:text-4xl font-black text-[#363030] text-center mb-6 md:mb-8 uppercase tracking-wide"
                style={{ fontFamily: "var(--font-poppins)" }}
            >
                Our Guests
            </h2>

            {/* Guests Flex Container - Centers items including last row */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
                {guestsData.map((guest) => (
                    <Link
                        key={guest.id}
                        href={`/guests/${guest.slug}`}
                        className="relative flex items-center w-full sm:w-[calc(50%-16px)] lg:w-[calc(33.333%-22px)] max-w-[340px] group"
                    >
                        {/* Guest Image and Info Card Container */}
                        <div className="flex items-center w-full object-center">
                            {/* Left Image (no circle, full rectangular) */}
                            <div className="relative w-[120px] md:w-[150px] h-[140px] md:h-[150px] z-10 shrink-0 left-6 bottom-5 md:left-4 md:bottom-6">
                                <Image
                                    src={guest.image}
                                    alt={guest.name}
                                    fill
                                    className="object-contain object-top"
                                />
                            </div>

                            {/* Teal Info Card */}
                            <div
                                className="relative -ml-4 md:-ml-14 pl-10 md:pl-16 pr-2 md:pr-6 py-4 md:py-1 rounded-2xl flex-1"
                                style={{ background: "#02AABB" }}
                            >
                                <div className="flex flex-col">
                                    <h3
                                        className="text-sm md:text-base font-semibold text-white leading-tight"
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        {guest.name}
                                    </h3>

                                    <p
                                        className="text-xs md:text-xs text-white/90 leading-tight tracking-tighterline-clamp-2  mt-0.5"
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        {guest.title} of {guest.organization}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Load More Button */}
            <div className="flex justify-center mt-8 md:mt-12">
                <button
                    className="px-8 py-2.5 bg-[#363030] text-white text-sm md:text-base font-medium rounded-full hover:bg-[#1e2d3a] transition-colors"
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    Load More
                </button>
            </div>
        </section>
    )
}

export default OurGuests