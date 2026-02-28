'use client';

import React from 'react';
import { Mic2, Lightbulb, BookOpen, Newspaper } from 'lucide-react';

interface ServiceItem {
    id: string;
    title: string;
    description: string;
    number: string;
    icon: React.ElementType;
    accent: string;
    layout: 'left' | 'right';
}

const defaultServices: ServiceItem[] = [
    {
        id: '1',
        title: 'Media & PR',
        description:
            'Our media arm amplifies healthcare through expert interviews, live broadcasts, podcasts, and more—delivering credible, impactful digital content that informs and engages.',
        number: '01',
        icon: Mic2,
        accent: '#1D9AEC',
        layout: 'right',
    },
    {
        id: '2',
        title: 'Thought Leadership',
        description:
            'Through workshops, and panel discussions, VOH fosters knowledge exchange, policy thinking, and digital transformation to strengthen India\'s healthcare ecosystem.',
        number: '02',
        icon: Lightbulb,
        accent: '#7B3FAE',
        layout: 'left',
    },
    {
        id: '3',
        title: 'VOH Content',
        description:
            'VOH Exclusives showcase our in-house editorial and multimedia work designed to simplify complex healthcare developments and highlight meaningful sector narratives. This includes expert-led insights, editorials, listicles, infographics, healthcare-organisation features and VOH Exclusive videos created by our editorial team and in-house medical writers. All VOH Exclusive content follows VOH\'s editorial standards of accuracy, independence, and transparency.',
        number: '03',
        icon: BookOpen,
        accent: '#1CB3C2',
        layout: 'right',
    },
    {
        id: '4',
        title: 'News & Newsletter',
        description:
            'VOH Network operates a dedicated healthcare news handle that delivers timely sector updates, announcements, and high-impact industry developments. Our weekly newsletter extends this mission by sharing curated stories, expert viewpoints, VOH Exclusives, and key healthcare insights directly with our community.',
        number: '04',
        icon: Newspaper,
        accent: '#E67E22',
        layout: 'left',
    },
];

const ServiceVisual: React.FC<{ service: ServiceItem }> = ({ service }) => {
    const Icon = service.icon;
    return (
        <div className="flex-1 flex items-center justify-center py-4">
            <div className="relative w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] md:w-[300px] md:h-[300px]">
                {/* Outermost dashed ring */}
                <div
                    className="absolute inset-0 rounded-full border-2 border-dashed opacity-25"
                    style={{ borderColor: service.accent }}
                />
                {/* Filled circle background */}
                <div
                    className="absolute inset-6 rounded-full opacity-10"
                    style={{ backgroundColor: service.accent }}
                />
                {/* Inner ring */}
                <div
                    className="absolute inset-10 rounded-full border-2 opacity-20"
                    style={{ borderColor: service.accent }}
                />

                {/* Icon centered */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div
                        className="w-18 h-18 sm:w-22 sm:h-22 w-[72px] h-[72px] sm:w-[88px] sm:h-[88px] rounded-full flex items-center justify-center shadow-lg"
                        style={{ backgroundColor: service.accent }}
                    >
                        <Icon className="w-9 h-9 sm:w-11 sm:h-11 text-white" strokeWidth={1.5} />
                    </div>
                </div>

                {/* Decorative dots */}
                <div className="absolute top-3 right-10 w-3 h-3 rounded-full" style={{ backgroundColor: service.accent }} />
                <div className="absolute top-12 right-1 w-2 h-2 rounded-full opacity-50" style={{ backgroundColor: service.accent }} />
                <div className="absolute bottom-6 right-8 w-2.5 h-2.5 rounded-full opacity-70" style={{ backgroundColor: service.accent }} />
                <div className="absolute bottom-14 left-3 w-2 h-2 rounded-full opacity-40" style={{ backgroundColor: service.accent }} />
                <div className="absolute top-6 left-8 w-1.5 h-1.5 rounded-full opacity-60" style={{ backgroundColor: service.accent }} />
                <div className="absolute top-1/2 -translate-y-1/2 left-1 w-2 h-2 rounded-full opacity-30" style={{ backgroundColor: service.accent }} />
            </div>
        </div>
    );
};

const ServiceSection: React.FC<{ service: ServiceItem }> = ({ service }) => {
    const isVisualRight = service.layout === 'right';
    return (
        <div
            className={`flex flex-col ${
                isVisualRight ? 'lg:flex-row' : 'lg:flex-row-reverse'
            } items-center gap-6 sm:gap-8 lg:gap-16 py-8 sm:py-10 md:py-12`}
        >
            {/* Text Content */}
            <div className={`flex-1 text-center ${isVisualRight ? 'lg:text-left' : 'lg:text-right'}`}>
                <p
                    className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase mb-2 sm:mb-3"
                    style={{ color: service.accent }}
                >
                    {service.number}
                </p>
                <h3 className="text-2xl sm:text-3xl md:text-[32px] font-bold text-[#1a1a1a] mb-4 sm:mb-5 leading-tight">
                    {service.title}
                </h3>
                <p className="text-sm sm:text-base text-[#5C5C5C] leading-relaxed font-medium max-w-md mx-auto lg:mx-0">
                    {service.description}
                </p>
            </div>

            {/* Visual */}
            <ServiceVisual service={service} />
        </div>
    );
};

const WhatWeDo: React.FC<{ title?: string }> = ({ title = 'What We Do' }) => {
    return (
        <section
            className="w-full py-8 sm:py-10 md:py-14 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden"
            style={{ fontFamily: 'var(--font-poppins)' }}
        >
            <div className="max-w-5xl mx-auto">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-center text-[#1CB3C2] mb-10 sm:mb-12 md:mb-16">
                    {title}
                </h2>
                <div className="divide-y divide-gray-100">
                    {defaultServices.map((service) => (
                        <ServiceSection key={service.id} service={service} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhatWeDo;
