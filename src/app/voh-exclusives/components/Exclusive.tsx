"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useWindowSize } from '@/hooks/useWindowSize';

const slides = [
  {
    id: 1,
    tag: "LISTICLES",
    title: "Patient Safety Champions 2025: Protecting Every Life",
    desc: "Patient safety is the foundation of trust and quality in healthcare. In today's fast-evolving ecosystem, ensuring safety goes beyond protocols—it requires innovation, vigilance, and a patient-first mindset.",
    img: "/listicles.jpg",
  },
  {
    id: 2,
    tag: "INSIGHTS",
    title: "Atrial Fibrillation Market – Driving Growth",
    desc: "Discover how innovation is shaping the future of cardiac care across India.",
    img: "/listicles2.jpg",
  },
  {
    id: 3,
    tag: "SPOT",
    title: "Top Health Investors 2024",
    desc: "Meet the top leaders shaping healthcare innovation in India.",
    img: "/listicles1.jpg",
  },
];

export default function Exclusives() {
  const { width } = useWindowSize();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(t);
  }, []);

  const getCardOrder = () => {
    const order = [];
    for (let i = 0; i < slides.length; i++) {
      order.push((active + i) % slides.length);
    }
    return order;
  };

  const cardOrder = getCardOrder();

  return (
    <section className="w-full bg-white py-4 sm:py-6 md:py-10">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 mt-6 px-4 md:px-6 lg:px-0" style={{ fontFamily: "var(--font-ibm)" }}>

        {/* LEFT TEXT SIDE */}
        <div key={active} className="flex flex-col justify-center animate-slideInLeft">
          <span className="bg-transparent border-2 border-[#00A7B5]/50 text-[#00A7B5] text-xs sm:text-sm font-medium px-3 py-1 rounded-md mb-4 sm:mb-6 w-fit">
            {slides[active].tag}
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-snug mb-4 sm:mb-6">
            {slides[active].title}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-xl mb-6 leading-relaxed">
            {slides[active].desc}
          </p>

          <button className="px-6 sm:px-8 py-2 sm:py-2 bg-[#2D2D2D] text-white rounded-full font-semibold hover:bg-black transition-all w-fit text-sm sm:text-base">
            See More
          </button>
        </div>

        {/* RIGHT CAROUSEL CARDS */}
        <div className="relative h-[280px] sm:h-[350px] md:h-[420px] lg:h-[500px] flex items-center justify-center">

          {cardOrder.map((slideIndex, position) => {
            const slide = slides[slideIndex];

            const positions = [
              { x: 0, y: 0, scale: 1, z: 30 },
              // medium responsive adjustments
              { x: 60, y: -200, scale: 0.75, z: 20 },
              { x: 65, y: 200, scale: 0.75, z: 10 },
            ];

            const mobilePosition = [
              { x: 0, y: 0, scale: 0.55, z: 30 },
              { x: -150, y: 0, scale: 0.35, z: 20 },
              { x: 150, y: 0, scale: 0.35, z: 10 },
            ];

            const pos = position === 0
    ? positions[0]
    : (width < 640)  // ✅ Now safe for SSR
      ? mobilePosition[position]
      : positions[position];

            const isCenter = position === 0;

            return (
              <div
                key={slide.id}
                onClick={() => setActive(slideIndex)}
                className="absolute transition-all duration-700 cursor-pointer"
                style={{
                  transform: `translate(${pos.x}px, ${pos.y}px) scale(${pos.scale})`,
                  zIndex: pos.z,
                }}
              >
                {/* <div
                  className={`rounded-lg shadow-xl overflow-hidden p-0 transition-all ${
                    isCenter ? "ring-2 ring-[#00A7B5]" : "opacity-80 hover:opacity-100"
                  }`}
                > */}
                <div
                  className={`rounded-lg overflow-hidden transition-all ${isCenter ? "ring-2 ring-[#00A7B5] ring-offset-0" : "opacity-80 hover:opacity-100"
                    }`}
                >
                  {/* <Image
                    src={slide.img}
                    alt={slide.title}
                    width={isCenter ? 350 : 260}
                    height={isCenter ? 220 : 180}
                    className="object-cover rounded-md"
                  /> */}
                  <div
                    className={`relative m-2 rounded-md overflow-hidden ${
                      typeof window !== 'undefined' && window.innerWidth < 640
                        ? (isCenter ? 'w-[260px]' : 'w-[200px]')
                        : (isCenter ? 'w-[400px]' : 'w-[260px]')
                    } aspect-video`}
                  >
                    <Image
                      src={slide.img}
                      alt={slide.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                </div>
              </div>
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
