import React from 'react'

interface HeadingProps {
  title: string
}

const Heading: React.FC<HeadingProps> = ({ title }) => {
  return (
    <div className="relative flex items-center justify-center py-4 overflow-hidden" >
      {/* Background shadow text - large, light gray, solid fill */}
      <span 
        className="hidden md:block absolute text-[60px] sm:text-[100px] md:text-[90px] lg:text-[90px] font-black tracking-wider text-[#F2F4F5] uppercase select-none whitespace-nowrap"
        aria-hidden="true" style={{ fontFamily: "var(--font-poppins)" }}

      >
        {title}
      </span>
      
      {/* Main foreground text */}
      <h2 className="relative text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-black text-[#BFCACC] uppercase tracking-wide">
        {title}
      </h2>
    </div>
  )
}

export default Heading