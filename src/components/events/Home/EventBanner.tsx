import Image from 'next/image';
import Link from 'next/link';
import { enCodeEventLink, formatDate } from '@/lib/events/utils';

export default function EventBanner({ event }: any) {
  if (!event) return null;
  const date = formatDate(event?.startDate, true);
  const eventUrl = enCodeEventLink(event?.eventName, event?.eventId);

  return (
    <Link href={eventUrl} className="block relative md:h-screen w-full aspect-video rounded-xl overflow-hidden mb-8 group shadow-md" style={{ fontFamily: "var(--font-poppins)" }}>
      <Image
        src={event?.eventBannerImage}
        fill
        alt={event?.eventName || 'Featured Event'}
        className="object-fit"
        priority
        sizes="100vw"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/30 to-transparent" />

      {/* Featured badge */}
      <span className="absolute top-4 left-4 px-3 py-1 bg-[#00A7B5] text-white text-[10px] md:text-xs font-bold rounded-full shadow">
        FEATURED
      </span>

      {/* Content at bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
        <p className="text-white/90 text-[10px] md:text-sm font-semibold mb-1">{date}</p>
        <h2 className="text-white text-md md:text-2xl lg:text-3xl font-bold leading-snug line-clamp-2">
          {event?.eventName}
        </h2>
        <span className="inline-block mt-3 text-[10px] md:text-sm font-semibold text-white border border-white/60 px-2 py-0.5 md:px-4 md:py-1.5 rounded-full group-hover:bg-white group-hover:text-[#00A7B5] transition-colors">
          View Details →
        </span>
      </div>
    </Link>
  );
}
