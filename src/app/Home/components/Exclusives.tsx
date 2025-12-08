// "use client";

// import { useEffect, useState } from "react";
// import Image from "next/image";
// import Heading from "@/app/components/heading";

// const slides = [
//   {
//     id: 1,
//     tag: "LISTICLES",
//     title: "Patient Safety Champions 2025: Protecting Every Life",
//     desc: "Patient safety is the foundation of trust and quality in healthcare. In today’s fast-evolving ecosystem, ensuring safety goes beyond protocols—it requires innovation, vigilance, and a patient-first mindset.",
//     img: "/exclusive1.png",
//   },
//   {
//     id: 2,
//     tag: "INSIGHTS",
//     title: "Atrial Fibrillation Market – Driving Growth",
//     desc: "Discover how innovation is shaping the future of cardiac care across India.",
//     img: "/exclusive2.png",
//   },
//   {
//     id: 3,
//     tag: "SPOTLIGHT",
//     title: "Top Health Investors 2024",
//     desc: "Meet the top leaders shaping healthcare innovation in India.",
//     img: "/exclusive3.png",
//   },
// ];

// export default function Exclusives() {
//   const [active, setActive] = useState(0);

//   // Auto rotate the carousel
//   useEffect(() => {
//     const t = setInterval(() => {
//       setActive((prev) => (prev + 1) % slides.length);
//     }, 3000);

//     return () => clearInterval(t);
//   }, []);

//   return (
//     <section className="w-full py-20 pt-0 bg-[#E9F1F2]">
//       {/* Heading */}
//       <Heading
//         title="EXCLUSIVE"
//         linkText="EXPLORE ALL"
//         linkHref="/exclusive"
//       />

//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10 px-4">

//         {/* LEFT SECTION */}
//         <div
//           key={active}
//           className="flex flex-col justify-center animate-slideInLeft"
//         >
//           <span className="border border-[#00A7B5] text-[#00A7B5] font-semibold text-sm px-4 py-1 w-fit rounded-md mb-6">
//             {slides[active].tag}
//           </span>

//           <h2 className="text-4xl font-bold text-gray-900 leading-tight mb-4">
//             {slides[active].title}
//           </h2>

//           <p className="text-lg text-gray-600 max-w-xl mb-8">
//             {slides[active].desc}
//           </p>

//           <button className="px-6 py-3 bg-[#00A7B5] text-white rounded-full font-semibold hover:bg-[#018b99] transition-all w-40">
//             See More
//           </button>
//         </div>

//         {/* RIGHT SECTION – SEMI-CIRCULAR ROTATING CAROUSEL */}
//         <div className="relative h-[420px] flex items-center justify-center">
//           {slides.map((slide, index) => {
//             // Positioning the images along a semi-circle
//             const radius = 180;
//             const angle = (index - active) * 45; // distance in degrees from center
//             const rad = (angle * Math.PI) / 180;

//             const x = radius * Math.sin(rad);
//             const y = radius * Math.cos(rad);

//             const isCenter = index === active;

//             return (
//               <div
//                 key={slide.id}
//                 className="absolute transition-all duration-700"
//                 style={{
//                   transform: `translate(${x}px, ${y}px) scale(${
//                     isCenter ? 1.2 : 0.8
//                   })`,
//                   zIndex: isCenter ? 20 : 5,
//                   opacity: isCenter ? 1 : 0.5,
//                 }}
//               >
//                 <div
//                   className={`rounded-xl overflow-hidden shadow-lg border-4 ${
//                     isCenter ? "border-[#00A7B5]" : "border-transparent"
//                   }`}
//                 >
//                   <Image
//                     src={slide.img}
//                     alt="exclusive"
//                     width={230}
//                     height={150}
//                     className="rounded-lg object-cover"
//                   />
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* --------- Animation keyframes --------- */}
//       <style jsx global>{`
//         @keyframes slideInLeft {
//           0% {
//             opacity: 0;
//             transform: translateX(-40px);
//           }
//           100% {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }
//         .animate-slideInLeft {
//           animation: slideInLeft 0.7s ease-out;
//         }
//       `}</style>
//     </section>
//   );
// }




// "use client";

// import { useEffect, useState } from "react";
// import Image from "next/image";
// import Heading from "@/app/components/heading";

// const slides = [
//   {
//     id: 1,
//     tag: "LISTICLES",
//     title: "Patient Safety Champions 2025: Protecting Every Life",
//     desc: "Patient safety is the foundation of trust and quality in healthcare. In today's fast-evolving ecosystem, ensuring safety goes beyond protocols—it requires innovation, vigilance, and a patient-first mindset.",
//     img: "/exclusive1.png",
//   },
//   {
//     id: 2,
//     tag: "INSIGHTS",
//     title: "Atrial Fibrillation Market – Driving Growth",
//     desc: "Discover how innovation is shaping the future of cardiac care across India.",
//     img: "/exclusive2.png",
//   },
//   {
//     id: 3,
//     tag: "SPOTLIGHT",
//     title: "Top Health Investors 2024",
//     desc: "Meet the top leaders shaping healthcare innovation in India.",
//     img: "/exclusive3.png",
//   },
// ];

// export default function Exclusives() {
//   const [active, setActive] = useState(0);

//   // Auto rotate the carousel
//   useEffect(() => {
//     const t = setInterval(() => {
//       setActive((prev) => (prev + 1) % slides.length);
//     }, 3000);

//     return () => clearInterval(t);
//   }, []);

//   // Get the order of cards based on active index
//   const getCardOrder = () => {
//     const order = [];
//     for (let i = 0; i < slides.length; i++) {
//       order.push((active + i) % slides.length);
//     }
//     return order;
//   };

//   const cardOrder = getCardOrder();

//   return (
//     <section className="w-full py-10 pt-0 bg-linear-to-br from-[#E9F1F2] to-[#E9F1F2]/80">
//       {/* Heading */}
//       <Heading
//         title="EXCLUSIVE"
//         linkText="ALL EVENTS"
//         linkHref="/exclusive"
//       />

//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 mt-4">
//         {/* LEFT SECTION */}
//         <div
//           key={active}
//           className="flex flex-col justify-center animate-slideInLeft"
//         >
//           <span className="bg-[#2D2D2D] text-white font-medium text-sm px-4 py-2 w-fit rounded-md mb-6">
//             {slides[active].tag}
//           </span>

//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
//             {slides[active].title}
//           </h2>

//           <p className="text-lg text-gray-600 max-w-xl mb-8 leading-relaxed">
//             {slides[active].desc}
//           </p>

//           <button className="px-8 py-3 bg-[#2D2D2D] text-white rounded-full font-semibold hover:bg-[#1a1a1a] transition-all w-fit">
//             See More
//           </button>
//         </div>

//         {/* RIGHT SECTION – CASCADING STACKED CARDS */}
//         <div className="relative h-[500px] flex items-center justify-center">
//           {cardOrder.map((slideIndex, position) => {
//             const slide = slides[slideIndex];

//             // Position configurations for the cascading effect
//             // Position 0 = main/center card, 1 = top-right, 2 = bottom-right
//             const positions = [
//               { 
//                 x: 0, 
//                 y: 0, 
//                 scale: 1, 
//                 zIndex: 30,
//                 rotate: 0,
//               },
//               { 
//                 x: 120, 
//                 y: -210, 
//                 scale: 0.65, 
//                 zIndex: 20,
//                 rotate: 0,
//               },
//               { 
//                 x: 140, 
//                 y: 210, 
//                 scale: 0.65, 
//                 zIndex: 10,
//                 rotate: 0,
//               },
//             ];

//             const pos = positions[position];
//             const isCenter = position === 0;

//             return (
//               <div
//                 key={slide.id}
//                 className="absolute transition-all duration-700 ease-in-out cursor-pointer"
//                 style={{
//                   transform: `translate(${pos.x}px, ${pos.y}px) scale(${pos.scale}) rotate(${pos.rotate}deg)`,
//                   zIndex: pos.zIndex,
//                 }}
//                 onClick={() => setActive(slideIndex)}
//               >
//                 <div
//                   className={`rounded-lg p-2 overflow-hidden shadow-xl transition-all duration-500 ${
//                     isCenter 
//                       ? "ring-3 ring-[#00A7B5] ring-offset-2" 
//                       : "opacity-90 hover:opacity-100"
//                   }`}
//                 >
//                   <Image
//                     src={slide.img}
//                     alt={slide.title}
//                     width={isCenter ? 340 : 280}
//                     height={isCenter ? 220 : 180}
//                     className="object-cover"
//                     style={{
//                       width: isCenter ? '360px' : '320px',
//                       height: isCenter ? '220px' : '200px',
//                     }}
//                   />
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* --------- Animation keyframes --------- */}
//       <style jsx global>{`
//         @keyframes slideInLeft {
//           0% {
//             opacity: 0;
//             transform: translateX(-40px);
//           }
//           100% {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }
//         .animate-slideInLeft {
//           animation: slideInLeft 0.8s ease-out;
//         }
//       `}</style>
//     </section>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Heading from "@/app/components/heading";

const slides = [
  {
    id: 1,
    tag: "LISTICLES",
    title: "Patient Safety Champions 2025: Protecting Every Life",
    desc: "Patient safety is the foundation of trust and quality in healthcare. In today's fast-evolving ecosystem, ensuring safety goes beyond protocols—it requires innovation, vigilance, and a patient-first mindset.",
    img: "/exclusive1.png",
  },
  {
    id: 2,
    tag: "INSIGHTS",
    title: "Atrial Fibrillation Market – Driving Growth",
    desc: "Discover how innovation is shaping the future of cardiac care across India.",
    img: "/exclusive2.png",
  },
  {
    id: 3,
    tag: "SPOTLIGHT",
    title: "Top Health Investors 2024",
    desc: "Meet the top leaders shaping healthcare innovation in India.",
    img: "/exclusive3.png",
  },
];

export default function Exclusives() {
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
    <section className="w-full bg-[#E9F1F2] py-10">
      {/* Heading */}
      <Heading title="EXCLUSIVE" linkText="EXPLORE ALL" linkHref="/exclusive" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 mt-6 px-4 md:px-6 lg:px-0" style={{ fontFamily: "var(--font-ibm)" }}>

        {/* LEFT TEXT SIDE */}
        <div key={active} className="flex flex-col justify-center animate-slideInLeft">
          <span className="bg-transparent border-2 border-[#00A7B5] text-[#00A7B5] text-xs sm:text-sm font-medium px-3 py-1 rounded-md mb-4 sm:mb-6 w-fit">
            {slides[active].tag}
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-snug mb-4 sm:mb-6">
            {slides[active].title}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-xl mb-6 leading-relaxed">
            {slides[active].desc}
          </p>

          <button className="px-6 sm:px-8 py-2 sm:py-3 bg-[#2D2D2D] text-white rounded-full font-semibold hover:bg-black transition-all w-fit text-sm sm:text-base">
            Load More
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
              : window.innerWidth < 640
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
                  className={`rounded-lg shadow-xl overflow-hidden transition-all ${isCenter ? "ring-2 ring-[#00A7B5] ring-offset-0" : "opacity-80 hover:opacity-100"
                    }`}
                >
                  {/* <Image
                    src={slide.img}
                    alt={slide.title}
                    width={isCenter ? 350 : 260}
                    height={isCenter ? 220 : 180}
                    className="object-cover rounded-md"
                  /> */}
                  <Image
                    src={slide.img}
                    alt={slide.title}
                    width={window.innerWidth < 640 ? (isCenter ? 260 : 200) : (isCenter ? 400 : 260)}
                    height={window.innerWidth < 640 ? (isCenter ? 170 : 140) : (isCenter ? 260 : 180)}
                    className="object-contain rounded-md"
                  />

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
