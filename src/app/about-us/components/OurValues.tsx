'use client';

import React from 'react';
import { CheckCircle, Shield, Users, Eye, TrendingUp } from 'lucide-react';

const values = [
    {
        icon: CheckCircle,
        title: 'Accuracy',
        description: 'Evidence-aligned, fact-checked information.',
        accent: '#1CB3C2',
    },
    {
        icon: Shield,
        title: 'Independence',
        description: 'Editorial decisions free from external influence.',
        accent: '#1D9AEC',
    },
    {
        icon: Users,
        title: 'Inclusivity',
        description: 'Representing diverse voices across healthcare.',
        accent: '#7B3FAE',
    },
    {
        icon: Eye,
        title: 'Transparency',
        description: 'Clear distinction between editorial and partner content.',
        accent: '#E67E22',
    },
    {
        icon: TrendingUp,
        title: 'Impact',
        description: 'Meaningful storytelling that drives progress.',
        accent: '#27AE60',
    },
];

const OurValues: React.FC = () => {
    return (
        <>
            {/* Our Values */}
            <section
                className="w-full py-10 sm:py-14 md:py-16 px-4 sm:px-6 lg:px-8 bg-[#EAF2F3]"
                style={{ fontFamily: 'var(--font-poppins)' }}
            >
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-center text-[#1CB3C2] mb-10 sm:mb-12">
                        Our Values
                    </h2>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
                        {values.map(({ icon: Icon, title, description, accent }) => (
                            <div
                                key={title}
                                className="bg-white rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow duration-300"
                            >
                                <div
                                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mb-3 sm:mb-4 shrink-0"
                                    style={{ backgroundColor: `${accent}18` }}
                                >
                                    <Icon
                                        className="w-6 h-6 sm:w-7 sm:h-7"
                                        style={{ color: accent }}
                                        strokeWidth={1.8}
                                    />
                                </div>
                                <h3
                                    className="text-sm sm:text-base font-bold mb-1.5"
                                    style={{ color: accent }}
                                >
                                    {title}
                                </h3>
                                <p className="text-xs sm:text-sm text-[#5C5C5C] leading-relaxed">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Connect With Us */}
            <section
                className="w-full py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white"
                style={{ fontFamily: 'var(--font-poppins)' }}
            >
                <div className="max-w-2xl mx-auto text-center">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1CB3C2] mb-3 sm:mb-4">
                        Connect With Us
                    </h2>
                    <p className="text-sm sm:text-base text-[#5C5C5C] font-medium mb-5 sm:mb-6">
                        For collaborations, partnerships, or editorial enquiries, reach us at:
                    </p>
                    <a
                        href="mailto:contact@vohnetwork.com"
                        className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-white font-semibold text-sm sm:text-base transition-opacity hover:opacity-90"
                        style={{ background: 'linear-gradient(to right, #1D9AEC, #1CB3C2)' }}
                    >
                        <span>📩</span>
                        contact@vohnetwork.com
                    </a>
                </div>
            </section>
        </>
    );
};

export default OurValues;
