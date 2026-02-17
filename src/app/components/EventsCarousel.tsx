"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Calendar, MapPin } from "lucide-react";
import { useEvents } from "@/hooks/useEvents";
import { useWindowSize } from '@/hooks/useWindowSize';

// ---------------- Type Definitions ----------------
type Pos = "C" | "L1" | "R1" | "L2" | "R2" | "HIDE";

export default function EventsCarousel() {
  // Fetch ALL events (not just upcoming)
  const { events: apiEvents, loading, error } = useEvents({ limit: 10 });
  const { width: windowWidth } = useWindowSize();
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Use API data or show loading state
  const eventsData = apiEvents.length > 0 ? apiEvents : [];

  // Auto rotate
  const start = () => {
    stop();
    if (eventsData.length > 0) {
      timerRef.current = setInterval(() => {
        setCurrent((p) => (p + 1) % eventsData.length);
      }, 2800);
    }
  };
  
  const stop = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  // Fixed useEffect with proper cleanup
  useEffect(() => {
    if (eventsData.length > 0) {
      start();
    }
    return () => stop(); // ✅ Fixed: Proper cleanup function
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventsData.length]); // ✅ Fixed: Only depend on length

  const prev = () => setCurrent((p) => (p === 0 ? eventsData.length - 1 : p - 1));
  const next = () => setCurrent((p) => (p + 1) % eventsData.length);

  // Calculates positions for each slide
  const logical = useMemo(() => {
    const map = new Map<number, Pos>();
    eventsData.forEach((_, i) => {
      const r = (i - current + eventsData.length) % eventsData.length;
      map.set(
        i,
        r === 0 ? "C" :
          r === 1 ? "R1" :
            r === 2 ? "R2" :
              r === eventsData.length - 1 ? "L1" :
                r === eventsData.length - 2 ? "L2" :
                  "HIDE"
      );
    });
    return map;
  }, [current, eventsData.length]);

  // Desktop styles
  const styleForDesktop = (pos: Pos): React.CSSProperties => {
    const styles: Record<Pos, React.CSSProperties> = {
      C: {
        transform: "translate(-50%, -50%) scale(1)",
        zIndex: 40,
        opacity: 1,
      },
      L1: {
        transform: "translate(calc(-50% - 180px), -50%) scale(.82)",
        zIndex: 30,
        opacity: 0.75,
      },
      R1: {
        transform: "translate(calc(-50% + 180px), -50%) scale(.82)",
        zIndex: 30,
        opacity: 0.75,
      },
      L2: {
        transform: "translate(calc(-50% - 330px), -50%) scale(.68)",
        zIndex: 20,
        opacity: 0.5,
      },
      R2: {
        transform: "translate(calc(-50% + 330px), -50%) scale(.68)",
        zIndex: 20,
        opacity: 0.5,
      },
      HIDE: {
        opacity: 0,
        pointerEvents: "none",
      },
    };
    return styles[pos];
  };

  // Mobile styles
  const styleForMobile = (pos: Pos): React.CSSProperties => {
    const styles: Record<Pos, React.CSSProperties> = {
      C: {
        transform: "translate(-50%, -50%) scale(1)",
        zIndex: 40,
        opacity: 1,
      },
      L1: {
        transform: "translate(calc(-50% - 85px), -50%) scale(.75)",
        zIndex: 30,
        opacity: 0.6,
      },
      R1: {
        transform: "translate(calc(-50% + 85px), -50%) scale(.75)",
        zIndex: 30,
        opacity: 0.6,
      },
      L2: {
        transform: "translate(calc(-50% - 140px), -50%) scale(.55)",
        zIndex: 20,
        opacity: 0.3,
      },
      R2: {
        transform: "translate(calc(-50% + 140px), -50%) scale(.55)",
        zIndex: 20,
        opacity: 0.3,
      },
      HIDE: {
        opacity: 0,
        pointerEvents: "none",
      },
    };
    return styles[pos];
  };

  // Tablet styles
  const styleForTablet = (pos: Pos): React.CSSProperties => {
    const styles: Record<Pos, React.CSSProperties> = {
      C: {
        transform: "translate(-50%, -50%) scale(1)",
        zIndex: 40,
        opacity: 1,
      },
      L1: {
        transform: "translate(calc(-50% - 140px), -50%) scale(.78)",
        zIndex: 30,
        opacity: 0.7,
      },
      R1: {
        transform: "translate(calc(-50% + 140px), -50%) scale(.78)",
        zIndex: 30,
        opacity: 0.7,
      },
      L2: {
        transform: "translate(calc(-50% - 250px), -50%) scale(.6)",
        zIndex: 20,
        opacity: 0.4,
      },
      R2: {
        transform: "translate(calc(-50% + 250px), -50%) scale(.6)",
        zIndex: 20,
        opacity: 0.4,
      },
      HIDE: {
        opacity: 0,
        pointerEvents: "none",
      },
    };
    return styles[pos];
  };

  // Loading state
  if (loading) {
    return (
      <section className="pb-2" style={{ fontFamily: "var(--font-ibm)" }}>
        <div className="flex items-center justify-center h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#02AABB] mx-auto mb-4"></div>
            <p className="text-slate-600">Loading events...</p>
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="pb-2" style={{ fontFamily: "var(--font-ibm)" }}>
        <div className="flex items-center justify-center h-[400px]">
          <div className="text-center">
            <p className="text-red-600 mb-2">Failed to load events</p>
            <p className="text-slate-500 text-sm">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  // No events state
  if (eventsData.length === 0) {
    return (
      <section className="pb-2" style={{ fontFamily: "var(--font-ibm)" }}>
        <div className="flex items-center justify-center h-[400px]">
          <div className="text-center">
            <Calendar size={48} className="mx-auto mb-4 text-slate-300" />
            <p className="text-slate-600">No events available</p>
          </div>
        </div>
      </section>
    );
  }

  const active = eventsData[current];

  return (
    <section className="pb-2" style={{ fontFamily: "var(--font-ibm)" }}>

      {/* --- MOBILE SLIDER --- */}
      <div className="md:hidden">
        <div
          className="relative h-[200px] w-full flex justify-center select-none overflow-hidden"
          onMouseEnter={stop}
          onMouseLeave={start}
        >
          {eventsData.map((ev, i) => {
            const pos = logical.get(i)!;
            const style = styleForMobile(pos);

            return (
              <div
                key={`mobile-${ev.id}`}
                style={style}
                className="absolute left-1/2 top-1/2 transition-[transform,opacity,z-index] duration-700 ease-in-out"
              >
                <div className="relative w-[220px] aspect-video rounded-2xl overflow-hidden shadow-xl bg-white">
                  <Image
                    src={ev.image}
                    alt={ev.title}
                    fill
                    className="object-cover"
                    sizes="220px"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Controls */}
        <div className="flex justify-center items-center gap-3 mt-0">
          <button onClick={prev} className="p-1.5 bg-gray-200 rounded-full hover:bg-gray-300">
            <ChevronLeft size={14} />
          </button>

          <div className="flex gap-2">
            {eventsData.map((_, i) => (
              <button
                key={`mobile-dot-${i}`}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all ${
                  current === i ? "bg-[#02AABB] w-4" : "bg-gray-400 w-2"
                }`}
              />
            ))}
          </div>

          <button onClick={next} className="p-1.5 bg-gray-200 rounded-full hover:bg-gray-300">
            <ChevronRight size={14} />
          </button>
        </div>

        {/* Mobile Bottom Bar */}
        <div className="mx-4 mt-4 bg-[#02AABB] text-white rounded-2xl py-3 px-4 flex flex-wrap items-center justify-between gap-2">
          <strong className="text-sm font-semibold">{active.title}</strong>

          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <Calendar size={12} />
              <span>{active.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin size={12} />
              <span>{active.location}</span>
            </div>
          </div>

          <Link
            href={active.registerLink}
            className="text-xs font-semibold flex items-center gap-1 hover:underline"
          >
            REGISTER NOW →
          </Link>
        </div>
      </div>

      {/* --- TABLET SLIDER --- */}
      <div className="hidden md:block lg:hidden">
        <div
          className="relative h-[270px] w-full flex justify-center select-none overflow-hidden"
          onMouseEnter={stop}
          onMouseLeave={start}
        >
          {eventsData.map((ev, i) => {
            const pos = logical.get(i)!;
            const style = styleForTablet(pos);

            return (
              <div
                key={`tablet-${ev.id}`}
                style={style}
                className="absolute left-1/2 top-1/2 transition-[transform,opacity,z-index] duration-700 ease-in-out"
              >
                <div className="relative w-[320px] aspect-video rounded-3xl overflow-hidden shadow-xl bg-white">
                  <Image
                    src={ev.image}
                    alt={ev.title}
                    fill
                    className="object-cover"
                    sizes="320px"
                  />

                  {pos === "C" && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                      <div className="absolute top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-white shadow-md text-black text-[10px] font-bold">
                        {ev.shortLabel}
                      </div>

                      <div className="absolute inset-0 flex flex-col justify-end p-4">
                        <h3 className="text-white text-lg font-bold leading-tight mb-2">
                          {ev.title}
                        </h3>
                        <div className="flex items-center gap-2 text-white/90 text-xs mb-1">
                          <Calendar size={12} />
                          <span>{ev.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-white/90 text-xs">
                          <MapPin size={12} />
                          <span>{ev.location}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tablet Controls */}
        <div className="flex justify-center items-center gap-4 mt-2">
          <button onClick={prev} className="p-1.5 bg-gray-200 rounded-full hover:bg-gray-300">
            <ChevronLeft size={16} />
          </button>

          <div className="flex gap-2">
            {eventsData.map((_, i) => (
              <button
                key={`tablet-dot-${i}`}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all ${
                  current === i ? "bg-[#02AABB] w-5" : "bg-gray-400 w-2"
                }`}
              />
            ))}
          </div>

          <button onClick={next} className="p-1.5 bg-gray-200 rounded-full hover:bg-gray-300">
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Tablet Bottom Bar */}
        <div className="w-[85%] mx-auto mt-4 bg-[#02AABB] text-white rounded-2xl py-4 px-6 flex items-center justify-between gap-4">
          <strong className="text-base font-semibold">{active.title}</strong>

          <div className="flex items-center gap-2 text-sm">
            <Calendar size={16} />
            <span>{active.date}</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <MapPin size={16} />
            <span>{active.location}</span>
          </div>

          <Link
            href={active.registerLink}
            className="text-sm font-semibold flex items-center gap-2 hover:underline"
          >
            REGISTER NOW
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* --- DESKTOP SLIDER --- */}
      <div className="hidden lg:block">
        <div
          className="relative h-[45vw] max-h-[400px] w-full flex justify-center select-none"
          onMouseEnter={stop}
          onMouseLeave={start}
        >
          {eventsData.map((ev, i) => {
            const pos = logical.get(i)!;
            const style = styleForDesktop(pos);

            return (
              <div
                key={`desktop-${ev.id}`}
                style={style}
                className="absolute left-1/2 top-1/2 transition-[transform,opacity,z-index] duration-700 ease-in-out"
              >
                <div className="relative w-[70vw] md:w-[600px] aspect-video rounded-4xl overflow-hidden shadow-2xl bg-white">
                  <Image
                    src={ev.image}
                    alt={ev.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 70vw, 600px"
                  />

                  {pos === "C" && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full bg-white shadow-md text-black text-xs font-bold">
                      {ev.shortLabel}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Controls */}
        <div className="flex justify-center gap-4 -mt-4">
          <button onClick={prev} className="p-1 bg-gray-200 rounded-full hover:bg-gray-300">
            <ChevronLeft size={16} />
          </button>

          <div className="flex gap-3 mt-2">
            {eventsData.map((_, i) => (
              <button
                key={`desktop-dot-${i}`}
                onClick={() => setCurrent(i)}
                className={`h-2 w-2 rounded-full transition-all ${
                  current === i ? "bg-[#02AABB] w-4" : "bg-gray-400"
                }`}
              />
            ))}
          </div>

          <button onClick={next} className="p-1 bg-gray-200 rounded-full hover:bg-gray-300">
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Desktop Bottom Bar */}
        <div className="w-[90%] md:w-[65%] mx-auto mt-4 
                bg-[#02AABB] text-white rounded-3xl 
                py-5 px-8 grid 
                grid-cols-1 md:grid-cols-[2fr_1fr_1fr_auto] 
                items-center gap-y-3 gap-x-6">

          {/* Title */}
          <strong className="text-xl font-semibold text-center md:text-left line-clamp-2">
            {active.title}
          </strong>

          {/* Date */}
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <Calendar size={18} />
            <span className="font-medium whitespace-nowrap">
              {active.date}
            </span>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <MapPin size={18} />
            <span className="font-medium whitespace-nowrap">
              {active.location}
            </span>
          </div>

          {/* Button */}
          <Link
            href={active.registerLink}
            className="px-10 py-2 font-medium 
               flex items-center gap-2 
               justify-center md:justify-end 
               whitespace-nowrap"
          >
            REGISTER NOW
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" />
            </svg>
          </Link>

        </div>

      </div>

    </section>
  );
}