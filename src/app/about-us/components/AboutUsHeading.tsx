'use client';

import React from 'react';

interface AboutUsHeadingProps {
    title?: string;
    tagline?: string;
    titleColor?: string;
    taglineColor?: string;
}

const AboutUsHeading: React.FC<AboutUsHeadingProps> = ({
    title = 'ABOUT US',
    tagline = 'Voice of Healthcare- Connecting Healthcare-Creating Impact.',
    titleColor = '#1CB3C2',
    taglineColor = '#4D4D4D',
}) => {
    return (
        <section 
            className="w-full py-2 sm:py-4 md:py-6 lg:py-8 px-4 sm:px-6 lg:px-8 bg-[#EAF2F3]" 
            style={{ fontFamily: "var(--font-poppins)" }}
        >
            <div className="max-w-4xl mx-auto text-center">
                {/* Title */}
                <h1
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide mb-2 sm:mb-3"
                    style={{ color: titleColor }}
                >
                    {title}
                </h1>

                {/* Tagline */}
                <p 
                    className="text-xs sm:text-sm md:text-base font-medium"
                    style={{ color: taglineColor }}
                >
                    {tagline}
                </p>
            </div>
        </section>
    );
};

export default AboutUsHeading;