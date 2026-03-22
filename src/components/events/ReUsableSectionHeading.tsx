// import Link from "next/link";
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

// const DISPLAY_NAMES: Record<string, string> = {
//   "FlagShip Event": "Conferences & Summits",
//   "Public Health Awareness": "Health Awareness",
// };

// export default function ReUsableSectionHeading({
//   name,
//   href,
//   arrow,
// }: {
//   name: string;
//   href: string;
//   arrow?: boolean;
// }) {
//   const displayName = DISPLAY_NAMES[name] ?? name;

//   return (
//     <div className="flex items-center justify-between mb-5 mt-6 md:px-4">
//       <div className="flex items-center gap-3">
//         <div className="w-1.5 h-7 bg-[#00A7B5] rounded-full" />
//         <h2 className="text-xl md:text-2xl font-bold text-[#363030] tracking-tight">
//           {displayName}
//         </h2>
//       </div>
//       {arrow && (
//         <Link
//           href={href}
//           aria-label={`View all ${displayName}`}
//           className="flex items-center gap-1 text-sm text-[#00A7B5] font-medium hover:underline"
//         >
//           View All <ArrowForwardIosIcon sx={{ fontSize: 14 }} />
//         </Link>
//       )}
//     </div>
//   );
// }

import Link from "next/link";

const DISPLAY_NAMES: Record<string, string> = {
  "FlagShip Event": "Conferences & Summits",
  "Public Health Awareness": "Health Awareness",
};

export default function ReUsableSectionHeading({
  name,
  href,
  arrow,
}: {
  name: string;
  href: string;
  arrow?: boolean;
}) {
  const displayName = DISPLAY_NAMES[name] ?? name;

  return (
    <div className="flex items-center justify-between w-full px-4 sm:px-0 md:px-0 lg:px-0 py-4 md:py-6" style={{ fontFamily: "var(--font-poppins)" }}>
      {/* LEFT SIDE */}
      <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
        {/* Vertical Line */}
        <div className="w-1 h-8 sm:h-10 md:h-8 lg:h-[42px] xl:h-[42px] bg-[#00A7B5] rounded-full shrink-0" />

        {/* Title */}
        <h2
          className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-wide text-[#5D5D5D] whitespace-nowrap"
          style={{ fontFamily: "var(--font-poppins)" }}
        >
          {displayName}
        </h2>

        {/* Horizontal Line */}
        <div className="block flex-1 h-0.5 bg-[#00A7B5] mx-4" />
      </div>

      {/* RIGHT SIDE LINK */}
      {arrow && (
        <Link
          href={href}
          aria-label={`View all ${displayName}`}
          className="flex items-center gap-1 sm:gap-2 md:gap-3 cursor-pointer shrink-0 hover:scale-105 transition-transform duration-300"
        >
          <span
            className="text-sm sm:text-sm md:text-base lg:text-[14px] xl:text-[16px] font-semibold tracking-tight text-[#5D5D5D] whitespace-nowrap"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            View All
          </span>
          <span className="text-[#00A7B5] text-lg sm:text-xl md:text-2xl font-semibold">
            →
          </span>
        </Link>
      )}
    </div>
  );
}
