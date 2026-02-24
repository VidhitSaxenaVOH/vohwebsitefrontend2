"use client";

interface SafeDateProps {
  dateString: string;
  withTime?: boolean; // kept for backwards compat, no longer used
}

export default function SafeDate({ dateString }: SafeDateProps) {
  const now = new Date();
  const date = new Date(dateString);

  const diffMs = now.getTime() - date.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);

  let display: string;

  if (diffHours < 24) {
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHoursRounded = Math.floor(diffHours);

    if (diffMinutes < 1) {
      display = "Just now";
    } else if (diffMinutes < 60) {
      display = `${diffMinutes} minute${diffMinutes > 1 ? "s" : ""} ago`;
    } else {
      display = `${diffHoursRounded} hour${diffHoursRounded > 1 ? "s" : ""} ago`;
    }
  } else {
    display = date.toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  return <time dateTime={dateString} suppressHydrationWarning>{display}</time>;
}
