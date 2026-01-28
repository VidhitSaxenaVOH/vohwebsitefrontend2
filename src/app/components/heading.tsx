// import React from "react";

// const Heading = ({ title = "PODCAST" }) => {
//   return (
//     <div className="flex items-center justify-between max-w-full mx-24 py-4">
      
//       {/* LEFT SIDE: Blue line + Title */}
//       <div className="flex items-center gap-3">
//         <div className="w-[7px] h-[68px] bg-[#2FA2D1] rounded-full"></div>

//         <h2 className="text-[56px] font-extrabold tracking-wide text-black">
//           {title}
//         </h2>

//         {/* Horizontal Line */}
//         <div className="hidden md:block w-[52vw] h-0.5 bg-[#2FA2D1]"></div>
//       </div>

//       {/* RIGHT SIDE: All Podcast Link */}
//       <div className="flex items-center gap-3 cursor-pointer">
//         <span className="text-black font-semibold tracking-tight text-[26px]">
//           ALL PODCAST
//         </span>
//         <span className="text-[#2FA2D1] text-2xl font-semibold">→</span>
//       </div>

//     </div>
//   );
// };

// export default Heading;


// import React from "react";
// import Link from "next/link";

// const Heading = ({
//   title = "PODCAST",
//   linkText = "ALL PODCAST",
//   linkHref = "/podcast", // default target page
//   showArrow = true,
// }) => {
//   return (
//     <div className="flex items-center justify-between max-w-full mx-24 py-4">
      
//       {/* LEFT SIDE: Line + Title */}
//       <div className="flex items-center gap-3">
//         <div className="w-[7px] h-[68px] bg-[#2FA2D1] rounded-full"></div>

//         <h2 className="text-[56px] font-extrabold tracking-wide text-black">
//           {title}
//         </h2>

//         {/* Horizontal Line */}
//         <div className="hidden md:block w-[52vw] h-0.5 bg-[#2FA2D1]"></div>
//       </div>

//       {/* RIGHT SIDE: Link */}
//       <Link href={linkHref} className="flex items-center gap-3 cursor-pointer">
//         <span className="text-black font-semibold tracking-tight text-[26px]">
//           {linkText}
//         </span>

//         {showArrow && (
//           <span className="text-[#2FA2D1] text-2xl font-semibold">→</span>
//         )}
//       </Link>

//     </div>
//   );
// };

// export default Heading;


// import React from "react";
// import Link from "next/link";

// const Heading = ({
//   title = "PODCAST",
//   linkText = "ALL PODCAST",
//   linkHref = "/podcast",
//   showArrow = true,
// }) => {
//   return (
//     <div className="flex flex-col md:flex-row md:items-center md:justify-between w-full px-6 sm:px-10 md:px-16 lg:px-24 py-6">

//       {/* LEFT SIDE */}
//       <div className="flex items-center gap-3 w-full md:w-auto">
        
//         {/* Vertical Line */}
//         <div className="w-1 h-10 sm:h-[50px] md:h-[60px] lg:h-[68px] bg-[#2FA2D1] rounded-full"></div>

//         {/* Title */}
//         <h2 className="text-[28px] sm:text-[36px] md:text-[44px] lg:text-[56px] font-extrabold tracking-wide text-[#5D5D5D] whitespace-nowrap">
//           {title}
//         </h2>

//         {/* Horizontal Line (hidden on mobile) */}
//         <div className="hidden md:block w-[28vw] lg:w-[52vw] xl:w-[52vw] h-0.5 bg-[#2FA2D1]"></div>
//       </div>

//       {/* RIGHT SIDE LINK */}
//       <Link
//         href={linkHref}
//         className="flex items-center gap-2 sm:gap-3 mt-3 md:mt-0 cursor-pointer"
//       >
//         <span className="text-[18px] sm:text-[20px] md:text-[22px] lg:text-[26px] font-semibold tracking-tight text-[#5D5D5D]">
//           {linkText}
//         </span>

//         {showArrow && (
//           <span className="text-[#2FA2D1] text-xl sm:text-2xl font-semibold">
//             →
//           </span>
//         )}
//       </Link>
//     </div>
//   );
// };

// export default Heading;



'use client'

import React from "react";
import Link from "next/link";

interface HeadingProps {
  title?: string;
  linkText?: string;
  linkHref?: string;
  showArrow?: boolean;
}

const Heading: React.FC<HeadingProps> = ({
  title = "PODCAST",
  linkText = "ALL PODCAST",
  linkHref = "/podcast",
  showArrow = true,
}) => {
  return (
    <div className="flex items-center justify-between w-full px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 py-4 md:py-6">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
        
        {/* Vertical Line */}
        <div className="w-1 h-8 sm:h-10 md:h-[50px] lg:h-[60px] xl:h-[52px] bg-[#2FA2D1] rounded-full shrink-0"></div>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[52px] font-extrabold tracking-wide text-[#5D5D5D] whitespace-nowrap" style={{ fontFamily: "var(--font-poppins)" }}>
                    {title}
        </h2>

        {/* Horizontal Line (hidden on mobile) */}
        <div className="block flex-1 h-0.5 bg-[#2FA2D1] mx-4"></div>
      </div>

      {/* RIGHT SIDE LINK */}
      <Link
        href={linkHref}
        className="flex items-center gap-1 sm:gap-2 md:gap-3 cursor-pointer shrink-0"
      >
        <span className="text-sm sm:text-base md:text-lg lg:text-lg xl:text-[26px] font-semibold tracking-tight text-[#5D5D5D] whitespace-nowrap" style={{ fontFamily: "var(--font-poppins)" }}>
          {linkText}
        </span>

        {showArrow && (
          <span className="text-[#2FA2D1] text-lg sm:text-xl md:text-2xl font-semibold">
            →
          </span>
        )}
      </Link>
    </div>
  );
};

export default Heading;