import React from 'react'

interface PageHeaderProps {
    title: string
    subtitle?: string
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle }) => {
    return (
        <section className="bg-[#EAF2F3] py-4 md:py-5 lg:py-8">
            <div className="max-w-5xl mx-auto text-center">
                {/* Title */}
                <h1
                    className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black text-[#02AABB] uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    {title}
                </h1>

                {/* Subtitle */}
                {subtitle && (
                    <p
                        className="text-sm md:text-base text-[#5D5D5D] mt-2 md:mt-3"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        {subtitle}
                    </p>
                )}
            </div>
        </section>
    )
}

export default PageHeader