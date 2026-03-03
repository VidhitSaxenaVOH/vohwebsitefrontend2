"use client";

interface SafeDateProps {
  dateString: string;
  withTime?: boolean; // kept for backwards compat, no longer used
}

export default function SafeDate({ dateString }: SafeDateProps) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));

  let display: string;

  if (diffMins < 60) {
    display = diffMins <= 1 ? "1 min ago" : `${diffMins} mins ago`;
  } else if (diffHrs < 24) {
    display = diffHrs === 1 ? "1 hr ago" : `${diffHrs} hrs ago`;
  } else {
    display = date.toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  return <time dateTime={dateString} suppressHydrationWarning>{display}</time>;
}
