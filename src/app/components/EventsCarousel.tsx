// "use client";

// import { useEffect, useMemo, useRef, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { Calendar, MapPin } from "lucide-react";


// // ---------- Replace with real event data ----------
// const eventsData = [
//   {
//     id: 1,
//     title: "Pharma Partnering Summit 2025",
//     date: "22nd - 23rd May, 2025",
//     location: "Brussels, Belgium",
//     shortLabel: "CONFERENCE AND SUMMIT",
//     image: "/EventsImage.png",
//     registerLink: "#",
//   },
//   {
//     id: 2,
//     title: "Healthcare Tech Expo",
//     date: "10 Aug 2025",
//     location: "New Delhi",
//     shortLabel: "EXPO",
//     image: "/EventsImage2.png",
//     registerLink: "#",
//   },
//   {
//     id: 3,
//     title: "IVF Awards Summit",
//     date: "05 Nov 2025",
//     location: "Dubai",
//     shortLabel: "AWARDS",
//     image: "/EventsImage.png",
//     registerLink: "#",
//   },
//   {
//     id: 4,
//     title: "Medical Innovations Meet",
//     date: "14 Jan 2026",
//     location: "London",
//     shortLabel: "SUMMIT",
//     image: "/EventsImage2.png",
//     registerLink: "#",
//   },
//   {
//     id: 5,
//     title: "Biotech Global Expo",
//     date: "2 Feb 2026",
//     location: "Singapore",
//     shortLabel: "EXPO",
//     image: "/EventsImage.png",
//     registerLink: "#",
//   },
// ];

// // ---------------- Type Definitions ----------------
// type Pos = "C" | "L1" | "R1" | "L2" | "R2" | "HIDE";

// type StyleType = {
//   transform?: string;
//   zIndex?: number;
//   opacity?: number;
//   pointerEvents?: string;
// };
// // --------------------------------------------------

// export default function EventsCarousel() {
//   const [current, setCurrent] = useState(0);
//   const timerRef = useRef<NodeJS.Timeout | null>(null);

//   // Auto rotate
//   const start = () => {
//     stop();
//     timerRef.current = setInterval(() => {
//       setCurrent((p) => (p + 1) % eventsData.length);
//     }, 2800);
//   };
//   const stop = () => {
//     if (timerRef.current) clearInterval(timerRef.current);
//   };

//   useEffect(() => {
//     start();
//     return stop;
//   }, []);

//   const prev = () => setCurrent((p) => (p === 0 ? eventsData.length - 1 : p - 1));
//   const next = () => setCurrent((p) => (p + 1) % eventsData.length);

//   // Calculates positions for each slide
//   const logical = useMemo(() => {
//     const map = new Map<number, Pos>();
//     eventsData.forEach((_, i) => {
//       const r = (i - current + eventsData.length) % eventsData.length;
//       map.set(
//         i,
//         r === 0 ? "C" :
//           r === 1 ? "R1" :
//             r === 2 ? "R2" :
//               r === eventsData.length - 1 ? "L1" :
//                 r === eventsData.length - 2 ? "L2" :
//                   "HIDE"
//       );
//     });
//     return map;
//   }, [current]);

//   type Position = "C" | "L1" | "R1" | "L2" | "R2" | "HIDE";

//   // Fixed typed function
//   const styleFor = (pos: Position): React.CSSProperties => {
//     const styles: Record<Position, React.CSSProperties> = {
//       C: {
//         transform: "translate(-50%, -50%) scale(1)",
//         zIndex: 40,
//         opacity: 100,
//       },
//       L1: {
//         transform: "translate(calc(-50% - 180px), -50%) scale(.82)",
//         zIndex: 30,
//         opacity: 75,
//       },
//       R1: {
//         transform: "translate(calc(-50% + 180px), -50%) scale(.82)",
//         zIndex: 30,
//         opacity: 75,
//       },
//       L2: {
//         transform: "translate(calc(-50% - 330px), -50%) scale(.68)",
//         zIndex: 20,
//         opacity: 50,
//       },
//       R2: {
//         transform: "translate(calc(-50% + 330px), -50%) scale(.68)",
//         zIndex: 20,
//         opacity: 50,
//       },
//       HIDE: {
//         opacity: 0,
//         pointerEvents: "none", // now properly typed
//       },
//     };

//     return styles[pos];
//   };


//   const active = eventsData[current];

//   return (
//     <section className="">

//       {/* --- SLIDER --- */}
//       <div
//         className="relative h-[65vw] max-h-[500px] w-full flex justify-center select-none"
//         onMouseEnter={stop}
//         onMouseLeave={start}
//       >
//         {eventsData.map((ev, i) => {
//           const pos = logical.get(i)!; // pos always exists
//           const style = styleFor(pos);

//           return (
//             <div
//               key={ev.id}
//               style={style}
//               className="absolute left-1/2 top-1/2 transition-all duration-500 ease-out"
//             >
//               <div className="relative w-[70vw] h-[45vw] md:w-[600px] md:h-[360px] rounded-4xl overflow-hidden shadow-2xl bg-white">
//                 <Image src={ev.image} alt={ev.title} fill className="object-fill" />

//                 {pos === "C" && (
//                   <div className="absolute top-4 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full bg-white shadow-md text-black text-xs font-bold">
//                     {ev.shortLabel}
//                   </div>
//                 )}

//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* CONTROLS */}
//       <div className="flex justify-center gap-4 -mt-4">
//         <button onClick={prev} className="p-1 bg-gray-200 rounded-full hover:bg-gray-300">
//           <ChevronLeft size={16}/>
//         </button>

//         <div className="flex gap-3">
//           {eventsData.map((_, i) => (
//             <button
//               key={i}
//               onClick={() => setCurrent(i)}
//               className={`h-2 w-2 rounded-full transition-all ${current === i ? "bg-[#02AABB] w-4" : "bg-gray-400"
//                 }`}
//             />
//           ))}
//         </div>

//         <button onClick={next} className="p-1 bg-gray-200 rounded-full hover:bg-gray-300">
//           <ChevronRight size={16}/>
//         </button>
//       </div>

//       {/* BOTTOM BAR */}
//       <div className="w-[90%] md:w-[65%] mx-auto mt-4 bg-[#02AABB] text-white rounded-3xl py-5 px-8 
//     flex flex-col md:flex-row justify-between items-center gap-3">

//         <strong className="text-xl font-semibold text-center md:text-left">{active.title}</strong>

//         <div className="flex items-center gap-2">
//           <Calendar size={18} className="text-white" />
//           <span className="font-medium">{active.date}</span>
//         </div>

//         <div className="flex items-center gap-2">
//           <MapPin size={18} className="text-white" />
//           <span className="font-medium">{active.location}</span>
//         </div>

//         <Link
//           href={active.registerLink}
//           className="px-10 py-2 transition font-medium text-center flex items-center gap-2"
//         >
//           REGISTER NOW <svg
//                       className="w-5 h-5"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M5 12h14m-7-7l7 7-7 7"
//                       />
//                     </svg>
//         </Link>
//       </div>


//     </section>
//   );
// }



"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Calendar, MapPin } from "lucide-react";

// ---------- Replace with real event data ----------
const eventsData = [
  {
    id: 1,
    title: "Pharma Partnering Summit 2025",
    date: "22nd - 23rd May, 2025",
    location: "Brussels, Belgium",
    shortLabel: "CONFERENCE AND SUMMIT",
    image: "/events.jpg",
    registerLink: "#",
  },
  {
    id: 2,
    title: "Healthcare Tech Expo",
    date: "10 Aug 2025",
    location: "New Delhi",
    shortLabel: "EXPO",
    image: "/events1.jpg",
    registerLink: "#",
  },
  {
    id: 3,
    title: "IVF Awards Summit",
    date: "22 June, 2025",
    location: "Delhi, India",
    shortLabel: "AWARDS",
    image: "/events2.jpg",
    registerLink: "#",
  },
  {
    id: 4,
    title: "Medical Innovations Meet",
    date: "14 Jan 2026",
    location: "London",
    shortLabel: "SUMMIT",
    image: "/events3.jpg",
    registerLink: "#",
  },
  {
    id: 5,
    title: "Biotech Global Expo",
    date: "2 Feb 2026",
    location: "Singapore",
    shortLabel: "EXPO",
    image: "/events4.jpg",
    registerLink: "#",
  },
];

// ---------------- Type Definitions ----------------
type Pos = "C" | "L1" | "R1" | "L2" | "R2" | "HIDE";

export default function EventsCarousel() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto rotate
  const start = () => {
    stop();
    timerRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % eventsData.length);
    }, 2800);
  };
  const stop = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  useEffect(() => {
    start();
    return stop;
  }, []);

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
  }, [current]);

  // Desktop styles
  const styleForDesktop = (pos: Pos): React.CSSProperties => {
    const styles: Record<Pos, React.CSSProperties> = {
      C: {
        transform: "translate(-50%, -50%) scale(1)",
        zIndex: 40,
        opacity: 100,
      },
      L1: {
        transform: "translate(calc(-50% - 180px), -50%) scale(.82)",
        zIndex: 30,
        opacity: 75,
      },
      R1: {
        transform: "translate(calc(-50% + 180px), -50%) scale(.82)",
        zIndex: 30,
        opacity: 75,
      },
      L2: {
        transform: "translate(calc(-50% - 330px), -50%) scale(.68)",
        zIndex: 20,
        opacity: 50,
      },
      R2: {
        transform: "translate(calc(-50% + 330px), -50%) scale(.68)",
        zIndex: 20,
        opacity: 50,
      },
      HIDE: {
        opacity: 0,
        pointerEvents: "none",
      },
    };
    return styles[pos];
  };

  // Mobile styles - smaller offsets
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

  const active = eventsData[current];

  return (
    <section className="pb-2" style={{ fontFamily: "var(--font-ibm)" }}>

      {/* --- MOBILE SLIDER --- */}
      <div className="md:hidden">
        <div
          className="relative h-[280px] w-full flex justify-center select-none overflow-hidden"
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
                className="absolute left-1/2 top-1/2 transition-all duration-500 ease-out"
              >
                <div className="relative w-[220px] h-40 rounded-2xl overflow-hidden shadow-xl bg-white">
                  <Image src={ev.image} alt={ev.title} fill className="" />

                  {/* Overlay for center card */}
                  {pos === "C" && (
                    <>
                      {/* Dark gradient overlay */}
                      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />

                      {/* Content overlay */}
                      {/* <div className="absolute inset-0 flex flex-col justify-end p-3">
                        <h3 className="text-white text-sm font-bold leading-tight mb-1">
                          {ev.title}
                        </h3>
                        <div className="flex items-center gap-1 text-white/90 text-[10px] mb-0.5">
                          <Calendar size={10} />
                          <span>{ev.date}</span>
                        </div>
                        <div className="flex items-center gap-1 text-white/90 text-[10px]">
                          <MapPin size={10} />
                          <span>{ev.location}</span>
                        </div>
                      </div> */}
                    </>
                  )}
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
                className={`h-2 rounded-full transition-all ${current === i ? "bg-[#02AABB] w-4" : "bg-gray-400 w-2"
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
          className="relative h-[350px] w-full flex justify-center select-none overflow-hidden"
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
                className="absolute left-1/2 top-1/2 transition-all duration-500 ease-out"
              >
                <div className="relative w-[320px] h-[220px] rounded-3xl overflow-hidden shadow-xl bg-white">
                  <Image src={ev.image} alt={ev.title} fill className="" />

                  {pos === "C" && (
                    <>
                      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />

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
                className={`h-2 rounded-full transition-all ${current === i ? "bg-[#02AABB] w-5" : "bg-gray-400 w-2"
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
          className="relative h-[65vw] max-h-[500px] w-full flex justify-center select-none"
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
                className="absolute left-1/2 top-1/2 transition-all duration-500 ease-out"
              >
                <div className="relative w-[70vw] h-[45vw] md:w-[600px] md:h-[360px] rounded-4xl overflow-hidden shadow-2xl bg-white">
                  <Image src={ev.image} alt={ev.title} fill className="" />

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
                className={`h-2 w-2 rounded-full transition-all ${current === i ? "bg-[#02AABB] w-4" : "bg-gray-400"
                  }`}
              />
            ))}
          </div>

          <button onClick={next} className="p-1 bg-gray-200 rounded-full hover:bg-gray-300">
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Desktop Bottom Bar */}
        {/* <div className="w-[90%] md:w-[65%] mx-auto mt-4 bg-[#02AABB] text-white rounded-3xl py-5 px-8 flex flex-col md:flex-row justify-between items-center gap-3">
          <strong className="text-xl font-semibold text-center md:text-left">{active.title}</strong>

          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-white" />
            <span className="font-medium">{active.date}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-white" />
            <span className="font-medium">{active.location}</span>
          </div>

          <Link
            href={active.registerLink}
            className="px-10 py-2 transition font-medium text-center flex items-center gap-2"
          >
            REGISTER NOW
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" />
            </svg>
          </Link>
        </div> */}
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