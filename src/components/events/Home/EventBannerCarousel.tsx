'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEvents } from '@/hooks/useEvents';
import { useWindowSize } from '@/hooks/useWindowSize';

type Pos = 'C' | 'L1' | 'R1' | 'L2' | 'R2' | 'HIDE';

export default function EventBannerCarousel() {
  const { events, loading, error } = useEvents({ limit: 10 });
  const { width: windowWidth } = useWindowSize();
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const start = () => {
    stop();
    if (events.length > 1) {
      timerRef.current = setInterval(() => {
        setCurrent((p) => (p + 1) % events.length);
      }, 4000);
    }
  };
  const stop = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  useEffect(() => {
    if (events.length > 0) start();
    return () => stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [events.length]);

  const prev = () => { stop(); setCurrent((p) => (p === 0 ? events.length - 1 : p - 1)); start(); };
  const next = () => { stop(); setCurrent((p) => (p + 1) % events.length); start(); };

  const logical = useMemo(() => {
    const map = new Map<number, Pos>();
    events.forEach((_, i) => {
      const r = (i - current + events.length) % events.length;
      map.set(
        i,
        r === 0 ? 'C'
          : r === 1 ? 'R1'
          : r === 2 ? 'R2'
          : r === events.length - 1 ? 'L1'
          : r === events.length - 2 ? 'L2'
          : 'HIDE'
      );
    });
    return map;
  }, [current, events.length]);

  const isMobile  = windowWidth !== null && windowWidth < 768;
  const isTablet  = windowWidth !== null && windowWidth >= 768 && windowWidth < 1024;

  // --- Position styles ---
  const styleFor = (pos: Pos): React.CSSProperties => {
    if (isMobile) {
      const s: Record<Pos, React.CSSProperties> = {
        C:    { transform: 'translate(-50%,-50%) scale(1)',                            zIndex: 40, opacity: 1 },
        L1:   { transform: 'translate(calc(-50% - 75px),-50%) scale(.72)',             zIndex: 30, opacity: 0.55 },
        R1:   { transform: 'translate(calc(-50% + 75px),-50%) scale(.72)',             zIndex: 30, opacity: 0.55 },
        L2:   { transform: 'translate(calc(-50% - 130px),-50%) scale(.52)',            zIndex: 20, opacity: 0.25 },
        R2:   { transform: 'translate(calc(-50% + 130px),-50%) scale(.52)',            zIndex: 20, opacity: 0.25 },
        HIDE: { opacity: 0, pointerEvents: 'none' },
      };
      return s[pos];
    }
    if (isTablet) {
      const s: Record<Pos, React.CSSProperties> = {
        C:    { transform: 'translate(-50%,-50%) scale(1)',                            zIndex: 40, opacity: 1 },
        L1:   { transform: 'translate(calc(-50% - 160px),-50%) scale(.75)',            zIndex: 30, opacity: 0.6 },
        R1:   { transform: 'translate(calc(-50% + 160px),-50%) scale(.75)',            zIndex: 30, opacity: 0.6 },
        L2:   { transform: 'translate(calc(-50% - 280px),-50%) scale(.55)',            zIndex: 20, opacity: 0.3 },
        R2:   { transform: 'translate(calc(-50% + 280px),-50%) scale(.55)',            zIndex: 20, opacity: 0.3 },
        HIDE: { opacity: 0, pointerEvents: 'none' },
      };
      return s[pos];
    }
    // Desktop
    const s: Record<Pos, React.CSSProperties> = {
      C:    { transform: 'translate(-50%,-50%) scale(1)',                              zIndex: 40, opacity: 1 },
      L1:   { transform: 'translate(calc(-50% - 220px),-50%) scale(.76)',              zIndex: 30, opacity: 0.6 },
      R1:   { transform: 'translate(calc(-50% + 220px),-50%) scale(.76)',              zIndex: 30, opacity: 0.6 },
      L2:   { transform: 'translate(calc(-50% - 390px),-50%) scale(.58)',              zIndex: 20, opacity: 0.35 },
      R2:   { transform: 'translate(calc(-50% + 390px),-50%) scale(.58)',              zIndex: 20, opacity: 0.35 },
      HIDE: { opacity: 0, pointerEvents: 'none' },
    };
    return s[pos];
  };

  // ---- Card width per breakpoint ----
  const cardWidth = isMobile ? 'w-[260px]' : isTablet ? 'w-[420px]' : 'w-[680px]';

  // ---- Container height ----
  const containerH = isMobile ? 'h-[170px]' : isTablet ? 'h-[260px]' : 'h-[380px]';

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[260px] md:h-[380px]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#00A7B5]" />
      </div>
    );
  }
  if (error || events.length === 0) return null;

  return (
    <div className="relative w-full mb-8 select-none" onMouseEnter={stop} onMouseLeave={start}>

      {/* ---- Slide track ---- */}
      <div className={`relative ${containerH} w-full overflow-hidden`}>
        {events.map((ev, i) => {
          const pos = logical.get(i)!;
          const isCenter = pos === 'C';
          return (
            <div
              key={ev.id}
              style={styleFor(pos)}
              className="absolute left-1/2 top-1/2 transition-[transform,opacity] duration-700 ease-in-out"
            >
              <Link
                href={isCenter ? ev.registerLink : '#'}
                className={`relative block ${cardWidth} aspect-[2/1] rounded-2xl overflow-hidden shadow-2xl ${isCenter ? 'cursor-pointer' : 'pointer-events-none'}`}
                tabIndex={isCenter ? 0 : -1}
              >
                <Image
                  src={ev.image}
                  alt={ev.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 420px, 680px"
                  priority={isCenter}
                />

                {/* Tag badge — center top */}
                {isCenter && ev.shortLabel && (
                  <div className="absolute top-3 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 bg-[#00A7B5]/90 backdrop-blur-sm text-white text-[11px] md:text-xs font-bold tracking-widest uppercase rounded-full shadow-lg">
                      {ev.shortLabel}
                    </span>
                  </div>
                )}
              </Link>
            </div>
          );
        })}
      </div>

      {/* ---- Prev / Next arrows ---- */}
      <button
        onClick={prev}
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-50 w-8 h-8 md:w-10 md:h-10 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all"
        aria-label="Previous"
      >
        <ChevronLeft size={18} className="text-[#363030]" />
      </button>
      <button
        onClick={next}
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-50 w-8 h-8 md:w-10 md:h-10 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all"
        aria-label="Next"
      >
        <ChevronRight size={18} className="text-[#363030]" />
      </button>

      {/* ---- Dot indicators ---- */}
      <div className="flex justify-center items-center gap-2 mt-3">
        {events.map((_, i) => (
          <button
            key={i}
            onClick={() => { stop(); setCurrent(i); start(); }}
            className={`h-2 rounded-full transition-all duration-300 ${
              current === i ? 'bg-[#00A7B5] w-6' : 'bg-gray-300 w-2'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
