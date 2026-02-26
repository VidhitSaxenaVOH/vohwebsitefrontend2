"use client";

interface SafeDateProps {
  dateString: string;
  withTime?: boolean; // kept for backwards compat, no longer used
}

export default function SafeDate({ dateString }: SafeDateProps) {
  const date = new Date(dateString);

  const display = date.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return <time dateTime={dateString} suppressHydrationWarning>{display}</time>;
}
