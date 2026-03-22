'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface Feature {
    id: number
    icon: React.ReactNode
    title: string
    description: string
}

interface WhyChooseUsProps {
    title?: string
    highlightText?: string
    buttonText?: string
    buttonUrl?: string
    features?: Feature[]
    backgroundColor?: string
    decorativeImageUrl?: string
}

const WhyChooseUs: React.FC<WhyChooseUsProps> = ({
    title = 'Why should',
    highlightText = 'You Choose Us',
    buttonText = 'Get In Touch',
    buttonUrl = '/contact-us',
    features,
    backgroundColor = 'bg-[#EBF2F3]',
    decorativeImageUrl = '/ChooseUsArrow2.png'
}) => {
    // Default features data
    const defaultFeatures: Feature[] = [
        {
            id: 1,
            icon: (
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z" />
                    <path d="M7 12h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z" />
                </svg>
            ),
            title: 'Events & Summits',
            description: 'Host or sponsor events that place your brand at the forefront of healthcare impact.'
        },
        {
            id: 2,
            icon: (
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 6v2m0 8v2m6-6h-2m-8 0H6" />
                </svg>
            ),
            title: 'Podcast Features',
            description: 'Engage a wider audience with thought leadership shared across VOH\'s podcast channels.'
        },
        {
            id: 3,
            icon: (
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    <path d="M15.5 9.5L17 11l-1.5 1.5L17 14l-1.5-1.5L14 14l1.5-1.5L14 11z" />
                </svg>
            ),
            title: 'Brand Solutions',
            description: 'Take center stage at healthcare forums to spark conversations and share bold perspectives.'
        }
    ]

    const featuresData = features || defaultFeatures

    return (
        <section className={`py-6 md:py-8 ${backgroundColor} relative overflow-hidden`}>
            <div className="container mx-auto px-4 max-w-6xl" style={{ fontFamily: "var(--font-ibm)" }}>

                {/* Mobile Layout */}
                <div className="lg:hidden">
                    {/* Title Section */}
                    <div className="relative mb-6 flex flex-col items-center">
                        {/* Paper Plane — positioned to the upper-right of the text */}
                        <div className="absolute top-6 left-[65%]">
                            <Image
                                src={decorativeImageUrl}
                                alt="Decorative element"
                                width={120}
                                height={90}
                                className="w-20 sm:w-24 md:w-28 h-auto object-contain"
                                priority
                            />
                        </div>

                        {/* Text content — left aligned */}
                        <div className="pt-10 sm:pt-12 text-left">
                            <h2 className="text-2xl font-bold text-gray-800 mb-1">
                                {title}
                            </h2>
                            <h3 className="text-3xl font-bold bg-linear-to-r from-[#048DEF] to-[#02BD9A] bg-clip-text text-transparent mb-5">
                                {highlightText}
                            </h3>

                            <Link
                                href={buttonUrl}
                                className="inline-block px-6 py-1.5 bg-gray-800 hover:bg-[#00A7B5] transition-colors text-white font-semibold rounded-full duration-300 shadow-lg text-sm"
                            >
                                {buttonText}
                            </Link>
                        </div>
                    </div>

                    {/* Feature Cards - Horizontal Row */}
                    <div className="grid grid-cols-3 gap-3 mt-2">
                        {featuresData.map((feature) => (
                            <div
                                key={`mobile-${feature.id}`}
                                className="bg-white rounded-2xl shadow-md p-4 flex flex-col items-center text-center"
                            >
                                {/* Icon */}
                                <div className="w-12 h-12 shrink-0 bg-linear-to-b from-[#048DEF]/60 to-[#02BD9A]/60 rounded-full flex items-center justify-center text-white mb-3">
                                    {feature.icon}
                                </div>

                                {/* Title */}
                                <h4 className="text-sm font-bold text-gray-900 mb-2 leading-tight">
                                    {feature.title}
                                </h4>

                                {/* Description */}
                                <p className="text-xs text-gray-600 leading-normal">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Desktop Layout */}
                <div className="hidden lg:block">
                    <div className="flex flex-row items-center justify-between gap-20">
                        {/* Left Side - Title and Button */}
                        <div className="w-1/3 text-left relative">
                            {/* Decorative Image */}
                            <div className="absolute -top-8 right-0">
                                <Image
                                    src={decorativeImageUrl}
                                    alt="Decorative element"
                                    width={180}
                                    height={120}
                                    className="w-36 h-auto object-contain"
                                    priority
                                />
                            </div>

                            <h2 className="text-[32px] font-bold text-gray-800 mb-2">
                                {title}
                            </h2>
                            <h3 className="text-[44px] font-bold bg-linear-to-r from-[#048DEF]/60 to-[#02BD9A]/60 bg-clip-text text-transparent mb-6">
                                {highlightText}
                            </h3>
                            <Link
                                href={buttonUrl}
                                className="inline-block px-6 py-1.5 bg-gray-800 hover:bg-[#00A7B5] transition-colors text-white font-semibold rounded-full duration-300 shadow-lg hover:shadow-xl text-lg"
                            >
                                {buttonText}
                            </Link>
                        </div>

                        {/* Right Side - Feature Cards */}
                        <div className="w-2/3">
                            <div className="grid grid-cols-3 gap-12">
                                {featuresData.map((feature, index) => (
                                    <div
                                        key={`desktop-${feature.id}`}
                                        className="bg-white rounded-2xl shadow-lg p-6 px-2 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group"
                                        style={{
                                            animationDelay: `${index * 100}ms`
                                        }}
                                    >
                                        {/* Icon */}
                                        <div className="w-16 h-16 bg-linear-to-b from-[#048DEF]/60 to-[#02BD9A]/60 rounded-full flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300 mx-auto">
                                            {feature.icon}
                                        </div>

                                        {/* Title */}
                                        <h4 className="text-lg font-bold text-gray-900 mb-3 text-center">
                                            {feature.title}
                                        </h4>

                                        {/* Description */}
                                        <p className="text-sm text-gray-600 text-center leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default WhyChooseUs