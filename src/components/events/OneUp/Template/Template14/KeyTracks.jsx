// import React from 'react';

// const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
//     const items = keyTracksData.data;

//     return (
//         <>
//             <section className=" py-4 md:pb-12 overflow-hidden flex flex-col items-center justify-start w-full my-0" style={{ backgroundColor: `${colors.sixthColor}` }}>
//                 <div>
//                     {/* Header Section */}
//                     {keyTracksData.groupHeading && (
//                         <div className="relative w-full flex justify-center items-centerpy-4 sm:py-5 md:py-6 lg:py-8 bg-transparent overflow-hidden">
//                             <div className="flex items-center z-10 px-4">
                               

//                                 <h2
//                                     className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold text-center whitespace-nowrap"
//                                     style={{ fontFamily: "Oswald", color: `${colors.primaryColor}` }}
//                                     dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
//                                 />

                              
//                             </div>
//                         </div>
//                     )}
//                 </div>

//                 {/* Description Section */}
//                 {keyTracksData.description && (
//                     <div className="w-full flex justify-center items-center mb-8 sm:mb-10 lg:mb-12 px-4 sm:px-6 lg:px-8">
//                         <div className="max-w-4xl">
//                             <p
//                                 className="text-gray-800 font-medium text-center text-sm sm:text-base lg:text-lg leading-relaxed"
//                                 dangerouslySetInnerHTML={{
//                                     __html: keyTracksData.description,
//                                 }}
//                             />
//                         </div>
//                     </div>
//                 )}

//                 {/* Key Tracks Button Grid - Using flexbox for center alignment */}
//                 <div className="max-w-6xl mx-auto px-2 sm:px-0 mt-2">
//                     <div className="flex flex-wrap justify-center gap-4 sm:gap-8 lg:gap-12">
//                         {items &&
//                             items.map((item, index) => (
//                                 <button key={index} className="relative group">
//                                     {/* Bottom Shadow Layer */}
//                                     <div
//                                         className="absolute inset-0 rounded-[14px] translate-y-2 -translate-x-1 w-[170px] sm:w-[270px] lg:w-[350px] h-[90px] sm:h-[80px] lg:h-[90px]"
//                                         style={{ backgroundColor: colors.tertiaryColor }}
//                                     />

//                                     {/* Top Button Layer */}
//                                     <div
//                                         className="relative rounded-[14px] flex items-center justify-center px-3 text-center overflow-hidden w-[170px] sm:w-[270px] lg:w-[350px] h-[90px] sm:h-[80px] lg:h-[90px]"
//                                         style={{ backgroundColor: colors.primaryColor }}
//                                     >
//                                         <span
//                                             className="text-white font-medium text-sm sm:text-base lg:text-lg leading-tight"
//                                             style={{ fontFamily: fontFamily.font }}
//                                             dangerouslySetInnerHTML={{ __html: item.notes || item.number }}
//                                         />
//                                     </div>
//                                 </button>
//                             ))}
//                     </div>
//                 </div>
//             </section>
//         </>
//     );
// };

// export default KeyTracks;


'use client';

import React, { useRef, useState, useEffect } from 'react';

const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
    const items = keyTracksData.data;

    const headingRef = useRef(null);
    const descRef = useRef(null);
    const itemRefs = useRef([]);

    const [headingVisible, setHeadingVisible] = useState(false);
    const [descVisible, setDescVisible] = useState(false);
    const [itemsVisible, setItemsVisible] = useState([]);

    useEffect(() => {
        setItemsVisible(new Array(items.length).fill(false));
    }, [items.length]);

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

        const itemObservers = itemRefs.current.map((el, i) => {
            if (!el) return null;
            const obs = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting) {
                    setItemsVisible(prev => {
                        const next = [...prev];
                        next[i] = true;
                        return next;
                    });
                    obs.disconnect();
                }
            }, options);
            obs.observe(el);
            return obs;
        });

        return () => {
            o1?.disconnect();
            o2?.disconnect();
            itemObservers.forEach(o => o?.disconnect());
        };
    }, [itemsVisible.length]);

    const base = 'transition-all duration-700 ease-out';
    const hidden = 'opacity-0 translate-y-12';
    const visible = 'opacity-100 translate-y-0';

    return (
        <>
            <section
                className="py-4 md:pb-12 overflow-hidden flex flex-col items-center justify-start w-full my-0"
                style={{ backgroundColor: `${colors.sixthColor}` }}
            >
                {/* Header Section */}
                {keyTracksData.groupHeading && (
                    <div
                        ref={headingRef}
                        className={`relative w-full flex justify-center items-center py-4 sm:py-5 md:py-6 lg:py-8 bg-transparent overflow-hidden ${base} ${headingVisible ? visible : hidden}`}
                    >
                        <div className="flex items-center z-10 px-4">
                            <h2
                                className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold text-center whitespace-nowrap"
                                style={{ fontFamily: "Oswald", color: `${colors.primaryColor}` }}
                                dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
                            />
                        </div>
                    </div>
                )}

                {/* Description Section */}
                {keyTracksData.description && (
                    <div
                        ref={descRef}
                        className={`w-full flex justify-center items-center mb-8 sm:mb-10 lg:mb-12 px-4 sm:px-6 lg:px-8 ${base} ${descVisible ? visible : hidden}`}
                        style={{ transitionDelay: '100ms' }}
                    >
                        <div className="max-w-4xl">
                            <p
                                className="text-gray-800 font-medium text-center text-sm sm:text-base lg:text-lg leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: keyTracksData.description }}
                            />
                        </div>
                    </div>
                )}

                {/* Key Tracks Button Grid */}
                <div className="max-w-6xl mx-auto px-2 sm:px-0 mt-2">
                    <div className="flex flex-wrap justify-center gap-4 sm:gap-8 lg:gap-12">
                        {items && items.map((item, index) => (
                            <button
                                key={index}
                                ref={el => itemRefs.current[index] = el}
                                className={`relative group ${base} ${itemsVisible[index] ? visible : hidden}`}
                                style={{ transitionDelay: `${index * 60}ms` }}
                            >
                                {/* Bottom Shadow Layer */}
                                <div
                                    className="absolute inset-0 rounded-[14px] translate-y-2 -translate-x-1 w-[170px] sm:w-[270px] lg:w-[350px] h-[90px] sm:h-[80px] lg:h-[90px]"
                                    style={{ backgroundColor: colors.tertiaryColor }}
                                />

                                {/* Top Button Layer */}
                                <div
                                    className="relative rounded-[14px] flex items-center justify-center px-3 text-center overflow-hidden w-[170px] sm:w-[270px] lg:w-[350px] h-[90px] sm:h-[80px] lg:h-[90px]"
                                    style={{ backgroundColor: colors.primaryColor }}
                                >
                                    <span
                                        className="text-white font-medium text-sm sm:text-base lg:text-lg leading-tight"
                                        style={{ fontFamily: fontFamily.font }}
                                        dangerouslySetInnerHTML={{ __html: item.notes || item.number }}
                                    />
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default KeyTracks;