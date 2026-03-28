// import React from 'react';
// import Image from 'next/image';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
//     const data = discussionData.data;

//     const removeFontFamily = (htmlString) => {
//         if (!htmlString) return "";
//         return htmlString.replace(/font-family:[^;"]*;?/gi, "");
//     };

//     return (
//         <div className="py-6 sm:py-8 md:py-10 lg:py-14" style={{ backgroundColor: colors?.tertiaryColor }}>
//             <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="w-full flex flex-col md:flex-row items-start gap-2 md:gap-4 lg:gap-6">

//                     {/* LEFT SIDE - Group Heading */}
//                     {discussionData.groupHeading && (
//                         <div className="w-full md:w-[35%] lg:w-[30%] shrink-0">
//                             <h2
//                                 className="text-2xl sm:text-3xl md:text-4xl lg:text-[60px] font-bold tracking-wide"
//                                 style={{
//                                     fontFamily: "Oswald",
//                                     color: colors.primaryColor,
//                                     lineHeight: "1.025"
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: removeFontFamily(discussionData.groupHeading) }}
//                             />
//                         </div>
//                     )}

//                     {/* RIGHT SIDE - Heading & Description */}
//                     <div className="w-full md:w-[65%] lg:w-[70%] flex flex-col gap-4">
//                         {data.map((item, index) => (
//                             <div key={index} className="flex flex-col gap-2">
//                                 {/* Heading */}
//                                 {item.heading && (
//                                     <h3
//                                         className="text-base sm:text-lg md:text-xl font-bold"
//                                         style={{
//                                             color: colors.secondaryColor,
//                                             fontFamily: fontFamily?.font || 'inherit'
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: removeFontFamily(item.heading) }}
//                                     />
//                                 )}

//                                 {/* Description */}
//                                 {item.description && (
//                                     <div
//                                         className="text-sm sm:text-base md:text-lg leading-relaxed"
//                                         style={{
//                                             color: '#000000',
//                                             fontFamily: fontFamily?.font || 'inherit'
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: removeFontFamily(item.description) }}
//                                     />
//                                 )}
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default KeyDiscussionPoints;


// import React from 'react';
// import Image from 'next/image';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
//     const data = discussionData.data;

//     const removeFontFamily = (htmlString) => {
//         if (!htmlString) return "";
//         return htmlString.replace(/font-family:[^;"]*;?/gi, "");
//     };

//     // Get the last item's icon to use as the bottom-left decorative image
//     const bottomImage = data?.findLast?.(item => item.icon)?.icon 
//         ?? data?.slice().reverse().find(item => item.icon)?.icon;

//     return (
//         <div className="relative py-6 sm:py-8 md:py-10 lg:py-14 overflow-hidden" style={{ backgroundColor: colors?.tertiaryColor }}>
//             <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="w-full flex flex-col md:flex-row items-start gap-2 md:gap-4 lg:gap-6">

//                     {/* LEFT SIDE - Group Heading */}
//                     {discussionData.groupHeading && (
//                         <div className="w-full md:w-[35%] lg:w-[30%] shrink-0">
//                             <h2
//                                 className="text-2xl sm:text-3xl md:text-4xl lg:text-[60px] font-bold tracking-wide"
//                                 style={{
//                                     fontFamily: "Oswald",
//                                     color: colors.primaryColor,
//                                     lineHeight: "1.025"
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: removeFontFamily(discussionData.groupHeading) }}
//                             />
//                         </div>
//                     )}

//                     {/* RIGHT SIDE - Heading & Description */}
//                     <div className="w-full md:w-[65%] lg:w-[70%] flex flex-col gap-4">
//                         {data.map((item, index) => (
//                             <div key={index} className="flex flex-col gap-2">
//                                 {/* Heading */}
//                                 {item.heading && (
//                                     <h3
//                                         className="text-base sm:text-lg md:text-xl font-bold"
//                                         style={{
//                                             color: colors.secondaryColor,
//                                             fontFamily: fontFamily?.font || 'inherit'
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: removeFontFamily(item.heading) }}
//                                     />
//                                 )}

//                                 {/* Description */}
//                                 {item.description && (
//                                     <div
//                                         className="text-sm sm:text-base md:text-lg leading-relaxed"
//                                         style={{
//                                             color: '#000000',
//                                             fontFamily: fontFamily?.font || 'inherit'
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: removeFontFamily(item.description) }}
//                                     />
//                                 )}
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* Bottom-left decorative image from item.icon */}
//             {bottomImage && (
//                 <div className="hidden md:block absolute -bottom-10 -left-40 pointer-events-none select-none">
//                     <Image
//                         src={bottomImage}
//                         alt="Decorative"
//                         width={520}
//                         height={520}
//                         className="object-contain"
//                     />
//                 </div>
//             )}
//         </div>
//     );
// };

// export default KeyDiscussionPoints;


'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
    const data = discussionData.data;

    const leftRef = useRef(null);
    const rightRef = useRef(null);
    const [leftVisible, setLeftVisible] = useState(false);
    const [rightVisible, setRightVisible] = useState(false);

    const removeFontFamily = (htmlString) => {
        if (!htmlString) return "";
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    const bottomImage =
        data?.findLast?.(item => item.icon)?.icon ??
        data?.slice().reverse().find(item => item.icon)?.icon;

    useEffect(() => {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px',
        };

        const leftObserver = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setLeftVisible(true);
                leftObserver.disconnect();
            }
        }, observerOptions);

        const rightObserver = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setRightVisible(true);
                rightObserver.disconnect();
            }
        }, observerOptions);

        if (leftRef.current) leftObserver.observe(leftRef.current);
        if (rightRef.current) rightObserver.observe(rightRef.current);

        return () => {
            leftObserver.disconnect();
            rightObserver.disconnect();
        };
    }, []);

    const baseTransition = 'transition-all duration-700 ease-out';

    // Large screens: left slides from left, right slides from right
    // Small screens: both slide from below
    // We apply different initial transforms via inline style and let the
    // visible state override opacity + transform.

    const leftStyle = {
        opacity: leftVisible ? 1 : 0,
        // md+ → translateX(-60px), below md → translateY(50px)
        transform: leftVisible ? 'translate(0, 0)' : undefined,
        transitionDelay: '0ms',
    };

    const rightStyle = {
        opacity: rightVisible ? 1 : 0,
        transform: rightVisible ? 'translate(0, 0)' : undefined,
        transitionDelay: '80ms',
    };

    return (
        <>
            {/*
              Inject keyframe-free animation classes via a <style> tag so we
              don't need a CSS file and stay compatible with Next.js.
              We use CSS custom-property tricks + media queries to handle the
              two different initial transforms.
            */}
            <style>{`
                .kdp-left-hidden {
                    opacity: 0;
                    transform: translateY(50px);
                }
                .kdp-right-hidden {
                    opacity: 0;
                    transform: translateY(50px);
                }
                @media (min-width: 768px) {
                    .kdp-left-hidden {
                        transform: translateX(-70px);
                    }
                    .kdp-right-hidden {
                        transform: translateX(70px);
                    }
                }
                .kdp-visible {
                    opacity: 1 !important;
                    transform: translate(0, 0) !important;
                }
            `}</style>

            <div
                className="relative py-6 sm:py-8 md:py-10 lg:py-14 overflow-hidden"
                style={{ backgroundColor: colors?.tertiaryColor }}
            >
                <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="w-full flex flex-col md:flex-row items-start gap-2 md:gap-4 lg:gap-6">

                        {/* LEFT SIDE - Group Heading */}
                        {discussionData.groupHeading && (
                            <div
                                ref={leftRef}
                                className={`
                                    w-full md:w-[35%] lg:w-[30%] shrink-0
                                    ${baseTransition}
                                    ${leftVisible ? 'kdp-visible' : 'kdp-left-hidden'}
                                `}
                                style={{ transitionDelay: '0ms' }}
                            >
                                <h2
                                    className="text-2xl sm:text-3xl md:text-4xl lg:text-[60px] font-bold tracking-wide"
                                    style={{
                                        fontFamily: 'Oswald',
                                        color: colors.primaryColor,
                                        lineHeight: '1.025',
                                    }}
                                    dangerouslySetInnerHTML={{
                                        __html: removeFontFamily(discussionData.groupHeading),
                                    }}
                                />
                            </div>
                        )}

                        {/* RIGHT SIDE - Heading & Description */}
                        <div
                            ref={rightRef}
                            className={`
                                w-full md:w-[65%] lg:w-[70%] flex flex-col gap-4
                                ${baseTransition}
                                ${rightVisible ? 'kdp-visible' : 'kdp-right-hidden'}
                            `}
                            style={{ transitionDelay: '80ms' }}
                        >
                            {data.map((item, index) => (
                                <div key={index} className="flex flex-col gap-2">
                                    {item.heading && (
                                        <h3
                                            className="text-base sm:text-lg md:text-xl font-bold"
                                            style={{
                                                color: colors.secondaryColor,
                                                fontFamily: fontFamily?.font || 'inherit',
                                            }}
                                            dangerouslySetInnerHTML={{
                                                __html: removeFontFamily(item.heading),
                                            }}
                                        />
                                    )}
                                    {item.description && (
                                        <div
                                            className="text-sm sm:text-base md:text-lg leading-relaxed"
                                            style={{
                                                color: '#000000',
                                                fontFamily: fontFamily?.font || 'inherit',
                                            }}
                                            dangerouslySetInnerHTML={{
                                                __html: removeFontFamily(item.description),
                                            }}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Bottom-left decorative image */}
                {bottomImage && (
                    <div className="hidden md:block absolute -bottom-10 -left-40 pointer-events-none select-none">
                        <Image
                            src={bottomImage}
                            alt="Decorative"
                            width={520}
                            height={520}
                            className="object-contain"
                        />
                    </div>
                )}
            </div>
        </>
    );
};

export default KeyDiscussionPoints;