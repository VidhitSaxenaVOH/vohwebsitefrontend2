// import Image from 'next/image';
// import React from 'react';

// const Miscellaneous = ({ miscellaneous, colors, fontFamily }) => {
//     console.log("miscellaneous data: ", miscellaneous);

//     // Function to handle image/button click
//     const handleClick = (imageUrl) => {
//         if (imageUrl && imageUrl.trim() !== '') {
//             // Open URL in new tab/window
//             window.open(imageUrl, '_blank', 'noopener,noreferrer');
//         }
//         // If no URL is provided, do nothing (no click action)
//     };

//     const removeFontFamily = (htmlString) => {
//         if (!htmlString) return "";
//         return htmlString.replace(/font-family:[^;"]*;?/gi, "");
//     };

//     const hasValidUrl = miscellaneous.imageUrl && miscellaneous.imageUrl.trim() !== '';

//     return (
//         <section 
//             className="w-full py-6 sm:py-10 md:py-12" 
//             style={{ backgroundColor: colors?.sixthColor || '#ffffff' }}
//         >
//             <div className="w-full flex flex-col items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12">
                
//                 {/* Group Heading */}
//                 {miscellaneous.groupHeading && (
//                     <div className="relative w-full flex justify-center items-center bg-transparent overflow-hidden">
//                         <div className="flex items-center z-10 px-2 sm:px-4">

//                             <h2
//                                 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[32px] font-bold text-center leading-tight"
//                                 style={{ 
//                                     fontFamily: "Oswald", 
//                                     color: colors.primaryColor 
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: removeFontFamily(miscellaneous.groupHeading) }}
//                             />

//                         </div>
//                     </div>
//                 )}

//                 {/* Description */}
//                 {miscellaneous.description && (
//                     <div className="w-full sm:w-[90%] md:w-[80%] lg:w-[100%] px-2 sm:px-4">
//                         <p
//                             className="text-sm sm:text-base md:text-lg leading-relaxed text-center font-semibold"
//                             dangerouslySetInnerHTML={{ __html: removeFontFamily(miscellaneous.description) }}
//                             style={{ fontFamily: fontFamily?.font || 'inherit' }}
//                         />
//                     </div>
//                 )}

//                 {/* Conditionally clickable image */}
//                 {miscellaneous.image && (
//                     <div className="w-full">
//                         <Image
//                             width={1500}
//                             height={800}
//                             className={`w-full h-auto object-contain ${hasValidUrl ? 'cursor-pointer' : ''}`}
//                             loading="lazy"
//                             alt="Miscellaneous image"
//                             src={miscellaneous.image}
//                             onClick={() => handleClick(miscellaneous.imageUrl)}
//                             title={hasValidUrl ? 'Click to open link' : ''}
//                         />
//                     </div>
//                 )}

//                 {/* Button - Only visible when URL is present */}
//                 {/* {hasValidUrl && (
//                     <button
//                         onClick={() => handleClick(miscellaneous.imageUrl)}
//                         className="px-4 py-1.5 sm:px-8 sm:py-3 md:px-10 md:py-3.5 lg:px-12 lg:py-3 rounded-full text-white text-[10px] sm:text-sm md:text-base lg:text-lg font-semibold uppercase tracking-normal transition-all duration-300 hover:opacity-90 hover:scale-105 active:scale-95"
//                         style={{
//                             backgroundColor: colors.primaryColor,
//                             fontFamily: fontFamily?.font || 'inherit'
//                         }}
//                     >
//                         Explore The Categories Now
//                     </button>
//                 )} */}
//             </div>
//         </section>
//     );
// };

// export default Miscellaneous;


'use client';

import Image from 'next/image';
import React, { useRef, useState, useEffect } from 'react';

const Miscellaneous = ({ miscellaneous, colors, fontFamily }) => {
    const headingRef = useRef(null);
    const descRef = useRef(null);
    const imageRef = useRef(null);

    const [headingVisible, setHeadingVisible] = useState(false);
    const [descVisible, setDescVisible] = useState(false);
    const [imageVisible, setImageVisible] = useState(false);

    const handleClick = (imageUrl) => {
        if (imageUrl && imageUrl.trim() !== '') {
            window.open(imageUrl, '_blank', 'noopener,noreferrer');
        }
    };

    const removeFontFamily = (htmlString) => {
        if (!htmlString) return "";
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    const hasValidUrl = miscellaneous.imageUrl && miscellaneous.imageUrl.trim() !== '';

    useEffect(() => {
        const options = { threshold: 0.15, rootMargin: '0px 0px -30px 0px' };

        const observe = (ref, onVisible) => {
            if (!ref.current) return null;
            const obs = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting) { onVisible(); obs.disconnect(); }
            }, options);
            obs.observe(ref.current);
            return obs;
        };

        const o1 = observe(headingRef, () => setHeadingVisible(true));
        const o2 = observe(descRef, () => setDescVisible(true));
        const o3 = observe(imageRef, () => setImageVisible(true));

        return () => { o1?.disconnect(); o2?.disconnect(); o3?.disconnect(); };
    }, []);

    const base = 'transition-all duration-700 ease-out';
    const hidden = 'opacity-0 translate-y-12';
    const visible = 'opacity-100 translate-y-0';

    return (
        <section
            className="w-full py-6 sm:py-10 md:py-12"
            style={{ backgroundColor: colors?.sixthColor || '#ffffff' }}
        >
            <div className="w-full flex flex-col items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12">

                {/* Group Heading */}
                {miscellaneous.groupHeading && (
                    <div
                        ref={headingRef}
                        className={`relative w-full flex justify-center items-center bg-transparent overflow-hidden ${base} ${headingVisible ? visible : hidden}`}
                    >
                        <div className="flex items-center z-10 px-2 sm:px-4">
                            <h2
                                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[32px] font-bold text-center leading-tight"
                                style={{ fontFamily: "Oswald", color: colors.primaryColor }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(miscellaneous.groupHeading) }}
                            />
                        </div>
                    </div>
                )}

                {/* Description */}
                {miscellaneous.description && (
                    <div
                        ref={descRef}
                        className={`w-full sm:w-[90%] md:w-[80%] lg:w-[100%] px-2 sm:px-4 ${base} ${descVisible ? visible : hidden}`}
                        style={{ transitionDelay: '100ms' }}
                    >
                        <p
                            className="text-sm sm:text-base md:text-lg leading-relaxed text-center font-semibold"
                            dangerouslySetInnerHTML={{ __html: removeFontFamily(miscellaneous.description) }}
                            style={{ fontFamily: fontFamily?.font || 'inherit' }}
                        />
                    </div>
                )}

                {/* Image */}
                {miscellaneous.image && (
                    <div
                        ref={imageRef}
                        className={`w-full ${base} ${imageVisible ? visible : hidden}`}
                        style={{ transitionDelay: '180ms' }}
                    >
                        <Image
                            width={1500}
                            height={800}
                            className={`w-full h-auto object-contain ${hasValidUrl ? 'cursor-pointer' : ''}`}
                            loading="lazy"
                            alt="Miscellaneous image"
                            src={miscellaneous.image}
                            onClick={() => handleClick(miscellaneous.imageUrl)}
                            title={hasValidUrl ? 'Click to open link' : ''}
                        />
                    </div>
                )}
            </div>
        </section>
    );
};

export default Miscellaneous;