'use client';

import React from 'react';

interface AboutUsProps {
    backgroundImage?: string;
    title?: string;
    paragraphs?: string[];
}

const AboutUs: React.FC<AboutUsProps> = ({
    backgroundImage = 'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772271939508%3A0.6658187415655743.png',
    title = 'VOICE OF HEALTHCARE',
    paragraphs = [
        'The healthcare world has long needed a space where real conversations, deep insights, and powerful stories come to life. That\'s where VOH NETWORK steps in—a dynamic, multi-platform media collective spanning digital, video, audio, social, TV, film, and more. We bring together trailblazers, innovators, and industry leaders under one vibrant roof to inform, inspire, and spark meaningful conversations through impactful storytelling and co-created content.',
        'At VOH NETWORK, we celebrate excellence—highlighting the visionaries driving change, honouring remarkable achievements, and championing fresh talent shaping the future of healthcare and beyond.',
    ],
}) => {
    return (
        <section
            className="relative w-full min-h-[400px] sm:min-h-[450px] md:min-h-[500px] bg-[#EAF2F3]"
            style={{ fontFamily: 'var(--font-poppins)' }}
        >
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            >
                <div className="absolute inset-0 bg-white/20" />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full h-full flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12 py-10 sm:py-12 md:py-16">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#333333] tracking-[0.2em] sm:tracking-[0.25em] md:tracking-[0.3em] mb-6 sm:mb-8 md:mb-10">
                        {title}
                    </h2>
                    <div className="space-y-4 sm:space-y-5 md:space-y-6">
                        {paragraphs.map((paragraph, index) => (
                            <p
                                key={index}
                                className="text-xs sm:text-sm md:text-base text-[#4A4A4A] font-medium leading-relaxed"
                            >
                                {paragraph}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
