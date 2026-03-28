// import React from 'react';

// const Participate = ({ participate, colors, fontFamily }) => {

//     const removeFontFamily = (htmlString) => {
//         if (!htmlString) return "";
//         return htmlString.replace(/font-family:[^;"]*;?/gi, "");
//     };

//     return (
//         <div className="" style={{ backgroundColor: `${colors.sixthColor}` }}>
//             <section className="max-w-7xl mx-auto ">
//                 <div className="w-full text-center">

//                     {/* Group Heading */}
//                     {participate.groupHeading && (
//                         <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-10 bg-transparent overflow-hidden">
//                             <div className="flex items-center z-10 px-4">
//                                 <h2
//                                     className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold text-center whitespace-nowrap"
//                                     style={{ fontFamily: "Oswald", color: `${colors.primaryColor}` }}
//                                     dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
//                                 />
//                             </div>
//                         </div>
//                     )}

//                     {/* Description */}
//                     {participate.description && (
//                         <div className="self-stretch flex flex-row items-center justify-center box-border max-w-5xl mx-auto text-center mb-8">
//                             <div
//                                 className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-center font-normal text-sm sm:text-base md:text-lg"
//                                 style={{ color: colors.fourthColor || '#333', fontFamily: fontFamily.font }}
//                                 dangerouslySetInnerHTML={{ __html: removeFontFamily(participate.description) }}
//                             />
//                         </div>
//                     )}

//                     {/* Outer wrapper centers the inner block horizontally */}
//                     <div className="flex justify-center w-full mx-auto items-center">
//                         <div className="flex flex-wrap justify-center gap-x-6 gap-y-6 md:gap-y-7 max-w-7xl w-full mx-auto">
//                             {participate.data.map((item, index) => (
//                                 <div
//                                     key={index}
//                                     className="flex items-start gap-3 w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
//                                 >
//                                     {/* Bullet dot */}
//                                     <span
//                                         className="mt-2.5 shrink-0 w-2 h-2 rounded-full"
//                                         style={{ backgroundColor: colors.fourthColor || '#e8dcc4'}}
//                                     />

//                                     {/* Text */}
//                                     <div
//                                         className="text-sm sm:text-lg font-medium leading-normal tracking-wide text-left"
//                                         style={{
//                                             color: colors.secondaryColor || '#333',
//                                             fontFamily: fontFamily.font || 'inherit',
//                                         }}
//                                         dangerouslySetInnerHTML={{
//                                             __html: removeFontFamily(item.points || ''),
//                                         }}
//                                     />
//                                 </div>
//                             ))}
//                         </div>
//                     </div>

//                 </div>
//             </section>
//         </div>
//     );
// };

// export default Participate;


'use client';

import React, { useEffect, useRef, useState } from 'react';

const Participate = ({ participate, colors, fontFamily }) => {

    const removeFontFamily = (htmlString) => {
        if (!htmlString) return "";
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    const headingRef = useRef(null);
    const descRef = useRef(null);
    const itemRefs = useRef([]);

    const [headingVisible, setHeadingVisible] = useState(false);
    const [descVisible, setDescVisible] = useState(false);
    const [itemsVisible, setItemsVisible] = useState([]);

    useEffect(() => {
        setItemsVisible(new Array(participate.data.length).fill(false));
    }, [participate.data.length]);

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

    const fromBottom = 'transition-all duration-700 ease-out';
    const hidden = 'opacity-0 translate-y-12';
    const visible = 'opacity-100 translate-y-0';

    return (
        <div style={{ backgroundColor: `${colors.sixthColor}` }}>
            <section className="max-w-7xl mx-auto">
                <div className="w-full text-center">

                    {/* Group Heading */}
                    {participate.groupHeading && (
                        <div
                            ref={headingRef}
                            className={`relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-10 bg-transparent overflow-hidden ${fromBottom} ${headingVisible ? visible : hidden}`}
                        >
                            <div className="flex items-center z-10 px-4">
                                <h2
                                    className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold text-center whitespace-nowrap"
                                    style={{ fontFamily: "Oswald", color: `${colors.primaryColor}` }}
                                    dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    {participate.description && (
                        <div
                            ref={descRef}
                            className={`self-stretch flex flex-row items-center justify-center box-border max-w-5xl mx-auto text-center mb-8 ${fromBottom} ${descVisible ? visible : hidden}`}
                            style={{ transitionDelay: '100ms' }}
                        >
                            <div
                                className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-center font-normal text-sm sm:text-base md:text-lg"
                                style={{ color: colors.fourthColor || '#333', fontFamily: fontFamily.font }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(participate.description) }}
                            />
                        </div>
                    )}

                    {/* Items Grid */}
                    <div className="flex justify-center w-full mx-auto items-center">
                        <div className="flex flex-wrap justify-center gap-x-6 gap-y-6 md:gap-y-7 max-w-7xl w-full mx-auto">
                            {participate.data.map((item, index) => (
                                <div
                                    key={index}
                                    ref={el => itemRefs.current[index] = el}
                                    className={`flex items-start gap-3 w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] ${fromBottom} ${itemsVisible[index] ? visible : hidden}`}
                                    style={{ transitionDelay: `${index * 60}ms` }}
                                >
                                    {/* Bullet dot */}
                                    <span
                                        className="mt-2.5 shrink-0 w-2 h-2 rounded-full"
                                        style={{ backgroundColor: colors.fourthColor || '#e8dcc4' }}
                                    />

                                    {/* Text */}
                                    <div
                                        className="text-sm sm:text-lg font-medium leading-normal tracking-wide text-left"
                                        style={{
                                            color: colors.secondaryColor || '#333',
                                            fontFamily: fontFamily.font || 'inherit',
                                        }}
                                        dangerouslySetInnerHTML={{
                                            __html: removeFontFamily(item.points || ''),
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
};

export default Participate;