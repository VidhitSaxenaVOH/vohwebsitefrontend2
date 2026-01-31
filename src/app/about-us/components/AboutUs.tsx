'use client';

import React from 'react';

interface AboutUsProps {
    backgroundImage?: string;
    title?: string;
    paragraphs?: string[];
}

const AboutUs: React.FC<AboutUsProps> = ({
    backgroundImage = '/about-us-bg.jpg',
    title = 'VOICE OF HEALTHCARE',
    paragraphs = [
        'Voice of Healthcare, a unit of VOH Mediatech Pvt. Ltd. is a leading impact driven communication and collaboration engine in healthcare. We amplify voices, ideas, innovations, policies and breakthroughs that are shaping the future of health systems and patient care with the explicit aim of improving lives and outcomes.',
        'Through multimedia content, thought-leadership discussions, round-table meets, knowledge-driven events and cross-sector & cross border dialogues, we create spaces where clinicians, industry leaders, policymakers, innovators and people unite to build solutions.',
        'We are driven by one purpose — to transform healthcare narrative into healthcare impact by fostering exchange, partnership, awareness, and collective action that delivers measurable social and health impact.',
    ],
}) => {
    return (
        <section 
            className="relative w-full min-h-[400px] sm:min-h-[450px] md:min-h-[500px] lg:min-h-[50 0px]"
            style={{ fontFamily: "var(--font-poppins)" }}
        >
            {/* Background Image */}
            <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            >
                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-white/70 sm:bg-white/65 md:bg-white/60" />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full h-full flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12 py-10 sm:py-12 md:py-16 lg:py-10">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Title */}
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#333333] tracking-[0.2em] sm:tracking-[0.25em] md:tracking-[0.3em] mb-6 sm:mb-8 md:mb-10">
                        {title}
                    </h2>

                    {/* Paragraphs */}
                    <div className="space-y-4 sm:space-y-5 md:space-y-6">
                        {paragraphs.map((paragraph, index) => (
                            <p 
                                key={index}
                                className="text-xs sm:text-sm md:text-base text-[#4A4A4A] font-medium"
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