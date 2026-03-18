// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useState, useEffect } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// interface WebStory {
//   id: number;
//   title: string;
//   image: string;
//   ctaUrl: string;
//   ctaText: string;
// }

// interface WebStoriesCarouselProps {
//   stories: WebStory[];
// }

// const StoryCard = ({ story }: { story: WebStory }) => (
//   <div
//     tabIndex={0}
//     className="group relative h-full rounded-none overflow-hidden shadow-lg 
//     hover:shadow-2xl transition-all duration-300 focus:outline-none bg-gray-800"
//   >
//     {/* Image */}
//     {story.image ? (
//       <Image 
//         src={story.image} 
//         alt={story.title} 
//         fill 
//         className="object-cover"
//         unoptimized={story.image.startsWith('http')}
//         onError={(e) => {
//           // Fallback to placeholder on error
//           const target = e.target as HTMLImageElement;
//           target.style.display = 'none';
//         }}
//       />
//     ) : (
//       <div className="absolute inset-0 bg-gray-700 flex items-center justify-center">
//         <span className="text-gray-400 text-sm">No Image</span>
//       </div>
//     )}

//     {/* Overlay */}
//     <div
//       className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent 
//     opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300"
//     />

//     {/* Content */}
//     <div
//       className="absolute inset-0 flex flex-col justify-end p-3 sm:p-4 lg:p-5
//     opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300"
//     >
//       <h3 className="text-white text-xs sm:text-sm lg:text-base font-semibold line-clamp-3 mb-2 sm:mb-3">
//         {story.title}
//       </h3>
      
//       {/* CTA Button or Disabled Button */}
//       {story.ctaUrl && story.ctaUrl !== '#' ? (
//         <Link
//           href={story.ctaUrl}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="bg-white text-black text-[10px] sm:text-xs lg:text-sm font-semibold py-1.5 sm:py-2 rounded-md text-center hover:bg-gray-200 transition"
//         >
//           {story.ctaText || 'Read More'}
//         </Link>
//       ) : (
//         <span className="bg-white/50 text-black/50 text-[10px] sm:text-xs lg:text-sm font-semibold py-1.5 sm:py-2 rounded-md text-center cursor-not-allowed">
//           {story.ctaText || 'No Link'}
//         </span>
//       )}
//     </div>
//   </div>
// );

// export default function WebStoriesCarousel({ stories }: WebStoriesCarouselProps) {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [screenSize, setScreenSize] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');

//   useEffect(() => {
//     const checkScreenSize = () => {
//       if (window.innerWidth < 640) {
//         setScreenSize('mobile');
//       } else if (window.innerWidth < 1024) {
//         setScreenSize('tablet');
//       } else {
//         setScreenSize('desktop');
//       }
//     };
//     checkScreenSize();
//     window.addEventListener("resize", checkScreenSize);
//     return () => window.removeEventListener("resize", checkScreenSize);
//   }, []);

//   // Empty state
//   if (!stories || stories.length === 0) {
//     return (
//       <div className="text-center text-white py-12">
//         <p className="text-lg">No web stories available yet.</p>
//       </div>
//     );
//   }

//   const nextSlide = () =>
//     setCurrentIndex((prev) => (prev >= stories.length - 1 ? 0 : prev + 1));

//   const prevSlide = () =>
//     setCurrentIndex((prev) => (prev <= 0 ? stories.length - 1 : prev - 1));

//   // Auto-advance every 4 seconds
//   useEffect(() => {
//     const interval = setInterval(nextSlide, 4000);
//     return () => clearInterval(interval);
//   }, [stories.length]);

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

//   // Get card styles based on position and screen size
//   const getCardStyles = (position: number) => {
//     // Mobile — center card full, ±1 peek from edges, ±2 hidden
//     if (screenSize === 'mobile') {
//       switch (position) {
//         case -2:
//           return {
//             transform: "translateX(-220%) scale(0.5)",
//             opacity: 0,
//             zIndex: 0,
//           };
//         case -1:
//           return {
//             transform: "translateX(-108%) scale(0.88)",
//             opacity: 0.65,
//             zIndex: 1,
//           };
//         case 0:
//           return {
//             transform: "translateX(0%) scale(1)",
//             opacity: 1,
//             zIndex: 3,
//           };
//         case 1:
//           return {
//             transform: "translateX(108%) scale(0.88)",
//             opacity: 0.65,
//             zIndex: 1,
//           };
//         case 2:
//           return {
//             transform: "translateX(220%) scale(0.5)",
//             opacity: 0,
//             zIndex: 0,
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
//     if (screenSize === 'tablet') {
//       switch (position) {
//         case -2:
//           return {
//             transform: "translateX(-130%) scaleX(0.65) scaleY(0.8)",
//             opacity: 0.4,
//             zIndex: 1,
//           };
//         case -1:
//           return {
//             transform: "translateX(-75%) scaleX(0.8) scaleY(0.9)",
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
//             transform: "translateX(75%) scaleX(0.8) scaleY(0.9)",
//             opacity: 0.7,
//             zIndex: 2,
//           };
//         case 2:
//           return {
//             transform: "translateX(130%) scaleX(0.65) scaleY(0.8)",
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

//     // Desktop - wider spacing for larger screens
//     switch (position) {
//       case -2:
//         return {
//           transform: "translateX(-175%) scaleX(0.7) scaleY(0.85)",
//           opacity: 1,
//           zIndex: 1,
//         };
//       case -1:
//         return {
//           transform: "translateX(-95%) scaleX(0.85) scaleY(0.95)",
//           opacity: 1,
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
//           transform: "translateX(95%) scaleX(0.85) scaleY(0.95)",
//           opacity: 1,
//           zIndex: 2,
//         };
//       case 2:
//         return {
//           transform: "translateX(175%) scaleX(0.7) scaleY(0.85)",
//           opacity: 1,
//           zIndex: 1,
//         };
//       default:
//         return {
//           transform: "translateX(0%) scale(0.6)",
//           opacity: 0,
//           zIndex: 0,
//         };
//     }
//   };

//   return (
//     <section className="w-full py-0 overflow-hidden">
//       {/* Dark background container - Full width for all screens */}
//       <div className="relative">
//         {/* Carousel Container */}
//         <div className="relative h-[340px] sm:h-[380px] md:h-[420px] lg:h-[400px] xl:h-[480px]">
//           {/* Navigation Arrow - Left */}
//           <button
//             onClick={prevSlide}
//             className="absolute left-2 sm:left-4 md:left-6 lg:left-10 xl:-left-4 top-1/2 -translate-y-1/2 z-20 
//               w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-black shadow-lg 
//               flex items-center justify-center
//               hover:bg-white hover:scale-110 transition-all duration-200"
//             aria-label="Previous slide"
//           >
//             <FaChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white hover:text-black" />
//           </button>

//           {/* Navigation Arrow - Right */}
//           <button
//             onClick={nextSlide}
//             className="absolute right-2 sm:right-4 md:right-6 lg:right-10 xl:-right-4 top-1/2 -translate-y-1/2 z-20 
//               w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-black shadow-lg
//               flex items-center justify-center
//               hover:bg-white hover:scale-110 transition-all duration-200"
//             aria-label="Next slide"
//           >
//             <FaChevronRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white hover:text-black" />
//           </button>

//           {/* 3D Cards Container */}
//           <div className="absolute inset-0 flex items-center justify-center">
//             {visibleItems.map((item) => {
//               const styles = getCardStyles(item.position);

//               return (
//                 <div
//                   key={`${item.originalIndex}-${item.position}`}
//                   className="absolute
//                     w-[200px] h-[300px]
//                     sm:w-[220px] sm:h-80
//                     md:w-[260px] md:h-[360px]
//                     lg:w-[260px] lg:h-[420px]
//                     xl:w-[260px] xl:h-[440px]"
//                   style={{
//                     transform: styles.transform,
//                     opacity: styles.opacity,
//                     zIndex: styles.zIndex,
//                     transition: "all 400ms cubic-bezier(0.4, 0, 0.2, 1)",
//                   }}
//                 >
//                   <StoryCard story={item} />
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Dots */}
//         <div className="flex justify-center gap-2 sm:gap-2.5 lg:gap-3 mt-6 lg:mt-4">
//           {stories.map((_, i) => (
//             <button
//               key={i}
//               onClick={() => setCurrentIndex(i)}
//               className={`h-2 lg:h-2.5 rounded-full transition-all duration-300 ${
//                 currentIndex === i
//                   ? "w-8 lg:w-10 bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8]"
//                   : "w-2 lg:w-2.5 bg-gray-500 hover:bg-gray-400"
//               }`}
//               aria-label={`Go to slide ${i + 1}`}
//             />
//           ))}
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

interface WebStory {
  id: number;
  title: string;
  image: string;
  ctaUrl: string;
  ctaText: string;
}

interface WebStoriesCarouselProps {
  stories: WebStory[];
}

const StoryCard = ({ story }: { story: WebStory }) => (
  <div
    tabIndex={0}
    className="group relative h-full rounded-none overflow-hidden shadow-lg 
    hover:shadow-2xl transition-all duration-300 focus:outline-none bg-gray-800"
  >
    {/* Image */}
    {story.image ? (
      <Image 
        src={story.image} 
        alt={story.title} 
        fill 
        className="object-cover"
        unoptimized={story.image.startsWith('http')}
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
        }}
      />
    ) : (
      <div className="absolute inset-0 bg-gray-700 flex items-center justify-center">
        <span className="text-gray-400 text-sm">No Image</span>
      </div>
    )}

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
      
      {story.ctaUrl && story.ctaUrl !== '#' ? (
        <Link
          href={story.ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-black text-[10px] sm:text-xs lg:text-sm font-semibold py-1.5 sm:py-2 rounded-md text-center hover:bg-gray-200 transition"
        >
          {story.ctaText || 'Read More'}
        </Link>
      ) : (
        <span className="bg-white/50 text-black/50 text-[10px] sm:text-xs lg:text-sm font-semibold py-1.5 sm:py-2 rounded-md text-center cursor-not-allowed">
          {story.ctaText || 'No Link'}
        </span>
      )}
    </div>
  </div>
);

export default function WebStoriesCarousel({ stories }: WebStoriesCarouselProps) {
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

  if (!stories || stories.length === 0) {
    return (
      <div className="text-center text-white py-12">
        <p className="text-lg">No web stories available yet.</p>
      </div>
    );
  }

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev >= stories.length - 1 ? 0 : prev + 1));

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev <= 0 ? stories.length - 1 : prev - 1));

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [stories.length]);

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

  const getCardStyles = (position: number) => {
    if (screenSize === 'mobile') {
      switch (position) {
        case -2:
          return { transform: "translateX(-220%) scale(0.5)", opacity: 0, zIndex: 0 };
        case -1:
          return { transform: "translateX(-108%) scale(0.88)", opacity: 0.65, zIndex: 1 };
        case 0:
          return { transform: "translateX(0%) scale(1)", opacity: 1, zIndex: 3 };
        case 1:
          return { transform: "translateX(108%) scale(0.88)", opacity: 0.65, zIndex: 1 };
        case 2:
          return { transform: "translateX(220%) scale(0.5)", opacity: 0, zIndex: 0 };
        default:
          return { transform: "translateX(0%) scale(0.6)", opacity: 0, zIndex: 0 };
      }
    }

    if (screenSize === 'tablet') {
      switch (position) {
        case -2:
          return { transform: "translateX(-130%) scaleX(0.65) scaleY(0.8)", opacity: 0.4, zIndex: 1 };
        case -1:
          return { transform: "translateX(-75%) scaleX(0.8) scaleY(0.9)", opacity: 0.7, zIndex: 2 };
        case 0:
          return { transform: "translateX(0%) scale(1)", opacity: 1, zIndex: 3 };
        case 1:
          return { transform: "translateX(75%) scaleX(0.8) scaleY(0.9)", opacity: 0.7, zIndex: 2 };
        case 2:
          return { transform: "translateX(130%) scaleX(0.65) scaleY(0.8)", opacity: 0.4, zIndex: 1 };
        default:
          return { transform: "translateX(0%) scale(0.6)", opacity: 0, zIndex: 0 };
      }
    }

    switch (position) {
      case -2:
        return { transform: "translateX(-175%) scaleX(0.7) scaleY(0.85)", opacity: 1, zIndex: 1 };
      case -1:
        return { transform: "translateX(-95%) scaleX(0.85) scaleY(0.95)", opacity: 1, zIndex: 2 };
      case 0:
        return { transform: "translateX(0%) scale(1)", opacity: 1, zIndex: 3 };
      case 1:
        return { transform: "translateX(95%) scaleX(0.85) scaleY(0.95)", opacity: 1, zIndex: 2 };
      case 2:
        return { transform: "translateX(175%) scaleX(0.7) scaleY(0.85)", opacity: 1, zIndex: 1 };
      default:
        return { transform: "translateX(0%) scale(0.6)", opacity: 0, zIndex: 0 };
    }
  };

  return (
    <section className="w-full py-0">
      <div className="relative">
        {/* Carousel Container — overflow-visible on xl+ so arrows aren't clipped */}
        <div className="relative overflow-hidden xl:overflow-visible h-[340px] sm:h-[380px] md:h-[420px] lg:h-[400px] xl:h-[480px]">
          {/* Navigation Arrow - Left */}
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-4 md:left-6 lg:left-10 xl:left-4 2xl:left-8 top-1/2 -translate-y-1/2 z-20 
              w-8 h-8 sm:w-10 sm:h-10 lg:w-9 lg:h-9 rounded-full bg-black shadow-lg 
              flex items-center justify-center
               hover:scale-110 transition-all duration-200"
            aria-label="Previous slide"
          >
            <FaChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 lg:w-5 lg:h-5 text-white" />
          </button>

          {/* Navigation Arrow - Right */}
          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-4 md:right-6 lg:right-10 xl:right-4 2xl:right-8 top-1/2 -translate-y-1/2 z-20 
              w-8 h-8 sm:w-10 sm:h-10 lg:w-9 lg:h-9 rounded-full bg-black shadow-lg
              flex items-center justify-center
              hover:scale-110 transition-all duration-200"
            aria-label="Next slide"
          >
            <FaChevronRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-5 lg:h-5 text-white" />
          </button>

          {/* 3D Cards Container */}
          <div className="absolute inset-0 flex items-center justify-center">
            {visibleItems.map((item) => {
              const styles = getCardStyles(item.position);

              return (
                <div
                  key={`${item.originalIndex}-${item.position}`}
                  className="absolute
                    w-[200px] h-[300px]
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
              className={`h-2 lg:h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === i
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