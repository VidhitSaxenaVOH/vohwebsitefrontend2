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




"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useCallback, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { img: "/Webstories.png", title: "Landmark Study Finds Clopidogrel May Be More Effective and Safer Than Aspirin in Preventing Heart Attacks and Strokes, Potentially Changing CAD Treatment Worldwide", desc: "Click to read the full story" },
  { img: "/Webstories.png", title: "Health Research Update", desc: "Latest global development" },
  { img: "/Webstories.png", title: "Clinical Trial Result", desc: "Breakthrough science" },
  { img: "/Webstories.png", title: "New Drug Analysis", desc: "Safer and more effective" },
  { img: "/Webstories.png", title: "Global Pharma News", desc: "What you need to know" },
];

export default function WebStoriesCarousel() {
  // Mobile carousel
  const [mobileEmblaRef, mobileEmblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
  });

  // Desktop carousel
  const [desktopEmblaRef, desktopEmblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
  });

  const [mobileSelectedIndex, setMobileSelectedIndex] = useState(0);
  const [desktopSelectedIndex, setDesktopSelectedIndex] = useState(0);
  const [mobileScrollSnaps, setMobileScrollSnaps] = useState<number[]>([]);
  const [desktopScrollSnaps, setDesktopScrollSnaps] = useState<number[]>([]);

  // Mobile callbacks
  const onMobileSelect = useCallback(() => {
    if (!mobileEmblaApi) return;
    setMobileSelectedIndex(mobileEmblaApi.selectedScrollSnap());
  }, [mobileEmblaApi]);

  const scrollPrevMobile = useCallback(() => {
    if (mobileEmblaApi) mobileEmblaApi.scrollPrev();
  }, [mobileEmblaApi]);

  const scrollNextMobile = useCallback(() => {
    if (mobileEmblaApi) mobileEmblaApi.scrollNext();
  }, [mobileEmblaApi]);

  const scrollToMobile = useCallback(
    (index: number) => {
      if (mobileEmblaApi) mobileEmblaApi.scrollTo(index);
    },
    [mobileEmblaApi]
  );

  // Desktop callbacks
  const onDesktopSelect = useCallback(() => {
    if (!desktopEmblaApi) return;
    setDesktopSelectedIndex(desktopEmblaApi.selectedScrollSnap());
  }, [desktopEmblaApi]);

  const scrollPrevDesktop = useCallback(() => {
    if (desktopEmblaApi) desktopEmblaApi.scrollPrev();
  }, [desktopEmblaApi]);

  const scrollNextDesktop = useCallback(() => {
    if (desktopEmblaApi) desktopEmblaApi.scrollNext();
  }, [desktopEmblaApi]);

  const scrollToDesktop = useCallback(
    (index: number) => {
      if (desktopEmblaApi) desktopEmblaApi.scrollTo(index);
    },
    [desktopEmblaApi]
  );

  useEffect(() => {
    if (!mobileEmblaApi) return;
    setMobileScrollSnaps(mobileEmblaApi.scrollSnapList());
    onMobileSelect();
    mobileEmblaApi.on("select", onMobileSelect);
    mobileEmblaApi.on("reInit", onMobileSelect);
  }, [mobileEmblaApi, onMobileSelect]);

  useEffect(() => {
    if (!desktopEmblaApi) return;
    setDesktopScrollSnaps(desktopEmblaApi.scrollSnapList());
    onDesktopSelect();
    desktopEmblaApi.on("select", onDesktopSelect);
    desktopEmblaApi.on("reInit", onDesktopSelect);
  }, [desktopEmblaApi, onDesktopSelect]);

  return (
    <>
      {/* Mobile & Tablet Layout */}
      <div className="lg:hidden relative w-full py-4 px-2">
        <div className="overflow-hidden" ref={mobileEmblaRef}>
          <div className="flex">
            {slides.map((slide, index) => {
              const isActive = mobileSelectedIndex === index;
              
              return (
                <div
                  className="relative transition-all duration-500 ease-out cursor-pointer px-1 sm:px-2"
                  style={{ flex: "0 0 60%", minWidth: 0 }}
                  key={`mobile-${index}`}
                  onClick={() => scrollToMobile(index)}
                >
                  <div 
                    className={`relative rounded-2xl overflow-hidden shadow-xl transition-all duration-500 ${
                      isActive ? "scale-100 opacity-100" : "scale-90 opacity-40"
                    }`}
                  >
                    {/* IMAGE */}
                    <img
                      src={slide.img}
                      className="w-full h-[350px] sm:h-[350px] md:h-[400px] object-cover"
                      alt="story"
                    />

                    {/* Always visible overlay for active slide */}
                    {isActive && (
                      <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/90 via-black/60 to-transparent p-4 pt-16">
                        <p className="text-white text-xs sm:text-sm leading-snug line-clamp-6">
                          {slide.title}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation Arrows - Bottom Center */}
        <div className="flex justify-center items-center gap-4 mt-4">
          <button
            onClick={scrollPrevMobile}
            className="bg-gray-700 text-white p-2 rounded-full hover:bg-gray-600 transition-all duration-300"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={scrollNextMobile}
            className="bg-gray-700 text-white p-2 rounded-full hover:bg-gray-600 transition-all duration-300"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:block relative w-full py-6 px-16">
        {/* Left Arrow */}
        <button
          onClick={scrollPrevDesktop}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-800/90 text-white 
          p-1 rounded-full hover:bg-gray-700 transition-all duration-300 z-10 hover:scale-110 active:scale-95"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="overflow-hidden" ref={desktopEmblaRef}>
          <div className="flex gap-1">
            {slides.map((slide, index) => {
              const isActive = desktopSelectedIndex === index;
              
              return (
                <div
                  className={`relative transition-all duration-500 ease-out group cursor-pointer
                  ${isActive ? "scale-100 opacity-100" : "scale-90 opacity-70"}`}
                  style={{ flex: "0 0 20%" }}
                  key={`desktop-${index}`}
                  onClick={() => scrollToDesktop(index)}
                >
                  {/* IMAGE */}
                  <div className="relative rounded-xl overflow-hidden shadow-lg">
                    <img
                      src={slide.img}
                      className="w-full h-[400px] object-cover"
                      alt="story"
                    />

                    {/* TEXT OVERLAY - appears from bottom on hover */}
                    <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/90 via-black/70 to-transparent 
                    translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-6 pt-20">
                      <h3 className="text-white text-lg font-semibold mb-2">{slide.title}</h3>
                      <p className="text-white/90 text-sm">{slide.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={scrollNextDesktop}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-800/90 text-white 
          p-1 rounded-full hover:bg-gray-700 transition-all duration-300 z-10 hover:scale-110 active:scale-95"
        >
          <ChevronRight size={20} />
        </button>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {desktopScrollSnaps.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToDesktop(i)}
              className={`h-2 rounded-full transition-all duration-300 hover:scale-110 ${
                desktopSelectedIndex === i ? "bg-gray-800 w-8" : "bg-gray-400 w-2"
              }`}
            />
          ))}
        </div>
      </div>
    </>
  );
}