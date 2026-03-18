
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface SubmitStoryProps {
  badge?: string
  title?: string
  highlightText?: string
  description?: string
  buttonText?: string
  buttonUrl?: string
  leftRingImage?: string
  rightRingImage?: string
  topEclipse?: string
  bottomEclipse?: string
  backgroundColor?: string
}

const SubmitStory: React.FC<SubmitStoryProps> = ({
  badge = 'YOUR VOICE MATTERS',
  title = 'Submit Your',
  highlightText = 'Healthcare Story',
  description = 'Inspire, educate, and lead by sharing your experience in healthcare. Let your journey empower others.',
  buttonText = 'Submit My Story',
  buttonUrl = '/submit-your-story',
  leftRingImage = '/ring-left.png',
  rightRingImage = '/ring-right.png',
  topEclipse = '/Ellipse 34.png',      // Add your uploaded image path
  bottomEclipse = '/Ellipse 34.png',   // Same image used twice
  // backgroundColor = '#EBF2F3'
}) => {
  return (
    <section className={`relative py-22 md:py-10 bg-[#EBF2F3] overflow-hidden`}>
      
      {/* 🔷 TOP ECLIPSE */}
      <div className="absolute top-[-450px] left-1/2 -translate-x-1/2 w-[650px] h-[650px] opacity-70 blur-lg z-0 pointer-events-none">
        <Image src={topEclipse} alt="Eclipse Top" fill className="object-contain" />
      </div>

      {/* 🔷 BOTTOM ECLIPSE */}
      <div className="absolute bottom-[-450px] left-1/2 -translate-x-1/2 w-[650px] h-[650px] opacity-70 blur-lg z-0 pointer-events-none">
        <Image src={bottomEclipse} alt="Eclipse Bottom" fill className="object-contain" />
      </div>

      {/* Left Ring */}
      <div className="absolute left-0 bottom-0 w-64 md:w-80 lg:w-72 h-56 md:h-72 lg:h-64 -translate-x-20 translate-y-[100px] opacity-90 z-0">
        <Image src={leftRingImage} alt="Decorative ring" fill className="object-contain" />
      </div>

      {/* Right Ring */}
      <div className="absolute right-0 top-0 w-64 md:w-80 lg:w-72 h-56 md:h-72 lg:h-64 translate-x-20 -translate-y-[100px] opacity-90 z-0">
        <Image src={rightRingImage} alt="Decorative ring" fill className="object-contain" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10" style={{ fontFamily: "var(--font-ibm)" }}>
        <div className="max-w-4xl mx-auto text-center">

          {/* Badge */}
          <span className="px-6 py-2 bg-linear-to-r from-[#048DEF] to-[#02BD9A] text-white text-sm font-bold rounded-full shadow-md inline-block mb-6">
            {badge}
          </span>

          {/* Titles */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            {title}
          </h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#5BC4D6] mb-6">
            {highlightText}
          </h3>

          {/* Description */}
          <p className="text-base md:text-lg text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>

          {/* CTA Button */}
          <Link
            href={buttonUrl}
            className="inline-block px-8 py-3 bg-gray-800 hover:bg-[#00A7B5] transition-colors text-white font-semibold rounded-full shadow-lg "
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  )
}

export default SubmitStory
