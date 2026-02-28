import React from 'react'
import Image from 'next/image'

const thriversData = [
    {
        id: 1,
        title: 'Critical thinkers',
        image: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772274251148%3A0.608421206394476.png',
    },
    {
        id: 2,
        title: 'Passionate storytellers',
        image: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772274294648%3A0.8266528277756049.png',
    },
    {
        id: 3,
        title: 'Data-driven researchers',
        image: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772274348209%3A0.9169017835025646.png',
    },
    {
        id: 4,
        title: 'Creative strategists',
        image: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772274385768%3A0.5280022314085329.png',
    },
    {
        id: 5,
        title: 'Event & content innovators',
        image: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772274429153%3A0.4759588336045437.png',
    },
    {
        id: 6,
        title: 'Digital-first communicators',
        image: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772274476400%3A0.22891935911569106.png',
    },
    {
        id: 7,
        title: 'Problem-solvers with a sense of ownership',
        image: 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772274516524%3A0.26349675665302663.png',
    },
]

const WhoThrivesAtVOH = () => {
    return (
        <section
            className=""
            style={{ background: 'linear-gradient(135deg, #e8f7fd 0%, #edfaf6 100%)' }}
        >
            <div className="bg-white rounded-t-[20px] sm:rounded-t-[40px] py-5 md:py-7 lg:py-8 px-4 md:px-8 lg:px-12">
                <div className="max-w-7xl mx-auto">

                    {/* Heading */}
                    <h2
                        className="text-center text-2xl md:text-3xl lg:text-4xl font-bold text-[#111111] mb-10 md:mb-12"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        Who Thrives at VOH?
                    </h2>

                    {/* Items — flex wrap, horizontally centered */}
                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-8 md:gap-x-10 md:gap-y-10">
                        {thriversData.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-row items-center gap-4"
                            >
                                {/* Image */}
                                <div className="relative w-16 h-16 md:w-16 md:h-16">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-contain"
                                    />
                                </div>

                                {/* Pill with gradient — no icon */}
                                <div
                                    className="px-4 md:px-4 py-2  rounded-full text-sm md:text-[15px] font-semibold text-[#111111] text-center leading-snug"
                                    style={{
                                        background: 'linear-gradient(to right, #CDF2EB, #CCE8FB)',
                                        border: '1px solid rgba(0, 173, 181, 0.2)',
                                        fontFamily: "var(--font-poppins)",
                                        maxWidth: '300px',
                                    }}
                                >
                                    {item.title}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom divider line */}
                    <div className="mt-10 md:mt-12 flex justify-center">
                        <div
                            className="w-32 h-0.5 rounded-full"
                            style={{ background: 'linear-gradient(to right, #00adb5, #02bd9a)' }}
                        />
                    </div>

                </div>
            </div>
        </section>
    )
}

export default WhoThrivesAtVOH