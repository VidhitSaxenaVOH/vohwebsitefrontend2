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
        title: 'Assistant Manager/Executive – Digital Marketing ',
        location: 'Gurugram',
        type: 'Full-time',
        description: 'Join our Digital Marketing team to lead performance-driven campaigns, manage brand communication, and amplify our online presence. Perfect for someone who loves data, creativity, and fast-paced experimentation.',
        slug: 'full-stack-developer-1'
    },
    {
        id: 2,
        title: 'Growth – Business Development',
        location: 'Gurugram',
        type: 'Full-time',
        description: 'Be part of our high-energy Growth team where strategy meets action. You’ll explore new markets, build partnerships, and drive revenue opportunities that fuel our expansion.',
        slug: 'full-stack-developer-2'
    },
    {
        id: 3,
        title: 'Social Media ',
        location: 'Gurugram',
        type: 'Full-time',
        description: 'Bring your creativity to life by crafting scroll‑stopping content! As a Social Media Intern, you’ll manage posts, track trends, and help shape our digital brand identity.',
        slug: 'full-stack-developer-3'
    },
    {
        id: 4,
        title: 'Consulting',
        location: 'Gurugram',
        type: 'Full-time',
        description: 'Help solve complex business challenges by turning insights into strategy. You’ll collaborate with leadership, deliver high-impact recommendations, and support key organizational decisions.',
        slug: 'full-stack-developer-4'
    },
    {
        id: 5,
        title: 'Media & Content Interns',
        location: 'Gurugram',
        type: 'Full-time',
        description: 'Unleash your creativity by producing engaging videos, graphics, and written content that bring our brand stories to life. As a Media & Content Intern, you’ll collaborate across teams, experiment with fresh ideas, and help shape high‑impact digital narratives.',
        slug: 'full-stack-developer-5'
    },
    {
        id: 6,
        title: 'Operations Executive',
        location: 'Gurugram',
        type: 'Full-time',
        description: 'Become the backbone of smooth execution! In this role, you’ll support day‑to‑day operations, coordinate with cross‑functional teams, and help streamline processes to keep everything running efficiently. Perfect for someone who loves structure, problem‑solving, and getting things done.',
        slug: 'full-stack-developer-6'
    }
]

const JobListings = () => {
    return (
        <section className='bg-[#EEF2F3]'>
            <div className="bg-[#FFFFFF] rounded-b-[20px] md:rounded-b-[40px] lg:rounded-b-[40px] pb-10 md:pb-14 lg:pb-16">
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


                                {/* Description */}
                                <p
                                    className="text-sm md:text-base text-black leading-tight mt-3 md:mt-4 line-clamp-6"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    {job.description}
                                </p>

                                {/* Arrow Button */}
                                <Link
                                    href={`/forms/career-form`}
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