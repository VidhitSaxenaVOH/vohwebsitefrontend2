// "use client";

// import useEmblaCarousel from "embla-carousel-react";
// import { useEffect, useCallback, useState } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// const slides = [
//   { img: "/Webstories.png", title: "Landmark Medical Story", desc: "Click to read the full story" },
//   { img: "/Webstories.png", title: "Health Research Update", desc: "Latest global development" },
//   { img: "/Webstories.png", title: "Clinical Trial Result", desc: "Breakthrough science" },
//   { img: "/Webstories.png", title: "New Drug Analysis", desc: "Safer and more effective" },
//   { img: "/Webstories.png", title: "Global Pharma News", desc: "What you need to know" },
// ];

// export default function WebStoriesCarousel() {
//   const [emblaRef, emblaApi] = useEmblaCarousel({
//     loop: true,
//     align: "center",
//     skipSnaps: false,
//   });

//   const [selectedIndex, setSelectedIndex] = useState(0);
//   const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

//   const onSelect = useCallback(() => {
//     if (!emblaApi) return;
//     setSelectedIndex(emblaApi.selectedScrollSnap());
//   }, [emblaApi]);

//   useEffect(() => {
//     if (!emblaApi) return;
//     setScrollSnaps(emblaApi.scrollSnapList());
//     onSelect();
//     emblaApi.on("select", onSelect);
//     emblaApi.on("reInit", onSelect);
//   }, [emblaApi, onSelect]);

//   const scrollPrev = useCallback(() => {
//     if (emblaApi) emblaApi.scrollPrev();
//   }, [emblaApi]);

//   const scrollNext = useCallback(() => {
//     if (emblaApi) emblaApi.scrollNext();
//   }, [emblaApi]);

//   const scrollTo = useCallback(
//     (index: number) => {
//       if (emblaApi) emblaApi.scrollTo(index);
//     },
//     [emblaApi]
//   );

//   return (
//     <div className="relative w-full py-6 px-16">
//       {/* Left Arrow - Outside carousel with scale effect */}
//       <button
//         onClick={scrollPrev}
//         className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-800/90 text-white 
//         p-1 rounded-full hover:bg-gray-700 transition-all duration-300 z-10 hover:scale-110 active:scale-95"
//       >
//         <ChevronLeft size={20} />
//       </button>

//       <div className="embla__viewport overflow-hidden" ref={emblaRef}>
//         <div className="embla__container flex gap-1">
//           {slides.map((slide, index) => {
//             const isActive = selectedIndex === index;

//             return (
//               <div
//                 className={`relative embla__slide transition-all duration-500 ease-out group cursor-pointer
//                 ${isActive ? "scale-100 opacity-100" : "scale-90 opacity-70"}`}
//                 style={{ flex: "0 0 20%" }}
//                 key={index}
//                 onClick={() => scrollTo(index)}
//               >
//                 {/* IMAGE */}
//                 <div className="relative rounded-xl overflow-hidden shadow-lg">
//                   <img
//                     src={slide.img}
//                     className="w-full h-[400px] object-cover"
//                     alt="story"
//                   />

//                   {/* TEXT OVERLAY - appears from bottom on hover */}
//                   <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/90 via-black/70 to-transparent 
//                   translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-6 pt-20">
//                     <h3 className="text-white text-lg font-semibold mb-2">{slide.title}</h3>
//                     <p className="text-white/90 text-sm">{slide.desc}</p>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* Right Arrow - Outside carousel with scale effect */}
//       <button
//         onClick={scrollNext}
//         className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-800/90 text-white 
//         p-1 rounded-full hover:bg-gray-700 transition-all duration-300 z-10 hover:scale-110 active:scale-95"
//       >
//         <ChevronRight size={20} />
//       </button>

//       {/* Pagination Dots */}
//       <div className="flex justify-center gap-2 mt-6">
//         {scrollSnaps.map((_, i) => (
//           <button
//             key={i}
//             onClick={() => scrollTo(i)}
//             className={`h-2 rounded-full transition-all duration-300 hover:scale-110 ${
//               selectedIndex === i ? "bg-gray-800 w-8" : "bg-gray-400 w-2"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }




// "use client";

// import useEmblaCarousel from "embla-carousel-react";
// import { useEffect, useCallback, useState } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// const slides = [
//   { img: "/Webstories.png", title: "Landmark Study Finds Clopidogrel May Be More Effective and Safer Than Aspirin in Preventing Heart Attacks and Strokes, Potentially Changing CAD Treatment Worldwide", desc: "Click to read the full story" },
//   { img: "/Webstories.png", title: "Health Research Update", desc: "Latest global development" },
//   { img: "/Webstories.png", title: "Clinical Trial Result", desc: "Breakthrough science" },
//   { img: "/Webstories.png", title: "New Drug Analysis", desc: "Safer and more effective" },
//   { img: "/Webstories.png", title: "Global Pharma News", desc: "What you need to know" },
// ];

// export default function WebStoriesCarousel() {
//   // Mobile carousel
//   const [mobileEmblaRef, mobileEmblaApi] = useEmblaCarousel({
//     loop: true,
//     align: "center",
//     skipSnaps: false,
//   });

//   // Desktop carousel
//   const [desktopEmblaRef, desktopEmblaApi] = useEmblaCarousel({
//     loop: true,
//     align: "center",
//     skipSnaps: false,
//   });

//   const [mobileSelectedIndex, setMobileSelectedIndex] = useState(0);
//   const [desktopSelectedIndex, setDesktopSelectedIndex] = useState(0);
//   const [mobileScrollSnaps, setMobileScrollSnaps] = useState<number[]>([]);
//   const [desktopScrollSnaps, setDesktopScrollSnaps] = useState<number[]>([]);

//   // Mobile callbacks
//   const onMobileSelect = useCallback(() => {
//     if (!mobileEmblaApi) return;
//     setMobileSelectedIndex(mobileEmblaApi.selectedScrollSnap());
//   }, [mobileEmblaApi]);

//   const scrollPrevMobile = useCallback(() => {
//     if (mobileEmblaApi) mobileEmblaApi.scrollPrev();
//   }, [mobileEmblaApi]);

//   const scrollNextMobile = useCallback(() => {
//     if (mobileEmblaApi) mobileEmblaApi.scrollNext();
//   }, [mobileEmblaApi]);

//   const scrollToMobile = useCallback(
//     (index: number) => {
//       if (mobileEmblaApi) mobileEmblaApi.scrollTo(index);
//     },
//     [mobileEmblaApi]
//   );

//   // Desktop callbacks
//   const onDesktopSelect = useCallback(() => {
//     if (!desktopEmblaApi) return;
//     setDesktopSelectedIndex(desktopEmblaApi.selectedScrollSnap());
//   }, [desktopEmblaApi]);

//   const scrollPrevDesktop = useCallback(() => {
//     if (desktopEmblaApi) desktopEmblaApi.scrollPrev();
//   }, [desktopEmblaApi]);

//   const scrollNextDesktop = useCallback(() => {
//     if (desktopEmblaApi) desktopEmblaApi.scrollNext();
//   }, [desktopEmblaApi]);

//   const scrollToDesktop = useCallback(
//     (index: number) => {
//       if (desktopEmblaApi) desktopEmblaApi.scrollTo(index);
//     },
//     [desktopEmblaApi]
//   );

//   useEffect(() => {
//     if (!mobileEmblaApi) return;
//     setMobileScrollSnaps(mobileEmblaApi.scrollSnapList());
//     onMobileSelect();
//     mobileEmblaApi.on("select", onMobileSelect);
//     mobileEmblaApi.on("reInit", onMobileSelect);
//   }, [mobileEmblaApi, onMobileSelect]);

//   useEffect(() => {
//     if (!desktopEmblaApi) return;
//     setDesktopScrollSnaps(desktopEmblaApi.scrollSnapList());
//     onDesktopSelect();
//     desktopEmblaApi.on("select", onDesktopSelect);
//     desktopEmblaApi.on("reInit", onDesktopSelect);
//   }, [desktopEmblaApi, onDesktopSelect]);

//   return (
//     <>
//       {/* Mobile & Tablet Layout */}
//       <div className="lg:hidden relative w-full py-4 px-2">
//         <div className="overflow-hidden" ref={mobileEmblaRef}>
//           <div className="flex">
//             {slides.map((slide, index) => {
//               const isActive = mobileSelectedIndex === index;

//               return (
//                 <div
//                   className="relative transition-all duration-500 ease-out cursor-pointer px-1 sm:px-2"
//                   style={{ flex: "0 0 60%", minWidth: 0 }}
//                   key={`mobile-${index}`}
//                   onClick={() => scrollToMobile(index)}
//                 >
//                   <div 
//                     className={`relative rounded-2xl overflow-hidden shadow-xl transition-all duration-500 ${
//                       isActive ? "scale-100 opacity-100" : "scale-90 opacity-40"
//                     }`}
//                   >
//                     {/* IMAGE */}
//                     <img
//                       src={slide.img}
//                       className="w-full h-[350px] sm:h-[350px] md:h-[400px] object-cover"
//                       alt="story"
//                     />

//                     {/* Always visible overlay for active slide */}
//                     {isActive && (
//                       <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/90 via-black/60 to-transparent p-4 pt-16">
//                         <p className="text-white text-xs sm:text-sm leading-snug line-clamp-6">
//                           {slide.title}
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Navigation Arrows - Bottom Center */}
//         <div className="flex justify-center items-center gap-4 mt-4">
//           <button
//             onClick={scrollPrevMobile}
//             className="bg-gray-700 text-white p-2 rounded-full hover:bg-gray-600 transition-all duration-300"
//           >
//             <ChevronLeft size={20} />
//           </button>
//           <button
//             onClick={scrollNextMobile}
//             className="bg-gray-700 text-white p-2 rounded-full hover:bg-gray-600 transition-all duration-300"
//           >
//             <ChevronRight size={20} />
//           </button>
//         </div>
//       </div>

//       {/* Desktop Layout */}
//       <div className="hidden lg:block relative w-full py-6 px-16">
//         {/* Left Arrow */}
//         <button
//           onClick={scrollPrevDesktop}
//           className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-800/90 text-white 
//           p-1 rounded-full hover:bg-gray-700 transition-all duration-300 z-10 hover:scale-110 active:scale-95"
//         >
//           <ChevronLeft size={20} />
//         </button>

//         <div className="overflow-hidden" ref={desktopEmblaRef}>
//           <div className="flex gap-1">
//             {slides.map((slide, index) => {
//               const isActive = desktopSelectedIndex === index;

//               return (
//                 <div
//                   className={`relative transition-all duration-500 ease-out group cursor-pointer
//                   ${isActive ? "scale-100 opacity-100" : "scale-90 opacity-70"}`}
//                   style={{ flex: "0 0 20%" }}
//                   key={`desktop-${index}`}
//                   onClick={() => scrollToDesktop(index)}
//                 >
//                   {/* IMAGE */}
//                   <div className="relative rounded-xl overflow-hidden shadow-lg">
//                     <img
//                       src={slide.img}
//                       className="w-full h-[400px] object-cover"
//                       alt="story"
//                     />

//                     {/* TEXT OVERLAY - appears from bottom on hover */}
//                     <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/90 via-black/70 to-transparent 
//                     translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-6 pt-20">
//                       <h3 className="text-white text-lg font-semibold mb-2">{slide.title}</h3>
//                       <p className="text-white/90 text-sm">{slide.desc}</p>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Right Arrow */}
//         <button
//           onClick={scrollNextDesktop}
//           className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-800/90 text-white 
//           p-1 rounded-full hover:bg-gray-700 transition-all duration-300 z-10 hover:scale-110 active:scale-95"
//         >
//           <ChevronRight size={20} />
//         </button>

//         {/* Pagination Dots */}
//         <div className="flex justify-center gap-2 mt-6">
//           {desktopScrollSnaps.map((_, i) => (
//             <button
//               key={i}
//               onClick={() => scrollToDesktop(i)}
//               className={`h-2 rounded-full transition-all duration-300 hover:scale-110 ${
//                 desktopSelectedIndex === i ? "bg-gray-800 w-8" : "bg-gray-400 w-2"
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }


// "use client";

// import useEmblaCarousel from "embla-carousel-react";
// import { useEffect, useCallback, useState } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// const slides = [
//   { img: "/Webstories.png", title: "Landmark Study Finds Clopidogrel May Be More Effective and Safer Than Aspirin in Preventing Heart Attacks and Strokes, Potentially Changing CAD Treatment Worldwide", desc: "Click to read the full story" },
//   { img: "/Webstories.png", title: "Health Research Update", desc: "Latest global development" },
//   { img: "/Webstories.png", title: "Clinical Trial Result", desc: "Breakthrough science" },
//   { img: "/Webstories.png", title: "New Drug Analysis", desc: "Safer and more effective" },
//   { img: "/Webstories.png", title: "Global Pharma News", desc: "What you need to know" },
// ];

// export default function WebStoriesCarousel() {
//   // Mobile carousel
//   const [mobileEmblaRef, mobileEmblaApi] = useEmblaCarousel({
//     loop: true,
//     align: "center",
//     skipSnaps: false,
//   });

//   // Desktop carousel
//   const [desktopEmblaRef, desktopEmblaApi] = useEmblaCarousel({
//     loop: true,
//     align: "start",
//     skipSnaps: false,
//     slidesToScroll: 1,
//   });

//   const [mobileSelectedIndex, setMobileSelectedIndex] = useState(0);
//   const [desktopSelectedIndex, setDesktopSelectedIndex] = useState(0);
//   const [mobileScrollSnaps, setMobileScrollSnaps] = useState<number[]>([]);
//   const [desktopScrollSnaps, setDesktopScrollSnaps] = useState<number[]>([]);

//   // Mobile callbacks
//   const onMobileSelect = useCallback(() => {
//     if (!mobileEmblaApi) return;
//     setMobileSelectedIndex(mobileEmblaApi.selectedScrollSnap());
//   }, [mobileEmblaApi]);

//   const scrollPrevMobile = useCallback(() => {
//     if (mobileEmblaApi) mobileEmblaApi.scrollPrev();
//   }, [mobileEmblaApi]);

//   const scrollNextMobile = useCallback(() => {
//     if (mobileEmblaApi) mobileEmblaApi.scrollNext();
//   }, [mobileEmblaApi]);

//   const scrollToMobile = useCallback(
//     (index: number) => {
//       if (mobileEmblaApi) mobileEmblaApi.scrollTo(index);
//     },
//     [mobileEmblaApi]
//   );

//   // Desktop callbacks
//   const onDesktopSelect = useCallback(() => {
//     if (!desktopEmblaApi) return;
//     setDesktopSelectedIndex(desktopEmblaApi.selectedScrollSnap());
//   }, [desktopEmblaApi]);

//   const scrollPrevDesktop = useCallback(() => {
//     if (desktopEmblaApi) desktopEmblaApi.scrollPrev();
//   }, [desktopEmblaApi]);

//   const scrollNextDesktop = useCallback(() => {
//     if (desktopEmblaApi) desktopEmblaApi.scrollNext();
//   }, [desktopEmblaApi]);

//   const scrollToDesktop = useCallback(
//     (index: number) => {
//       if (desktopEmblaApi) desktopEmblaApi.scrollTo(index);
//     },
//     [desktopEmblaApi]
//   );

//   useEffect(() => {
//     if (!mobileEmblaApi) return;
//     setMobileScrollSnaps(mobileEmblaApi.scrollSnapList());
//     onMobileSelect();
//     mobileEmblaApi.on("select", onMobileSelect);
//     mobileEmblaApi.on("reInit", onMobileSelect);
//   }, [mobileEmblaApi, onMobileSelect]);

//   useEffect(() => {
//     if (!desktopEmblaApi) return;
//     setDesktopScrollSnaps(desktopEmblaApi.scrollSnapList());
//     onDesktopSelect();
//     desktopEmblaApi.on("select", onDesktopSelect);
//     desktopEmblaApi.on("reInit", onDesktopSelect);
//   }, [desktopEmblaApi, onDesktopSelect]);

//   return (
//     <>
//       {/* Mobile & Tablet Layout */}
//       <div className="lg:hidden relative w-full py-4 px-2">
//         <div className="overflow-hidden" ref={mobileEmblaRef}>
//           <div className="flex">
//             {slides.map((slide, index) => {
//               const isActive = mobileSelectedIndex === index;

//               return (
//                 <div
//                   className="relative transition-all duration-500 ease-out cursor-pointer px-1 sm:px-2"
//                   style={{ flex: "0 0 60%", minWidth: 0 }}
//                   key={`mobile-${index}`}
//                   onClick={() => scrollToMobile(index)}
//                 >
//                   <div 
//                     className={`relative rounded-2xl overflow-hidden shadow-xl transition-all duration-500 ${
//                       isActive ? "scale-100 opacity-100" : "scale-90 opacity-40"
//                     }`}
//                   >
//                     {/* IMAGE */}
//                     <img
//                       src={slide.img}
//                       className="w-full h-[350px] sm:h-[350px] md:h-[400px] object-cover"
//                       alt="story"
//                     />

//                     {/* Always visible overlay for active slide */}
//                     {isActive && (
//                       <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/90 via-black/60 to-transparent p-4 pt-16">
//                         <p className="text-white text-xs sm:text-sm leading-snug line-clamp-6">
//                           {slide.title}
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Navigation Arrows - Bottom Center */}
//         <div className="flex justify-center items-center gap-4 mt-4">
//           <button
//             onClick={scrollPrevMobile}
//             className="bg-gray-700 text-white p-2 rounded-full hover:bg-gray-600 transition-all duration-300"
//           >
//             <ChevronLeft size={20} />
//           </button>
//           <button
//             onClick={scrollNextMobile}
//             className="bg-gray-700 text-white p-2 rounded-full hover:bg-gray-600 transition-all duration-300"
//           >
//             <ChevronRight size={20} />
//           </button>
//         </div>
//       </div>

//       {/* Desktop Layout - Grid Style like image */}
//       <div className="hidden lg:block relative w-full py-6 px-16">
//         {/* Left Arrow */}
//         <button
//           onClick={scrollPrevDesktop}
//           className="absolute left-2 top-1/2 -translate-y-1/2 bg-gray-800/90 text-white 
//           p-2 rounded-full hover:bg-gray-700 transition-all duration-300 z-10 hover:scale-110 active:scale-95
//           shadow-lg"
//         >
//           <ChevronLeft size={24} />
//         </button>

//         <div className="overflow-hidden" ref={desktopEmblaRef}>
//           <div className="flex gap-5">
//             {slides.map((slide, index) => {
//               return (
//                 <div
//                   className="relative transition-all duration-500 ease-out group cursor-pointer"
//                   style={{ flex: "0 0 calc(25% - 15px)" }}
//                   key={`desktop-${index}`}
//                   onClick={() => scrollToDesktop(index)}
//                 >
//                   {/* Card Container */}
//                   <div className="bg-linear-to-b from-gray-100 to-gray-200 rounded-3xl overflow-hidden 
//                     shadow-md hover:shadow-2xl transition-all duration-500 
//                     hover:-translate-y-2 hover:scale-[1.02]
//                     border border-gray-200/50">

//                     {/* Image Container */}
//                     <div className="relative h-[300px] overflow-hidden">
//                       <img
//                         src={slide.img}
//                         className="w-full h-full object-cover transition-transform duration-500 
//                         group-hover:scale-105"
//                         alt="story"
//                       />
//                       {/* Subtle overlay on hover */}
//                       <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 
//                         transition-all duration-300" />
//                     </div>

//                     {/* Text Content - Bottom Section */}
//                     <div className="p-4 min-h-[120px] flex items-start">
//                       <h3 className="text-gray-800 text-sm font-semibold leading-snug line-clamp-4
//                         group-hover:text-gray-900 transition-colors duration-300">
//                         {slide.title}
//                       </h3>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Right Arrow */}
//         <button
//           onClick={scrollNextDesktop}
//           className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-800/90 text-white 
//           p-2 rounded-full hover:bg-gray-700 transition-all duration-300 z-10 hover:scale-110 active:scale-95
//           shadow-lg"
//         >
//           <ChevronRight size={24} />
//         </button>

//         {/* Pagination Dots */}
//         <div className="flex justify-center gap-2 mt-6">
//           {desktopScrollSnaps.map((_, i) => (
//             <button
//               key={i}
//               onClick={() => scrollToDesktop(i)}
//               className={`h-2 rounded-full transition-all duration-300 hover:scale-110 ${
//                 desktopSelectedIndex === i ? "bg-gray-800 w-8" : "bg-gray-400 w-2"
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }



// "use client";

// import useEmblaCarousel from "embla-carousel-react";
// import { useEffect, useCallback, useState } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import Image from "next/image";

// const slides = [
//   {
//     img: "/ACC-2.png",
//     title:
//       "Rs 7,043 Crore Pharma Commitments: CM Mohan Charan Majhi Leads Odisha Investors’ Meet In Hyderabad",
//   },
//   {
//     img: "/Webstories.png",
//     title:
//       "Landmark Study Finds Clopidogrel May Be More Effective and Safer Than Aspirin",
//   },
//   {
//     img: "/Webstories.png",
//     title:
//       "New Clinical Trial Results Signal Major Shift in Cardiovascular Treatment",
//   },
//   {
//     img: "/Webstories.png",
//     title:
//       "Global Pharma Leaders Announce Expansion Plans Across Emerging Markets",
//   },
//   {
//     img: "/Webstories.png",
//     title:
//       "Healthcare Innovation Sees Record Investment in Q4 Across Asia-Pacific",
//   },
// ];

// export default function WebStoriesCarousel() {
//   /* ---------------- MOBILE CAROUSEL ---------------- */
//   const [mobileEmblaRef, mobileEmblaApi] = useEmblaCarousel({
//     loop: true,
//     align: "center",
//   });

//   /* ---------------- DESKTOP CAROUSEL ---------------- */
//   const [desktopEmblaRef, desktopEmblaApi] = useEmblaCarousel({
//     loop: true,
//     align: "start",
//   });

//   const [mobileIndex, setMobileIndex] = useState(0);
//   const [desktopIndex, setDesktopIndex] = useState(0);
//   const [desktopSnaps, setDesktopSnaps] = useState<number[]>([]);

//   /* ---------------- MOBILE HANDLERS ---------------- */
//   const onMobileSelect = useCallback(() => {
//     if (!mobileEmblaApi) return;
//     setMobileIndex(mobileEmblaApi.selectedScrollSnap());
//   }, [mobileEmblaApi]);

//   const scrollPrevMobile = () => mobileEmblaApi?.scrollPrev();
//   const scrollNextMobile = () => mobileEmblaApi?.scrollNext();

//   /* ---------------- DESKTOP HANDLERS ---------------- */
//   const onDesktopSelect = useCallback(() => {
//     if (!desktopEmblaApi) return;
//     setDesktopIndex(desktopEmblaApi.selectedScrollSnap());
//   }, [desktopEmblaApi]);

//   const scrollPrevDesktop = () => desktopEmblaApi?.scrollPrev();
//   const scrollNextDesktop = () => desktopEmblaApi?.scrollNext();
//   const scrollToDesktop = (i: number) => desktopEmblaApi?.scrollTo(i);

//   /* ---------------- EFFECTS ---------------- */
//   useEffect(() => {
//     if (!mobileEmblaApi) return;
//     onMobileSelect();
//     mobileEmblaApi.on("select", onMobileSelect);
//   }, [mobileEmblaApi, onMobileSelect]);

//   useEffect(() => {
//     if (!desktopEmblaApi) return;
//     setDesktopSnaps(desktopEmblaApi.scrollSnapList());
//     onDesktopSelect();
//     desktopEmblaApi.on("select", onDesktopSelect);
//   }, [desktopEmblaApi, onDesktopSelect]);

//   return (
//     <>
//       {/* ================= MOBILE VIEW ================= */}
//       <div className="lg:hidden relative w-full py-6 px-2">
//         <div className="overflow-hidden" ref={mobileEmblaRef}>
//           <div className="flex">
//             {slides.map((slide, index) => {
//               const isActive = index === mobileIndex;

//               return (
//                 <div
//                   key={index}
//                   className="px-2"
//                   style={{ flex: "0 0 65%" }}
//                 >
//                   <div
//                     className={`transition-all duration-500 ${
//                       isActive ? "scale-100 opacity-100" : "scale-90 opacity-50"
//                     }`}
//                   >
//                     <div className="relative h-[460px] rounded-2xl overflow-hidden shadow-xl">
//                       <img
//                         src={slide.img}
//                         alt="story"
//                         className="w-full h-full object-cover"
//                       />

//                       {/* Gradient */}
//                       <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-transparent" />

//                       {/* Text */}
//                       <div className="absolute bottom-0 p-4">
//                         <p className="text-white text-sm leading-snug line-clamp-5">
//                           {slide.title}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Mobile Arrows */}
//         <div className="flex justify-center gap-4 mt-4">
//           <button
//             onClick={scrollPrevMobile}
//             className="bg-black/70 text-white p-2 rounded-full"
//           >
//             <ChevronLeft size={20} />
//           </button>
//           <button
//             onClick={scrollNextMobile}
//             className="bg-black/70 text-white p-2 rounded-full"
//           >
//             <ChevronRight size={20} />
//           </button>
//         </div>
//       </div>

//       {/* ================= DESKTOP VIEW ================= */}
//       <div className="hidden lg:block relative w-full py-8 px-20">
//         {/* Left Arrow */}
//         <button
//           onClick={scrollPrevDesktop}
//           className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/80 text-white p-3 rounded-full z-10 hover:scale-110 transition"
//         >
//           <ChevronLeft size={24} />
//         </button>

//         <div className="overflow-hidden" ref={desktopEmblaRef}>
//           <div className="flex gap-6">
//             {slides.map((slide, index) => (
//               <div
//                 key={index}
//                 style={{ flex: "0 0 25%" }}
//                 className="cursor-pointer"
//               >
//                 <div className="relative h-[430px] rounded-xl overflow-hidden shadow-lg group hover:shadow-2xl transition-all duration-300">
//                   <img
//                     src={slide.img}
//                     alt="story"
//                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//                   />

//                   {/* Gradient */}
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

//                   {/* Text */}
//                   <div className="absolute bottom-0 p-4">
//                     <h3 className="text-white text-sm font-semibold leading-snug line-clamp-4">
//                       {slide.title}
//                     </h3>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Right Arrow */}
//         <button
//           onClick={scrollNextDesktop}
//           className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/80 text-white p-3 rounded-full z-10 hover:scale-110 transition"
//         >
//           <ChevronRight size={24} />
//         </button>

//         {/* Pagination Dots */}
//         <div className="flex justify-center gap-2 mt-6">
//           {desktopSnaps.map((_, i) => (
//             <button
//               key={i}
//               onClick={() => scrollToDesktop(i)}
//               className={`h-2 rounded-full transition-all ${
//                 desktopIndex === i ? "bg-black w-8" : "bg-gray-400 w-2"
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }



// "use client";

// import Image from "next/image";
// import Link from "next/link";

// const stories = [
//   {
//     img: "/ACC-2.png",
//     title:
//       "Rs 7,043 Crore Pharma Commitments: CM Mohan Charan Majhi Leads Odisha Investors’ Meet In Hyderabad",
//     href: "/stories/odisha-investors-meet",
//   },
//   {
//     img: "/ACC1.png",
//     title:
//       "Landmark Study Finds Clopidogrel May Be More Effective and Safer Than Aspirin",
//     href: "/stories/clopidogrel-study",
//   },
//   {
//     img: "/ACC-2.png",
//     title:
//       "New Clinical Trial Results Signal Major Shift in Cardiovascular Treatment",
//     href: "/stories/clinical-trial-results",
//   },
//   {
//     img: "/ACC1.png",
//     title:
//       "Healthcare Innovation Sees Record Investment in Q4 Across Asia-Pacific",
//     href: "/stories/healthcare-investment-q4",
//   },
// ];

// export default function WebStoriesGrid() {
//   return (
//     <section className="w-full px-6 lg:px-10 py-10">
//       {/* Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         {stories.map((story, index) => (
//           <div
//             key={index}
//             className="group relative h-[440px] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
//           >
//             {/* Image */}
//             <Image
//               src={story.img}
//               alt={story.title}
//               fill
//               className="object-fit transition-transform duration-500 group-hover:scale-100"
//             />

//             {/* Hover Overlay */}
//             <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

//             {/* Content (Hidden until hover) */}
//             <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//               <h3 className="text-white text-sm font-semibold leading-snug line-clamp-4 mb-3" style={{ fontFamily: "var(--font-poppins)" }}
// >
//                 {story.title}
//               </h3>

//               {/* CTA */}
//               <Link
//                 href={story.href}
//                 className="inline-flex items-center justify-center w-full 
//                 bg-white text-black text-xs font-semibold py-2 rounded-md
//                 hover:bg-gray-200 transition"
//               style={{ fontFamily: "var(--font-ibm)" }}
// >
//                 Read More..
//               </Link>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }


// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useState, useEffect, useRef } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// const stories = [
//   {
//     img: "/ACC-2.png",
//     title:
//       "Rs 7,043 Crore Pharma Commitments: CM Mohan Charan Majhi Leads Odisha Investors' Meet In Hyderabad",
//     href: "/stories/odisha-investors-meet",
//   },
//   {
//     img: "/ACC1.png",
//     title:
//       "Landmark Study Finds Clopidogrel May Be More Effective and Safer Than Aspirin",
//     href: "/stories/clopidogrel-study",
//   },
//   {
//     img: "/ACC-2.png",
//     title:
//       "New Clinical Trial Results Signal Major Shift in Cardiovascular Treatment",
//     href: "/stories/clinical-trial-results",
//   },
//   {
//     img: "/ACC1.png",
//     title:
//       "Healthcare Innovation Sees Record Investment in Q4 Across Asia-Pacific",
//     href: "/stories/healthcare-investment-q4",
//   },
// ];

// const StoryCard = ({ story }: { story: typeof stories[0] }) => (
//   <div
//     tabIndex={0}
//     className="group relative h-[420px] rounded-xl overflow-hidden shadow-lg 
//     hover:shadow-2xl transition-all duration-300 focus:outline-none"
//   >
//     <Image src={story.img} alt={story.title} fill className="object-cover" />

//     {/* Overlay */}
//     <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/50 to-transparent 
//     opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300" />

//     {/* Content */}
//     <div className="absolute inset-0 flex flex-col justify-end p-4 
//     opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
//       <h3 className="text-white text-sm font-semibold line-clamp-3 mb-3">
//         {story.title}
//       </h3>
//       <Link
//         href={story.href}
//         className="bg-white text-black text-xs font-semibold py-2 rounded-md text-center hover:bg-gray-200 transition"
//       >
//         Read More
//       </Link>
//     </div>
//   </div>
// );

// export default function WebStoriesGrid() {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [containerWidth, setContainerWidth] = useState(0);
//   const containerRef = useRef<HTMLDivElement>(null);

//   // Mobile-only carousel values
//   const CARD_WIDTH = 280;
//   const GAP = 16;
//   const SLIDE_DISTANCE = CARD_WIDTH + GAP;

//   useEffect(() => {
//     const updateWidth = () => {
//       if (containerRef.current) {
//         setContainerWidth(containerRef.current.offsetWidth);
//       }
//     };
//     updateWidth();
//     window.addEventListener("resize", updateWidth);
//     return () => window.removeEventListener("resize", updateWidth);
//   }, []);

//   const maxIndex = stories.length - 1;

//   const nextSlide = () =>
//     setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));

//   const prevSlide = () =>
//     setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));

//   const translateX =
//     containerWidth / 2 -
//     CARD_WIDTH / 2 -
//     currentIndex * SLIDE_DISTANCE;

//   return (
//     <section className="w-full px-4 sm:px-6 lg:px-10 py-6">

//       {/* ================= DESKTOP GRID (UNCHANGED) ================= */}
//       <div className="hidden lg:grid grid-cols-4 gap-6">
//         {stories.map((story, i) => (
//           <StoryCard key={i} story={story} />
//         ))}
//       </div>

//       {/* ================= MOBILE CAROUSEL ================= */}
//       <div
//         ref={containerRef}
//         className="lg:hidden relative overflow-hidden h-[440px]"
//       >
//         <div
//           className="flex transition-transform duration-500 ease-out"
//           style={{
//             transform: `translateX(${translateX}px)`,
//           }}
//         >
//           {stories.map((story, i) => (
//             <div
//               key={i}
//               className="shrink-0"
//               style={{
//                 width: CARD_WIDTH,
//                 marginRight: GAP,
//               }}
//             >
//               <StoryCard story={story} />
//             </div>
//           ))}
//         </div>

//         {/* Arrows OUTSIDE card */}
//         <button
//           onClick={prevSlide}
//           className="absolute left-0 top-1/2 -translate-y-1/2 
//           w-10 h-10 rounded-full bg-white shadow 
//           flex items-center justify-center z-10"
//         >
//           <FaChevronLeft />
//         </button>

//         <button
//           onClick={nextSlide}
//           className="absolute right-0 top-1/2 -translate-y-1/2 
//           w-10 h-10 rounded-full bg-white shadow 
//           flex items-center justify-center z-10"
//         >
//           <FaChevronRight />
//         </button>
//       </div>

//       {/* Dots (Mobile only) */}
//       <div className="lg:hidden flex justify-center gap-2 mt-6">
//         {stories.map((_, i) => (
//           <button
//             key={i}
//             onClick={() => setCurrentIndex(i)}
//             className={`h-2 rounded-full transition-all ${currentIndex === i
//                 ? "w-8 bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8]"
//                 : "w-2 bg-gray-400"
//               }`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }


// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useState, useEffect } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// const stories = [
//   {
//     img: "/ACC-2.png",
//     title:
//       "Rs 7,043 Crore Pharma Commitments: CM Mohan Charan Majhi Leads Odisha Investors' Meet In Hyderabad",
//     href: "/stories/odisha-investors-meet",
//   },
//   {
//     img: "/ACC1.png",
//     title:
//       "Landmark Study Finds Clopidogrel May Be More Effective and Safer Than Aspirin",
//     href: "/stories/clopidogrel-study",
//   },
//   {
//     img: "/ACC-2.png",
//     title:
//       "New Clinical Trial Results Signal Major Shift in Cardiovascular Treatment",
//     href: "/stories/clinical-trial-results",
//   },
//   {
//     img: "/ACC1.png",
//     title:
//       "Healthcare Innovation Sees Record Investment in Q4 Across Asia-Pacific",
//     href: "/stories/healthcare-investment-q4",
//   },
//   {
//     img: "/ACC-2.png",
//     title:
//       "Global Health Summit Announces New Initiatives for Universal Healthcare Access",
//     href: "/stories/global-health-summit",
//   },
// ];

// const StoryCard = ({ story }: { story: (typeof stories)[0] }) => (
//   <div
//     tabIndex={0}
//     className="group relative h-full rounded-xl overflow-hidden shadow-lg 
//     hover:shadow-2xl transition-all duration-300 focus:outline-none"
//   >
//     <Image src={story.img} alt={story.title} fill className="object-cover" />

//     {/* Overlay */}
//     <div
//       className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent 
//     opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300"
//     />

//     {/* Content */}
//     <div
//       className="absolute inset-0 flex flex-col justify-end p-4 
//     opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300"
//     >
//       <h3 className="text-white text-sm font-semibold line-clamp-3 mb-3">
//         {story.title}
//       </h3>
//       <Link
//         href={story.href}
//         className="bg-white text-black text-xs font-semibold py-2 rounded-md text-center hover:bg-gray-200 transition"
//       >
//         Read More
//       </Link>
//     </div>
//   </div>
// );

// export default function WebStoriesGrid() {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isMobile, setIsMobile] = useState(false);
//   const [isTablet, setIsTablet] = useState(false);

//   useEffect(() => {
//     const checkScreenSize = () => {
//       setIsMobile(window.innerWidth < 640);
//       setIsTablet(window.innerWidth >= 640 && window.innerWidth < 1024);
//     };
//     checkScreenSize();
//     window.addEventListener("resize", checkScreenSize);
//     return () => window.removeEventListener("resize", checkScreenSize);
//   }, []);

//   const nextSlide = () =>
//     setCurrentIndex((prev) => (prev >= stories.length - 1 ? 0 : prev + 1));

//   const prevSlide = () =>
//     setCurrentIndex((prev) => (prev <= 0 ? stories.length - 1 : prev - 1));

//   // Get visible items for 3D carousel (5 items: -2, -1, 0, 1, 2)
//   const getVisibleItems = () => {
//     const items = [];
//     for (let i = -2; i <= 2; i++) {
//       let index = currentIndex + i;
//       if (index < 0) index = stories.length + index;
//       if (index >= stories.length) index = index % stories.length;
//       items.push({ ...stories[index], position: i, originalIndex: index });
//     }
//     return items;
//   };

//   const visibleItems = getVisibleItems();

//   // Get card styles based on position
//   const getCardStyles = (position: number) => {
//     if (isMobile) {
//       switch (position) {
//         case -2:
//           return {
//             transform: "translateX(-85%) scale(0.65)",
//             opacity: 0.3,
//             zIndex: 1,
//           };
//         case -1:
//           return {
//             transform: "translateX(-55%) scale(0.8)",
//             opacity: 0.6,
//             zIndex: 2,
//           };
//         case 0:
//           return {
//             transform: "translateX(0%) scale(1)",
//             opacity: 1,
//             zIndex: 3,
//           };
//         case 1:
//           return {
//             transform: "translateX(55%) scale(0.8)",
//             opacity: 0.6,
//             zIndex: 2,
//           };
//         case 2:
//           return {
//             transform: "translateX(85%) scale(0.65)",
//             opacity: 0.3,
//             zIndex: 1,
//           };
//         default:
//           return {
//             transform: "translateX(0%) scale(0.6)",
//             opacity: 0,
//             zIndex: 0,
//           };
//       }
//     }

//     // Tablet
//     if (isTablet) {
//       switch (position) {
//         case -2:
//           return {
//             transform: "translateX(-120%) scale(0.65)",
//             opacity: 0.4,
//             zIndex: 1,
//           };
//         case -1:
//           return {
//             transform: "translateX(-70%) scale(0.8)",
//             opacity: 0.7,
//             zIndex: 2,
//           };
//         case 0:
//           return {
//             transform: "translateX(0%) scale(1)",
//             opacity: 1,
//             zIndex: 3,
//           };
//         case 1:
//           return {
//             transform: "translateX(70%) scale(0.8)",
//             opacity: 0.7,
//             zIndex: 2,
//           };
//         case 2:
//           return {
//             transform: "translateX(120%) scale(0.65)",
//             opacity: 0.4,
//             zIndex: 1,
//           };
//         default:
//           return {
//             transform: "translateX(0%) scale(0.6)",
//             opacity: 0,
//             zIndex: 0,
//           };
//       }
//     }

//     // Desktop - shouldn't be used but fallback
//     return {
//       transform: "translateX(0%) scale(1)",
//       opacity: 1,
//       zIndex: 1,
//     };
//   };

//   return (
//     <section className="w-full py-6">
//       {/* ================= DESKTOP GRID (UNCHANGED) ================= */}
//       <div className="hidden lg:block px-4 sm:px-6 lg:px-10">
//         <div className="grid grid-cols-4 gap-6">
//           {stories.slice(0, 4).map((story, i) => (
//             <div key={i} className="h-[420px]">
//               <StoryCard story={story} />
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ================= MOBILE/TABLET 3D CAROUSEL ================= */}
//       <div className="lg:hidden">
//         {/* Dark background container */}
//         <div className="bg-[#2D2D2D] py-8 sm:py-10 relative">
//           {/* Carousel Container */}
//           <div className="relative h-[320px] sm:h-[380px] overflow-hidden">
//             {/* Navigation Arrow - Left */}
//             <button
//               onClick={prevSlide}
//               className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 
//                 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 shadow-lg 
//                 flex items-center justify-center
//                 hover:bg-white transition-all duration-200"
//               aria-label="Previous slide"
//             >
//               <FaChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
//             </button>

//             {/* Navigation Arrow - Right */}
//             <button
//               onClick={nextSlide}
//               className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 
//                 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 shadow-lg 
//                 flex items-center justify-center
//                 hover:bg-white transition-all duration-200"
//               aria-label="Next slide"
//             >
//               <FaChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
//             </button>

//             {/* 3D Cards Container */}
//             <div className="absolute inset-0 flex items-center justify-center">
//               {visibleItems.map((item) => {
//                 const styles = getCardStyles(item.position);

//                 return (
//                   <div
//                     key={`${item.originalIndex}-${item.position}`}
//                     className="absolute w-[180px] sm:w-[220px] md:w-[240px] h-[280px] sm:h-[320px] md:h-[350px]"
//                     style={{
//                       transform: styles.transform,
//                       opacity: styles.opacity,
//                       zIndex: styles.zIndex,
//                       transition: "all 400ms cubic-bezier(0.4, 0, 0.2, 1)",
//                     }}
//                   >
//                     <StoryCard story={item} />
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Dots */}
//           <div className="flex justify-center gap-2 mt-6">
//             {stories.map((_, i) => (
//               <button
//                 key={i}
//                 onClick={() => setCurrentIndex(i)}
//                 className={`h-2 rounded-full transition-all duration-300 ${currentIndex === i
//                     ? "w-8 bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8]"
//                     : "w-2 bg-gray-500 hover:bg-gray-400"
//                   }`}
//                 aria-label={`Go to slide ${i + 1}`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const stories = [
  {
    img: "/ACC-2.png",
    title:
      "Rs 7,043 Crore Pharma Commitments: CM Mohan Charan Majhi Leads Odisha Investors' Meet In Hyderabad",
    href: "/stories/odisha-investors-meet",
  },
  {
    img: "/ACC1.png",
    title:
      "Landmark Study Finds Clopidogrel May Be More Effective and Safer Than Aspirin",
    href: "/stories/clopidogrel-study",
  },
  {
    img: "/ACC-2.png",
    title:
      "New Clinical Trial Results Signal Major Shift in Cardiovascular Treatment",
    href: "/stories/clinical-trial-results",
  },
  {
    img: "/ACC1.png",
    title:
      "Healthcare Innovation Sees Record Investment in Q4 Across Asia-Pacific",
    href: "/stories/healthcare-investment-q4",
  },
  {
    img: "/ACC-2.png",
    title:
      "Global Health Summit Announces New Initiatives for Universal Healthcare Access",
    href: "/stories/global-health-summit",
  },
];

const StoryCard = ({ story }: { story: (typeof stories)[0] }) => (
  <div
    tabIndex={0}
    className="group relative h-full rounded-none overflow-hidden shadow-lg 
    hover:shadow-2xl transition-all duration-300 focus:outline-none"
  >
    <Image src={story.img} alt={story.title} fill className="" />

    {/* Overlay */}
    <div
      className="absolute inset-0 bg-linear-to-t from-black/70 via-black/50 to-transparent 
    opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300"
    />

    {/* Content */}
    <div
      className="absolute inset-0 flex flex-col justify-end p-3 sm:p-4 lg:p-5
    opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300"
    >
      <h3 className="text-white text-xs sm:text-sm lg:text-base font-semibold line-clamp-3 mb-2 sm:mb-3">
        {story.title}
      </h3>
      <Link
        href={story.href}
        className="bg-white text-black text-[10px] sm:text-xs lg:text-sm font-semibold py-1.5 sm:py-2 rounded-md text-center hover:bg-gray-200 transition"
      >
        Read More
      </Link>
    </div>
  </div>
);

export default function WebStoriesGrid() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [screenSize, setScreenSize] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');

  useEffect(() => {
    const checkScreenSize = () => {
      if (window.innerWidth < 640) {
        setScreenSize('mobile');
      } else if (window.innerWidth < 1024) {
        setScreenSize('tablet');
      } else {
        setScreenSize('desktop');
      }
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev >= stories.length - 1 ? 0 : prev + 1));

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev <= 0 ? stories.length - 1 : prev - 1));

  // Get visible items for 3D carousel (5 items: -2, -1, 0, 1, 2)
  const getVisibleItems = () => {
    const items = [];
    for (let i = -2; i <= 2; i++) {
      let index = currentIndex + i;
      if (index < 0) index = stories.length + index;
      if (index >= stories.length) index = index % stories.length;
      items.push({ ...stories[index], position: i, originalIndex: index });
    }
    return items;
  };

  const visibleItems = getVisibleItems();

  // Get card styles based on position and screen size
  // const getCardStyles = (position: number) => {
  //   // Mobile
  //   if (screenSize === 'mobile') {
  //     switch (position) {
  //       case -2:
  //         return {
  //           transform: "translateX(-85%) scale(0.65)",
  //           opacity: 0.3,
  //           zIndex: 1,
  //         };
  //       case -1:
  //         return {
  //           transform: "translateX(-55%) scale(0.8)",
  //           opacity: 0.6,
  //           zIndex: 2,
  //         };
  //       case 0:
  //         return {
  //           transform: "translateX(0%) scale(1)",
  //           opacity: 1,
  //           zIndex: 3,
  //         };
  //       case 1:
  //         return {
  //           transform: "translateX(55%) scale(0.8)",
  //           opacity: 0.6,
  //           zIndex: 2,
  //         };
  //       case 2:
  //         return {
  //           transform: "translateX(85%) scale(0.65)",
  //           opacity: 0.3,
  //           zIndex: 1,
  //         };
  //       default:
  //         return {
  //           transform: "translateX(0%) scale(0.6)",
  //           opacity: 0,
  //           zIndex: 0,
  //         };
  //     }
  //   }

  //   // Tablet
  //   if (screenSize === 'tablet') {
  //     switch (position) {
  //       case -2:
  //         return {
  //           transform: "translateX(-130%) scale(0.65)",
  //           opacity: 0.4,
  //           zIndex: 1,
  //         };
  //       case -1:
  //         return {
  //           transform: "translateX(-75%) scale(0.8)",
  //           opacity: 0.7,
  //           zIndex: 2,
  //         };
  //       case 0:
  //         return {
  //           transform: "translateX(0%) scale(1)",
  //           opacity: 1,
  //           zIndex: 3,
  //         };
  //       case 1:
  //         return {
  //           transform: "translateX(75%) scale(0.8)",
  //           opacity: 0.7,
  //           zIndex: 2,
  //         };
  //       case 2:
  //         return {
  //           transform: "translateX(130%) scale(0.65)",
  //           opacity: 0.4,
  //           zIndex: 1,
  //         };
  //       default:
  //         return {
  //           transform: "translateX(0%) scale(0.6)",
  //           opacity: 0,
  //           zIndex: 0,
  //         };
  //     }
  //   }

  //   // Desktop - wider spacing for larger screens
  //   switch (position) {
  //     case -2:
  //       return {
  //         transform: "translateX(-175%) scale(0.7)",
  //         opacity: 1,
  //         zIndex: 1,
  //       };
  //     case -1:
  //       return {
  //         transform: "translateX(-95%) scale(0.85)",
  //         opacity: 1,
  //         zIndex: 2,
  //       };
  //     case 0:
  //       return {
  //         transform: "translateX(0%) scale(1)",
  //         opacity: 1,
  //         zIndex: 3,
  //       };
  //     case 1:
  //       return {
  //         transform: "translateX(95%) scale(0.85)",
  //         opacity: 1,
  //         zIndex: 2,
  //       };
  //     case 2:
  //       return {
  //         transform: "translateX(175%) scale(0.7)",
  //         opacity: 1,
  //         zIndex: 1,
  //       };
  //     default:
  //       return {
  //         transform: "translateX(0%) scale(0.6)",
  //         opacity: 0,
  //         zIndex: 0,
  //       };
  //   }
  // };

  // Get card styles based on position and screen size
  const getCardStyles = (position: number) => {
    // Mobile
    if (screenSize === 'mobile') {
      switch (position) {
        case -2:
          return {
            transform: "translateX(-85%) scaleX(0.65) scaleY(0.8)",
            opacity: 0.3,
            zIndex: 1,
          };
        case -1:
          return {
            transform: "translateX(-55%) scaleX(0.8) scaleY(0.9)",
            opacity: 0.6,
            zIndex: 2,
          };
        case 0:
          return {
            transform: "translateX(0%) scale(1)",
            opacity: 1,
            zIndex: 3,
          };
        case 1:
          return {
            transform: "translateX(55%) scaleX(0.8) scaleY(0.9)",
            opacity: 0.6,
            zIndex: 2,
          };
        case 2:
          return {
            transform: "translateX(85%) scaleX(0.65) scaleY(0.8)",
            opacity: 0.3,
            zIndex: 1,
          };
        default:
          return {
            transform: "translateX(0%) scale(0.6)",
            opacity: 0,
            zIndex: 0,
          };
      }
    }

    // Tablet
    if (screenSize === 'tablet') {
      switch (position) {
        case -2:
          return {
            transform: "translateX(-130%) scaleX(0.65) scaleY(0.8)",
            opacity: 0.4,
            zIndex: 1,
          };
        case -1:
          return {
            transform: "translateX(-75%) scaleX(0.8) scaleY(0.9)",
            opacity: 0.7,
            zIndex: 2,
          };
        case 0:
          return {
            transform: "translateX(0%) scale(1)",
            opacity: 1,
            zIndex: 3,
          };
        case 1:
          return {
            transform: "translateX(75%) scaleX(0.8) scaleY(0.9)",
            opacity: 0.7,
            zIndex: 2,
          };
        case 2:
          return {
            transform: "translateX(130%) scaleX(0.65) scaleY(0.8)",
            opacity: 0.4,
            zIndex: 1,
          };
        default:
          return {
            transform: "translateX(0%) scale(0.6)",
            opacity: 0,
            zIndex: 0,
          };
      }
    }

    // Desktop - wider spacing for larger screens
    switch (position) {
      case -2:
        return {
          transform: "translateX(-175%) scaleX(0.7) scaleY(0.85)",
          opacity: 1,
          zIndex: 1,
        };
      case -1:
        return {
          transform: "translateX(-95%) scaleX(0.85) scaleY(0.95)",
          opacity: 1,
          zIndex: 2,
        };
      case 0:
        return {
          transform: "translateX(0%) scale(1)",
          opacity: 1,
          zIndex: 3,
        };
      case 1:
        return {
          transform: "translateX(95%) scaleX(0.85) scaleY(0.95)",
          opacity: 1,
          zIndex: 2,
        };
      case 2:
        return {
          transform: "translateX(175%) scaleX(0.7) scaleY(0.85)",
          opacity: 1,
          zIndex: 1,
        };
      default:
        return {
          transform: "translateX(0%) scale(0.6)",
          opacity: 0,
          zIndex: 0,
        };
    }
  };

  return (
    <section className="w-full py-0">
      {/* Dark background container - Full width for all screens */}
      <div className="relative">
        {/* Carousel Container */}
        <div className="relative h-80 sm:h-[380px] md:h-[420px] lg:h-[400px] xl:h-[480px]">
          {/* Navigation Arrow - Left */}
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-4 md:left-6 lg:left-10 xl:-left-4 top-1/2 -translate-y-1/2 z-20 
              w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 rounded-full bg-black shadow-lg 
              flex items-center justify-center
              hover:bg-white hover:scale-110 transition-all duration-200"
            aria-label="Previous slide"
          >
            <FaChevronLeft className="w-2 h-2 sm:w-3 sm:h-3 lg:w-4 lg:h-4 text-white hover:text-black" />
          </button>

          {/* Navigation Arrow - Right */}
          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-4 md:right-6 lg:right-10 xl:-right-4 top-1/2 -translate-y-1/2 z-20 
              w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 rounded-full bg-black shadow-lg
              flex items-center justify-center
              hover:bg-white hover:scale-110 transition-all duration-200"
            aria-label="Next slide"
          >
            <FaChevronRight className="w-2 h-2 sm:w-3 sm:h-3 lg:w-4 lg:h-4 text-white hover:text-black" />
          </button>

          {/* 3D Cards Container */}
          <div className="absolute inset-0 flex items-center justify-center">
            {visibleItems.map((item) => {
              const styles = getCardStyles(item.position);

              return (
                <div
                  key={`${item.originalIndex}-${item.position}`}
                  className="absolute 
                    w-[180px] h-[280px]
                    sm:w-[220px] sm:h-80
                    md:w-[260px] md:h-[360px]
                    lg:w-[260px] lg:h-[420px]
                    xl:w-[260px] xl:h-[440px]"
                  style={{
                    transform: styles.transform,
                    opacity: styles.opacity,
                    zIndex: styles.zIndex,
                    transition: "all 400ms cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                >
                  <StoryCard story={item} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 sm:gap-2.5 lg:gap-3 mt-6 lg:mt-4">
          {stories.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 lg:h-2.5 rounded-full transition-all duration-300 ${currentIndex === i
                ? "w-8 lg:w-10 bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8]"
                : "w-2 lg:w-2.5 bg-gray-500 hover:bg-gray-400"
                }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}