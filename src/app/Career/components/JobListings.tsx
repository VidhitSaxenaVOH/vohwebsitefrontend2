import React from 'react'
import Link from 'next/link'

interface JobItem {
    id: number
    title: string
    location: string
    type: string
    description: string
    slug: string
}

const jobsData: JobItem[] = [
    {
        id: 1,
        title: 'Full-Stack Developers',
        location: 'Gurugram',
        type: 'Full-time',
        description: 'Due to growing workload, we are looking for experienced and talented Full-Stack Developers to join our fast-paced Engineering team. You will work closely with Product, Design and Marketing to analyze, develop, debug, test, roll-out and support new and existing product features.',
        slug: 'full-stack-developer-1'
    },
    {
        id: 2,
        title: 'Full-Stack Developers',
        location: 'Gurugram',
        type: 'Full-time',
        description: 'Due to growing workload, we are looking for experienced and talented Full-Stack Developers to join our fast-paced Engineering team. You will work closely with Product, Design and Marketing to analyze, develop, debug, test, roll-out and support new and existing product features.',
        slug: 'full-stack-developer-2'
    },
    {
        id: 3,
        title: 'Full-Stack Developers',
        location: 'Gurugram',
        type: 'Full-time',
        description: 'Due to growing workload, we are looking for experienced and talented Full-Stack Developers to join our fast-paced Engineering team. You will work closely with Product, Design and Marketing to analyze, develop, debug, test, roll-out and support new and existing product features.',
        slug: 'full-stack-developer-3'
    },
    {
        id: 4,
        title: 'Full-Stack Developers',
        location: 'Gurugram',
        type: 'Full-time',
        description: 'Due to growing workload, we are looking for experienced and talented Full-Stack Developers to join our fast-paced Engineering team. You will work closely with Product, Design and Marketing to analyze, develop, debug, test, roll-out and support new and existing product features.',
        slug: 'full-stack-developer-4'
    },
    {
        id: 5,
        title: 'Full-Stack Developers',
        location: 'Gurugram',
        type: 'Full-time',
        description: 'Due to growing workload, we are looking for experienced and talented Full-Stack Developers to join our fast-paced Engineering team. You will work closely with Product, Design and Marketing to analyze, develop, debug, test, roll-out and support new and existing product features.',
        slug: 'full-stack-developer-5'
    },
    {
        id: 6,
        title: 'Full-Stack Developers',
        location: 'Gurugram',
        type: 'Full-time',
        description: 'Due to growing workload, we are looking for experienced and talented Full-Stack Developers to join our fast-paced Engineering team. You will work closely with Product, Design and Marketing to analyze, develop, debug, test, roll-out and support new and existing product features.',
        slug: 'full-stack-developer-6'
    }
]

const JobListings = () => {
    return (
        <section className='bg-[#EEF2F3]'>
            <div className="bg-[#FFFFFF] rounded-b-[30px] md:rounded-b-[50px] lg:rounded-b-[70px] pb-10 md:pb-14 lg:pb-16">
                <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12 pt-8 md:pt-10">
                    {/* Jobs Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
                        {jobsData.map((job) => (
                            <div
                                key={job.id}
                                className="flex flex-col"
                            >
                                {/* Job Title */}
                                <h3
                                    className="text-lg md:text-xl lg:text-2xl font-bold text-[#363030]"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    {job.title}
                                </h3>

                                {/* Tags */}
                                <div className="flex items-center gap-2 mt-2 md:mt-3">
                                    {/* Location Tag */}
                                    <span
                                        className="px-3 py-1 text-xs md:text-sm text-[#000000] border border-[#000000] rounded-full"
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        {job.location}
                                    </span>

                                    {/* Type Tag */}
                                    <span
                                        className="px-3 py-1 text-xs md:text-sm text-[#000000] border border-[#000000] rounded-full"
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        {job.type}
                                    </span>
                                </div>

                                {/* Description */}
                                <p
                                    className="text-sm md:text-base text-black leading-tight mt-3 md:mt-4 line-clamp-6"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    {job.description}
                                </p>

                                {/* Arrow Button */}
                                <Link
                                    href={`/careers/${job.slug}`}
                                    className="inline-flex items-center justify-center w-fit mt-4 md:mt-5 px-8 md:px-14 py-2 bg-[#363030] text-white rounded-full hover:bg-[#1e2d3a] transition-colors group"
                                    aria-label={`View ${job.title} position`}
                                >
                                    <svg
                                        className="w-6 h-6 transform group-hover:translate-x-1 transition-transform"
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
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default JobListings