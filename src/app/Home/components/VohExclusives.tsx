"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Heading from "@/app/components/heading";
import { useWindowSize } from '@/hooks/useWindowSize';
import { useNewsBySection } from '@/hooks/useNews';

// Define the section ID for Exclusives
const EXCLUSIVES_SECTION_ID = 4; // ← Change this to your actual Exclusives section ID

export default function Exclusives() {
  const [active, setActive] = useState(0);
  const { width } = useWindowSize();
  
  // Fetch news from API
  const { news, loading, error } = useNewsBySection(EXCLUSIVES_SECTION_ID);

  // Map API news to slides format
  const slides = news.slice(0, 5).map((item) => {
    let url: string | null = item.url ?? null;
    if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
      try { url = new URL(url).pathname; } catch { /* keep as-is */ }
    }
    return {
      id: item.id,
      tag: item.subsections?.[0]?.name || "EXCLUSIVE",
      title: item.title,
      desc: item.subtitle || item.seo_description,
      img: item.hero_image || "/listicles.jpg",
      url,
    };
  });

  // Fallback slides if no news available
  const fallbackSlides = [
    {
      id: 1,
      tag: "LISTICLES",
      title: "Patient Safety Champions 2025: Protecting Every Life",
      desc: "Patient safety is the foundation of trust and quality in healthcare.",
      img: "/listicles.jpg",
      url: "/Exclusives"
    },
    {
      id: 2,
      tag: "INSIGHTS",
      title: "Atrial Fibrillation Market – Driving Growth",
      desc: "Discover how innovation is shaping the future of cardiac care across India.",
      img: "/listicles2.jpg",
      url: "/Exclusives"
    },
    {
      id: 3,
      tag: "SPOTLIGHT",
      title: "Top Health Investors 2024",
      desc: "Meet the top leaders shaping healthcare innovation in India.",
      img: "/listicles1.jpg",
      url: "/Exclusives"
    },
  ];

  // Use API slides if available, otherwise fallback
  const displaySlides = (slides.length > 0 ? slides : fallbackSlides).slice(0, 3);

  useEffect(() => {
    const t = setInterval(() => {
      setActive((prev) => (prev + 1) % displaySlides.length);
    }, 4000);

    return () => clearInterval(t);
  }, [displaySlides.length]);

  const getCardOrder = () => {
    const order = [];
    for (let i = 0; i < displaySlides.length; i++) {
      order.push((active + i) % displaySlides.length);
    }
    return order;
  };

  const cardOrder = getCardOrder();

  const goPrev = () => setActive((prev) => (prev - 1 + displaySlides.length) % displaySlides.length);
  const goNext = () => setActive((prev) => (prev + 1) % displaySlides.length);

  // Loading state
  if (loading) {
    return (
      <section className="w-full bg-[#E9F1F2] py-10">
        <Heading title="EXCLUSIVE" linkText="EXPLORE ALL" linkHref="/voh-exclusives" />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <p className="text-gray-500">Loading exclusives...</p>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    // Still show fallback slides on error
  }

  return (
    <section className="w-full bg-[#E9F1F2] py-10">
      {/* Heading */}
      <Heading title="EXCLUSIVE" linkText="EXPLORE ALL" linkHref="/voh-exclusives" />

      {/* ── MOBILE LAYOUT (hidden on lg+) ── */}
      <div className="lg:hidden px-4 mt-6" style={{ fontFamily: "var(--font-ibm)" }}>

        {/* Image card with gradient text overlay */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg">
          <Image
            src={displaySlides[active].img}
            alt={displaySlides[active].title}
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 0vw"
            className="object-cover transition-opacity duration-500"
          />

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* Prev arrow */}
          <button
            onClick={goPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 transition-colors backdrop-blur-sm"
            aria-label="Previous"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Next arrow */}
          <button
            onClick={goNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 transition-colors backdrop-blur-sm"
            aria-label="Next"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Text content inside card (bottom) */}
          <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
            <span className="inline-block px-2 py-0.5 bg-white/20 backdrop-blur-sm border border-white/40 text-white text-[10px] font-semibold rounded mb-2">
              {displaySlides[active].tag}
            </span>
            <h2 className="text-white font-bold text-base leading-snug line-clamp-2 mb-1">
              {displaySlides[active].title}
            </h2>
            {displaySlides[active].desc && (
              <p className="text-white/80 text-xs leading-relaxed line-clamp-2 mb-3">
                {displaySlides[active].desc}
              </p>
            )}
            <Link
              href={displaySlides[active].url ?? '#'}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-white text-[#2D2D2D] text-xs font-bold rounded-full hover:bg-[#00A7B5] hover:text-white transition-colors"
            >
              Read More
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-1.5 mt-4">
          {displaySlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActive(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === active ? 'bg-[#00A7B5] w-6' : 'bg-gray-400 w-2'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* ── DESKTOP LAYOUT (hidden below lg) ── */}
      <div className="hidden lg:grid max-w-7xl mx-auto grid-cols-2 gap-10 mt-6 px-4 md:px-6 lg:px-0" style={{ fontFamily: "var(--font-ibm)" }}>

        {/* LEFT TEXT SIDE */}
        <div key={active} className="flex flex-col justify-center animate-slideInLeft">
          <span className="bg-transparent border-2 border-[#00A7B5]/50 text-[#00A7B5] text-xs sm:text-sm font-medium px-3 py-1 rounded-md mb-4 sm:mb-6 w-fit">
            {displaySlides[active].tag}
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-snug mb-4 sm:mb-6">
            {displaySlides[active].title}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-xl mb-6 leading-relaxed">
            {displaySlides[active].desc}
          </p>

          <Link 
            href={displaySlides[active].url || '#'}
            className="px-6 sm:px-8 py-2 sm:py-3 bg-[#2D2D2D] text-white rounded-full font-semibold hover:bg-black transition-all w-fit text-sm sm:text-base"
          >
            Read More
          </Link>
        </div>

        {/* RIGHT CAROUSEL CARDS */}
        <div className="relative h-[280px] sm:h-[350px] md:h-[420px] lg:h-[500px] flex items-center justify-center">

          {cardOrder.map((slideIndex, position) => {
            const slide = displaySlides[slideIndex];

            const positions = [
              { x: 0, y: 0, scale: 1, z: 30 },
              { x: 60, y: -200, scale: 0.75, z: 20 },
              { x: 65, y: 200, scale: 0.75, z: 10 },
            ];

            const mobilePosition = [
              { x: 0, y: 0, scale: 0.55, z: 30 },
              { x: -150, y: 0, scale: 0.35, z: 20 },
              { x: 150, y: 0, scale: 0.35, z: 10 },
            ];

            const pos =
  position === 0
    ? positions[0]
    : width < 640
      ? mobilePosition[position] || mobilePosition[0]
      : positions[position] || positions[0];


            const isCenter = position === 0;

            return (
              <Link
                key={slide.id}
                href={slide.url || '#'}
                onClick={() => setActive(slideIndex)}
                className="absolute transition-all duration-700 cursor-pointer"
                style={{
                  transform: `translate(${pos.x}px, ${pos.y}px) scale(${pos.scale})`,
                  zIndex: pos.z,
                }}
              >
                <div
                  className={`rounded-lg overflow-hidden transition-all ${
                    isCenter ? "ring-2 ring-[#00A7B5] ring-offset-0" : "opacity-80 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={slide.img}
                    alt={slide.title}
                    width={width && width < 640 ? (isCenter ? 260 : 200) : (isCenter ? 400 : 260)}
                    height={width && width < 640 ? (isCenter ? 146 : 113) : (isCenter ? 225 : 146)}
                    className="rounded-md m-2 object-cover"
                  />
                </div>
              </Link>
            );
          })}

        </div>
      </div>

      {/* Animation */}
      <style jsx global>{`
        @keyframes slideInLeft {
          0% { opacity: 0; transform: translateX(-30px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .animate-slideInLeft { animation: slideInLeft 0.6s ease-out; }
      `}</style>
    </section>
  );
}