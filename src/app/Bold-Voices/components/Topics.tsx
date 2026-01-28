import React from 'react'
import Link from 'next/link'

interface Topic {
    id: number
    name: string
    slug: string
}

const topicsData: Topic[] = [
    {
        id: 1,
        name: 'Vascular Continuum',
        slug: 'vascular-continuum'
    },
    {
        id: 2,
        name: 'Hematological Disorders',
        slug: 'hematological-disorders'
    },
    {
        id: 3,
        name: 'Lung Cancer',
        slug: 'lung-cancer'
    },
    {
        id: 4,
        name: 'Blood Cancer Care',
        slug: 'blood-cancer-care'
    },
    {
        id: 5,
        name: "India's Heart Health",
        slug: 'indias-heart-health'
    },
    {
        id: 6,
        name: 'Cardiac Care',
        slug: 'cardiac-care'
    },
    {
        id: 7,
        name: 'Redefining Fertility',
        slug: 'redefining-fertility'
    }
]

const Topics = () => {
    return (
        <section className="py-6 md:py-8 px-4 md:px-8 lg:px-10 max-w-5xl mx-auto">
            {/* Heading */}
            <h2 
                className="text-3xl md:text-4xl font-black text-[#363030] text-center mb-6 md:mb-8 uppercase tracking-wide"
                style={{ fontFamily: "var(--font-poppins)" }}
            >
                Topics
            </h2>

            {/* Topics Grid */}
            <div className="flex flex-wrap justify-center gap-3 md:gap-8">
                {topicsData.map((topic) => (
                    <Link
                        key={topic.id}
                        href={`/topics/${topic.slug}`}
                        className="w-[calc(50%-6px)] sm:w-auto sm:min-w-40 md:min-w-[180px] px-5 py-3 md:px-6 md:py-3.5 bg-[#E8EDEF] text-[#363030] text-sm md:text-base font-semibold text-center rounded-lg hover:bg-[#D8E0E3] transition-colors"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        {topic.name}
                    </Link>
                ))}
            </div>
        </section>
    )
}

export default Topics