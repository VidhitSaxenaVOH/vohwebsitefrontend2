// import React from 'react'
// import Link from 'next/link'
// import Image from 'next/image'

// interface PartnershipOpportunitiesProps {
//     badge?: string
//     title?: string
//     highlightText?: string
//     subtitle?: string
//     description?: string
//     primaryButtonText?: string
//     primaryButtonUrl?: string
//     secondaryButtonText?: string
//     secondaryButtonUrl?: string
//     partnershipImage?: string
//     leftRingImage?: string
//     rightRingImage?: string
//     backgroundColor?: string
// }

// const PartnershipOpportunities: React.FC<PartnershipOpportunitiesProps> = ({
//     badge = 'WELCOME',
//     title = 'Partner with us',
//     highlightText = 'for greater visibility',
//     subtitle = '& impact in healthcare',
//     description = 'Join leading healthcare organizations and thought leaders in shaping the future of healthcare through strategic partnerships.',
//     primaryButtonText = 'Contact Us',
//     primaryButtonUrl = '/contact',
//     secondaryButtonText = 'More Info',
//     secondaryButtonUrl = '/partnerships',
//     partnershipImage = '/partnership-handshake.jpg',
//     leftRingImage = '/ring-left.png',
//     rightRingImage = '/ring-right.png',
//     backgroundColor = 'bg-gradient-to-br from-[#E8F4F5] via-[#F0F8F9] to-[#E8F4F5]'
// }) => {
//     return (
//         <section className={`relative py-8 md:py-10 ${backgroundColor} overflow-hidden`}>
//             {/* Top Title */}
//             <div className="text-center mb-8">
//                 <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
//                     PARTNERSHIP OPPORTUNITIES
//                 </h2>
//             </div>

//             {/* Left Ring Decoration */}
//             <div className="absolute left-0 -top-24 w-32 md:w-48 lg:w-64 h-32 md:h-48 lg:h-64 -translate-x-[90px] opacity-90">
//                 <Image
//                     src={leftRingImage}
//                     alt="Decorative ring"
//                     fill
//                     className="object-contain"
//                 />
//             </div>

//             {/* Right Ring Decoration */}
//             <div className="absolute right-0 bottom-1/4 w-32 md:w-48 lg:w-64 h-32 md:h-48 lg:h-64 translate-x-1/3 opacity-90">
//                 <Image
//                     src={rightRingImage}
//                     alt="Decorative ring"
//                     fill
//                     className="object-contain"
//                 />
//             </div>

//             {/* Content Container */}
//             <div className="container mx-auto px-4 relative z-10">
//                 <div className="max-w-5xl mx-auto ">
//                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-26 items-center">
//                         {/* Left Column - Text Content */}
//                         <div>
//                             {/* Badge */}
//                             <div className="inline-block mb-4">
//                                 <span className="px-4 py-1.5 bg-linear-to-r from-[#048DEF] to-[#02BD9A] text-white text-xs font-bold rounded-full uppercase">
//                                     {badge}
//                                 </span>
//                             </div>

//                             <div className='flex flex-col space-y-4'>
//                                 {/* Title */}
//                                 <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2">
//                                     {title}
//                                 </h3>
//                                 <h4
//                                     className="text-3xl md:text-5xl font-bold mb-2 py-2 
//     bg-linear-to-r from-[#048DEF] to-[#02BD9A] 
//     bg-clip-text text-transparent"
//                                 >
//                                     {highlightText}
//                                 </h4>

//                                 <h5 className="text-2xl md:text-[42px] font-bold text-gray-900 mb-6">
//                                     {subtitle}
//                                 </h5>
//                             </div>

//                             {/* Description */}
//                             <p className="text-lg text-gray-700 mb-4 leading-relaxed max-w-2xl mx-auto">
//                                 {description}
//                             </p>

//                             {/* Buttons */}
//                             <div className="flex flex-wrap gap-4">
//                                 <Link
//                                     href={primaryButtonUrl}
//                                     className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
//                                 >
//                                     {primaryButtonText}
//                                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                                     </svg>
//                                 </Link>
//                                 <Link
//                                     href={secondaryButtonUrl}
//                                     className="inline-flex items-center px-8 py-2 bg-white hover:bg-gray-50 text-gray-900 font-semibold rounded-full border-2 border-gray-900 transition-all duration-300 shadow-md hover:shadow-lg"
//                                 >
//                                     {secondaryButtonText}
//                                 </Link>
//                             </div>
//                         </div>

//                         {/* Right Column - Image */}
//                         <div className="relative">
//                             <div className="relative w-[85%] aspect-4/3">
//                                 <Image
//                                     src={partnershipImage}
//                                     alt="Partnership"
//                                     fill
//                                     className="object-cover"
//                                 />
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default PartnershipOpportunities


'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface PartnershipOpportunitiesProps {
    badge?: string
    title?: string
    highlightText?: string
    subtitle?: string
    description?: string
    primaryButtonText?: string
    primaryButtonUrl?: string
    secondaryButtonText?: string
    secondaryButtonUrl?: string
    partnershipImage?: string
    leftRingImage?: string
    rightRingImage?: string
    backgroundColor?: string
}

const PartnershipOpportunities: React.FC<PartnershipOpportunitiesProps> = ({
    badge = 'WELCOME',
    title = 'Partner with us',
    highlightText = 'for greater visibility',
    subtitle = '& impact in healthcare',
    description = 'Join leading healthcare organizations and thought leaders in shaping the future of healthcare through strategic partnerships.',
    primaryButtonText = 'Contact us',
    primaryButtonUrl = '/contact-us',
    secondaryButtonText = 'More Info',
    secondaryButtonUrl = '/partnerships',
    partnershipImage = '/partnership-handshake.jpg',
    leftRingImage = '/ring-left.png',
    rightRingImage = '/ring-right.png',
    backgroundColor = 'bg-gradient-to-br from-[#E8F4F5] via-[#F0F8F9] to-[#E8F4F5]'
}) => {
    return (
        <section className={`relative py-6 md:py-8 lg:py-10 ${backgroundColor} overflow-hidden`}>

            {/* Mobile & Tablet Layout */}
            <div className="lg:hidden">
                {/* Top Title */}
                <div className="text-center mb-4 md:mb-6 px-4">
                    <h2 className="text-xl sm:text-xl md:text-2xl font-bold text-gray-900 tracking-wide" style={{ fontFamily: "var(--font-poppins)" }}>
                        PARTNERSHIP OPPORTUNITIES
                    </h2>
                </div>

                {/* Image - Centered */}
                <div className="flex justify-center mb-6 md:mb-6 px-4">
                    <div className="relative w-[70%] sm:w-[60%] md:w-[50%] aspect-4/3">
                        <Image
                            src={partnershipImage}
                            alt="Partnership"
                            fill
                            className="object-cover rounded-lg"
                        />
                    </div>
                </div>

                {/* Content */}
                <div className="px-4 sm:px-6 md:px-8" style={{ fontFamily: "var(--font-ibm)" }}>
                    {/* Badge */}
                    {/* <div className="mb-3 md:mb-4 flex justify-center">
                        <span className="px-4 py-1.5 bg-linear-to-r from-[#048DEF] to-[#02BD9A] text-white text-xs font-bold rounded-full uppercase inline-block">
                            {badge}
                        </span>
                    </div> */}

                    {/* Titles */}
                    <div className="mb-2 md:mb-4 px-4 sm:px-0">
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                            {title}
                        </h3>
                        <h4 className="text-3xl sm:text-3xl md:text-4xl font-bold bg-linear-to-r from-[#048DEF] to-[#02BD9A] bg-clip-text text-transparent leading-tight">
                            {highlightText}
                        </h4>
                        <h5 className="text-2xl sm:text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                            {subtitle}
                        </h5>
                    </div>

                    {/* Description */}
                    <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-4 md:mb-6 leading-relaxed px-4 sm:px-0">
                        {description}
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-3 justify-center">
                        <Link
                            href={primaryButtonUrl}
                            className="inline-flex items-center gap-2 px-3 sm:px-6 py-1.5 sm:py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-sm sm:text-base font-semibold rounded-full transition-all duration-300 shadow-md"
                        >
                            {primaryButtonText}
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                        <Link
                            href={secondaryButtonUrl}
                            className="inline-flex items-center px-3 sm:px-8 py-1.5 sm:py-2.5 bg-white hover:bg-gray-50 text-gray-900 text-sm sm:text-base font-semibold rounded-full border-2 border-gray-900 transition-all duration-300 shadow-md"
                        >
                            {secondaryButtonText}
                        </Link>
                    </div>
                </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden lg:block">
                {/* Top Title */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                        PARTNERSHIP OPPORTUNITIES
                    </h2>
                </div>

                {/* Left Ring Decoration */}
                <div className="absolute left-0 -top-24 w-64 h-64 -translate-x-[90px] opacity-90">
                    <Image
                        src={leftRingImage}
                        alt="Decorative ring"
                        fill
                        className="object-contain"
                    />
                </div>

                {/* Right Ring Decoration */}
                <div className="absolute right-0 bottom-1/4 w-64 h-64 translate-x-1/3 opacity-90">
                    <Image
                        src={rightRingImage}
                        alt="Decorative ring"
                        fill
                        className="object-contain"
                    />
                </div>

                {/* Content Container */}
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-5xl mx-auto">
                        <div className="grid grid-cols-2 gap-12 items-center">
                            {/* Left Column - Text Content */}
                            <div>
                                {/* Badge */}
                                {/* <div className="inline-block mb-4">
                                    <span className="px-4 py-1.5 bg-linear-to-r from-[#048DEF] to-[#02BD9A] text-white text-xs font-bold rounded-full uppercase">
                                        {badge}
                                    </span>
                                </div> */}

                                <div className="flex flex-col space-y-2">
                                    {/* Title */}
                                    <h3 className="text-4xl xl:text-5xl font-bold text-gray-900">
                                        {title}
                                    </h3>
                                    <h4 className="text-4xl xl:text-5xl font-bold bg-linear-to-r from-[#048DEF] to-[#02BD9A] bg-clip-text text-transparent py-2">
                                        {highlightText}
                                    </h4>
                                    <h5 className="text-3xl xl:text-[42px] font-bold text-gray-900 mb-4">
                                        {subtitle}
                                    </h5>
                                </div>

                                {/* Description */}
                                <p className="text-lg text-gray-700 mb-6 leading-relaxed max-w-xl">
                                    {description}
                                </p>

                                {/* Buttons */}
                                <div className="flex flex-wrap gap-4">
                                    <Link
                                        href={primaryButtonUrl}
                                        className="inline-flex items-center gap-2 px-4 py-1.5 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                                    >
                                        {primaryButtonText}
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </Link>
                                    <Link
                                        href={secondaryButtonUrl}
                                        className="inline-flex items-center px-4 py-1.5 bg-white hover:bg-gray-50 text-gray-900 font-semibold rounded-full border-2 border-gray-900 transition-all duration-300 shadow-md hover:shadow-lg"
                                    >
                                        {secondaryButtonText}
                                    </Link>
                                </div>
                            </div>

                            {/* Right Column - Image */}
                            <div className="relative flex justify-end">
                                <div className="relative w-[85%] aspect-4/3">
                                    <Image
                                        src={partnershipImage}
                                        alt="Partnership"
                                        fill
                                        className="object-cover rounded-lg"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PartnershipOpportunities