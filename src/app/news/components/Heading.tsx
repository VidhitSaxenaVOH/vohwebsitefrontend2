import React from "react";
import Link from "next/link";

const Heading = ({
  title = "LATEST NEWS",
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between w-full px-6 sm:px-10 md:px-16 lg:px-24 py-2" style={{ fontFamily: "var(--font-poppins)" }}>

      {/* LEFT SIDE */}
      <div className="flex items-center gap-3 w-full md:w-auto">
        
        {/* Vertical Line */}
        <div className="w-1 h-10 sm:h-[50px] md:h-[60px] lg:h-[68px] bg-[#2FA2D1] rounded-full"></div>

        {/* Title with Outline Effect */}
        <h2 className="text-[28px] sm:text-[36px] md:text-[44px] lg:text-[56px] font-extrabold tracking-wide text-white whitespace-nowrap"
            style={{
              WebkitTextStroke: '1px #5D5D5D',
            }}>
          {title}
        </h2>

        {/* Horizontal Line extending to the right */}
        <div className="block md:block w-[28vw] lg:w-[52vw] xl:w-[58vw] h-1 bg-[#2FA2D1]"></div>
      </div>
 
    </div>
  );
};

export default Heading;