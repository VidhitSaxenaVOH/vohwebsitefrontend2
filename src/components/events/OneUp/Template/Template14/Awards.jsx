// import React from 'react';

// const Awards = ({ awardsData, colors, fontFamily }) => {
//     const awards = awardsData.data;

//     const removeFontFamily = (htmlString) => {
//         if (!htmlString) return "";
//         return htmlString.replace(/font-family:[^;"]*;?/gi, "");
//     };

//     return (
//         <section 
//             className="w-full py-4 sm:py-5 md:py-6 lg:py-8"
//             style={{ backgroundColor: colors?.sixthColor || '#f5f5dc' }}
//         >
//             <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-6 sm:gap-6 md:gap-6 lg:gap-6">
                
//                 {/* Group Heading */}
//                 {awardsData.groupHeading && (
//                     <div className="relative w-full flex justify-center items-center bg-transparent overflow-hidden">
//                         <div className="flex items-center z-10 px-2 sm:px-4">
//                             {/* Left line */}
                           

//                             <h2
//                                 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[32px] font-bold text-center leading-tight"
//                                 style={{ 
//                                     fontFamily: "Oswald", 
//                                     color: colors.primaryColor 
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: removeFontFamily(awardsData.groupHeading) }}
//                             />

//                             {/* Right line */}
                       
//                         </div>
//                     </div>
//                 )}

//                 {/* Description */}
//                 {awardsData.description && (
//                     <div className="w-full sm:w-[90%] md:w-[80%] lg:w-[70%] px-2 sm:px-4">
//                         <p
//                             className="text-sm sm:text-base md:text-lg leading-relaxed text-center font-semibold"
//                             style={{ 
//                                 color: '#333',
//                                 fontFamily: fontFamily?.font || 'inherit' 
//                             }}
//                             dangerouslySetInnerHTML={{ __html: removeFontFamily(awardsData.description) }}
//                         />
//                     </div>
//                 )}

//                 {/* Cards Flex Container */}
//                 <div className="w-full flex flex-wrap justify-center gap-4 sm:gap-5 md:gap-6 mt-4">
//                     {awards.map((item, index) => (
//                         <div 
//                             key={index} 
//                             className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] p-5 sm:p-6 md:p-7 rounded-2xl transition-all duration-300 hover:shadow-lg text-center"
//                             style={{ 
//                                 backgroundColor: colors?.tertiaryColor || '#e8dcc4',
//                             }}
//                         >
//                             {/* Card Heading */}
//                             {item.organization && (
//                                 <h3
//                                     className="text-base sm:text-lg md:text-lg font-medium mb-0 leading-normal"
//                                     style={{ 
//                                         color: colors.primaryColor,
//                                         fontFamily: fontFamily?.font || 'inherit'
//                                     }}
//                                     dangerouslySetInnerHTML={{ __html: removeFontFamily(item.organization) }}
//                                 />
//                             )}
                            
//                             {/* Card Description */}
//                             {/* {item.categorie && (
//                                 <p
//                                     className="text-sm sm:text-base leading-relaxed"
//                                     style={{ 
//                                         color: colors.tertiaryColor,
//                                         fontFamily: fontFamily?.font || 'inherit'
//                                     }}
//                                     dangerouslySetInnerHTML={{ __html: removeFontFamily(item.categorie) }}
//                                 />
//                             )} */}
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Awards;


'use client';

import React, { useEffect, useRef, useState } from 'react';

const Awards = ({ awardsData, colors, fontFamily }) => {
    const awards = awardsData.data;

    const headingRef = useRef(null);
    const descRef = useRef(null);
    const itemRefs = useRef([]);

    const [headingVisible, setHeadingVisible] = useState(false);
    const [descVisible, setDescVisible] = useState(false);
    const [itemsVisible, setItemsVisible] = useState([]);

    const removeFontFamily = (htmlString) => {
        if (!htmlString) return "";
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    useEffect(() => {
        setItemsVisible(new Array(awards.length).fill(false));
    }, [awards.length]);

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
        <section
            className="w-full py-4 sm:py-5 md:py-6 lg:py-8"
            style={{ backgroundColor: colors?.sixthColor || '#f5f5dc' }}
        >
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-6 sm:gap-6 md:gap-6 lg:gap-6">

                {/* Group Heading */}
                {awardsData.groupHeading && (
                    <div
                        ref={headingRef}
                        className={`relative w-full flex justify-center items-center bg-transparent overflow-hidden ${base} ${headingVisible ? visible : hidden}`}
                    >
                        <div className="flex items-center z-10 px-2 sm:px-4">
                            <h2
                                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[32px] font-bold text-center leading-tight"
                                style={{
                                    fontFamily: "Oswald",
                                    color: colors.primaryColor
                                }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(awardsData.groupHeading) }}
                            />
                        </div>
                    </div>
                )}

                {/* Description */}
                {awardsData.description && (
                    <div
                        ref={descRef}
                        className={`w-full sm:w-[90%] md:w-[80%] lg:w-[70%] px-2 sm:px-4 ${base} ${descVisible ? visible : hidden}`}
                        style={{ transitionDelay: '100ms' }}
                    >
                        <p
                            className="text-sm sm:text-base md:text-lg leading-relaxed text-center font-semibold"
                            style={{
                                color: '#333',
                                fontFamily: fontFamily?.font || 'inherit'
                            }}
                            dangerouslySetInnerHTML={{ __html: removeFontFamily(awardsData.description) }}
                        />
                    </div>
                )}

                {/* Cards Flex Container */}
                <div className="w-full flex flex-wrap justify-center gap-4 sm:gap-5 md:gap-6 mt-4">
                    {awards.map((item, index) => (
                        <div
                            key={index}
                            ref={el => itemRefs.current[index] = el}
                            className={`w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] p-5 sm:p-6 md:p-7 rounded-2xl transition-all duration-300 hover:shadow-lg text-center ${base} ${itemsVisible[index] ? visible : hidden}`}
                            style={{
                                backgroundColor: colors?.tertiaryColor || '#e8dcc4',
                                transitionDelay: `${index * 60}ms`,
                            }}
                        >
                            {/* Card Heading */}
                            {item.organization && (
                                <h3
                                    className="text-base sm:text-lg md:text-lg font-medium mb-0 leading-normal"
                                    style={{
                                        color: colors.primaryColor,
                                        fontFamily: fontFamily?.font || 'inherit'
                                    }}
                                    dangerouslySetInnerHTML={{ __html: removeFontFamily(item.organization) }}
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Awards;