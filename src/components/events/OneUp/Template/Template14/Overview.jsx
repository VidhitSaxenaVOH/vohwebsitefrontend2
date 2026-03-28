// import React, { useState } from 'react';
// import Image from 'next/image';
// import Overview1 from './Overview1';
// import { IoIosCloseCircle } from 'react-icons/io';

// const Overview = ({ overViewData, colors, fontFamily }) => {
//     const [showModal, setShowModal] = useState(false);

//     const hasImage = overViewData.data[0]?.image;

//     const removeFontFamily = (htmlString) => {
//         return htmlString.replace(/font-family:[^;"]*;?/gi, "");
//     };

    

//     return (
//         <>
//             <section
//                 id="overview"
//                 className="relative overflow-hidden py-4 md:py-8"
//                 style={{ backgroundColor: colors?.sixthColor || '#ffffff' }}
//             >
//                 <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-0">

//                     {/* ============ HEADING ============ */}
//                     <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                         <div className="flex items-center z-10 px-4">
//                             <h2
//                                 className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold text-center whitespace-nowrap"
//                                 style={{ fontFamily: 'Oswald', color: `${colors.primaryColor}` }}
//                                 dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
//                             />
//                         </div>
//                     </div>

//                     {/* ============ CONTENT SECTION (IMAGE + DESCRIPTION) ============ */}
//                     <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 lg:gap-10">

//                         {/* LEFT: IMAGE */}
//                         {hasImage && (
//                             <div className="flex-shrink-0 flex justify-center">
//                                 <div className="relative w-[150px] h-[150px] sm:w-[180px] sm:h-[180px] md:w-[200px] md:h-[200px] lg:w-[350px] lg:h-[350px]">
//                                     <Image
//                                         src={overViewData.data[0]?.image}
//                                         alt="Overview Image"
//                                         fill
//                                         className="object-contain"
//                                     />
//                                 </div>
//                             </div>
//                         )}

//                         {/* RIGHT: DESCRIPTION */}
//                         <div className="flex-1">
//                             <div
//                                 className="text-sm sm:text-base md:text-lg"
//                                 style={{ 
//                                     color: 'Black',
//                                     fontFamily: fontFamily?.font || 'inherit'
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: removeFontFamily(overViewData.description) }}
//                             />
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* ============ MODAL ============ */}
//             {/* {showModal && (
//                 <div
//                     className="overflow-auto bg-white fixed inset-0 z-50 flex items-center justify-center h-[80vh] w-[90vw] top-24 border-2 rounded-md"
//                     style={{ borderColor: colors.primaryColor }}
//                 >
//                     <div className="rounded-lg max-w-6xl mx-auto h-full w-full px-4 sm:px-6 lg:px-10">
//                         <button
//                             className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-10"
//                             onClick={() => setShowModal(false)}
//                         >
//                             <IoIosCloseCircle size={28} />
//                         </button>

//                         <Overview1 overViewData={overViewData} colors={colors} />
//                     </div>
//                 </div>
//             )} */}
//         </>
//     );
// };

// export default Overview;


import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { IoIosCloseCircle } from 'react-icons/io';

const Overview = ({ overViewData, colors, fontFamily }) => {
    const [showModal, setShowModal] = useState(false);
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const imageRef = useRef(null);
    const descRef = useRef(null);

    const hasImage = overViewData.data[0]?.image;

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    useEffect(() => {
        const elements = [
            { ref: headingRef, delay: 0 },
            { ref: imageRef, delay: 100 },
            { ref: descRef, delay: hasImage ? 200 : 100 },
        ];

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const delay = el.dataset.delay || 0;
                        setTimeout(() => {
                            el.classList.add('overview-visible');
                        }, Number(delay));
                        observer.unobserve(el);
                    }
                });
            },
            { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
        );

        elements.forEach(({ ref, delay }) => {
            if (ref.current) {
                ref.current.dataset.delay = delay;
                observer.observe(ref.current);
            }
        });

        return () => observer.disconnect();
    }, [hasImage]);

    return (
        <>
            {/* ========= ANIMATION STYLES ========= */}
            <style>{`
                .overview-fade-up {
                    opacity: 0;
                    transform: translateY(40px);
                    transition: opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1),
                                transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
                }
                .overview-slide-left {
                    opacity: 0;
                    transform: translateX(-60px);
                    transition: opacity 0.95s cubic-bezier(0.22, 1, 0.36, 1),
                                transform 0.95s cubic-bezier(0.22, 1, 0.36, 1);
                }
                .overview-slide-right {
                    opacity: 0;
                    transform: translateX(60px);
                    transition: opacity 0.95s cubic-bezier(0.22, 1, 0.36, 1),
                                transform 0.95s cubic-bezier(0.22, 1, 0.36, 1);
                }
                .overview-visible {
                    opacity: 1 !important;
                    transform: translate(0, 0) !important;
                }

                /* On small screens, always use fade-up regardless of element type */
                @media (max-width: 767px) {
                    .overview-slide-left,
                    .overview-slide-right {
                        transform: translateY(40px);
                        transition: opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1),
                                    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
                    }
                }
            `}</style>

            <section
                id="overview"
                ref={sectionRef}
                className="relative overflow-hidden py-4 md:py-8"
                style={{ backgroundColor: colors?.sixthColor || '#ffffff' }}
            >
                <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-0">

                    {/* ============ HEADING ============ */}
                    <div
                        ref={headingRef}
                        className="overview-fade-up relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden"
                    >
                        <div className="flex items-center z-10 px-4">
                            <h2
                                className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold text-center whitespace-nowrap"
                                style={{ fontFamily: 'Oswald', color: `${colors.primaryColor}` }}
                                dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
                            />
                        </div>
                    </div>

                    {/* ============ CONTENT SECTION (IMAGE + DESCRIPTION) ============ */}
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 lg:gap-10">

                        {/* LEFT: IMAGE — slides in from left on large screens */}
                        {hasImage && (
                            <div
                                ref={imageRef}
                                className="overview-slide-left flex-shrink-0 flex justify-center"
                            >
                                <div className="relative w-[150px] h-[150px] sm:w-[180px] sm:h-[180px] md:w-[200px] md:h-[200px] lg:w-[350px] lg:h-[350px]">
                                    <Image
                                        src={overViewData.data[0]?.image}
                                        alt="Overview Image"
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        )}

                        {/* RIGHT: DESCRIPTION — slides in from right on large screens */}
                        <div
                            ref={descRef}
                            className="overview-slide-right flex-1"
                        >
                            <div
                                className="text-sm sm:text-base md:text-lg"
                                style={{
                                    color: 'Black',
                                    fontFamily: fontFamily?.font || 'inherit'
                                }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(overViewData.description) }}
                            />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Overview;