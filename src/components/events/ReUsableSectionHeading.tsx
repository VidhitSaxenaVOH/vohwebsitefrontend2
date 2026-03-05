import Link from "next/link";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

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
    <div className="flex items-center justify-between mb-5 mt-6">
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-7 bg-[#00A7B5] rounded-full" />
        <h2 className="text-xl md:text-2xl font-bold text-[#363030] tracking-tight">
          {displayName}
        </h2>
      </div>
      {arrow && (
        <Link
          href={href}
          aria-label={`View all ${displayName}`}
          className="flex items-center gap-1 text-sm text-[#00A7B5] font-medium hover:underline"
        >
          View All <ArrowForwardIosIcon sx={{ fontSize: 14 }} />
        </Link>
      )}
    </div>
  );
}
