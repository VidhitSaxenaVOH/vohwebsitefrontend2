// import { useEffect, useRef } from "react";


// const FAQ = ({ faq, colors }) => {
//     const faqData = faq.data;

//     const headingRefs = useRef([]);
//     // const descriptionRefs = useRef([]);

//     useEffect(() => {
//         const updateRefsHeight = (refs) => {
//             if (refs.current.length > 0) {
//                 const maxHeight = Math.max(...refs.current.map((ref) => ref.clientHeight));
//                 refs.current.forEach((ref) => {
//                     if (ref) ref.style.height = `${maxHeight}px`;
//                 });
//             }
//         };

//         updateRefsHeight(headingRefs);
//         // updateRefsHeight(descriptionRefs);

//         // const checkDescriptionLength = () => {
//         //     const readMoreState = data.map((item, index) => {
//         //         const descriptionElement = descriptionRefs.current[index];
//         //         return descriptionElement && descriptionElement.scrollHeight > descriptionElement.clientHeight; // Check if the content is overflowing
//         //     });
//         //     setShowReadMore(readMoreState);
//         // };

//         // checkDescriptionLength();
//     }, []);
//     return (
//         <div className="flex flex-col justify-center items-center p-4 sm:p-6">
//             <h2 className="mb-4 sm:mb-8 text-center" dangerouslySetInnerHTML={{ __html: `${faq.groupHeading}` }} />
//             <div className="w-[70%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
//                 <p
//                     dangerouslySetInnerHTML={{
//                         __html: `${faq.description}`,
//                     }}
//                 />
//             </div>
//             <div className={`w-full sm:w-[90%] p-2 sm:p-4`}>
//                 {faqData.map((discussionItem, index) => (
//                     <div key={index} className={`hover:scale-110 transgestion duration-300 ease-in-out rounded-2xl shadow-lg p-4 sm:p-6 m-2 sm:m-4 w-full sm:w-[100%] md:w-[80%] lg:w-[70%] xl:w-[50%] ${index % 2 === 0 ? 'mr-auto md:mr-auto' : 'ml-auto md:ml-auto'}`} style={{
//                         background: index % 2 !== 0 ? `linear-gradient(90deg, ${colors.fourthColor}, ${colors.sixthColor})` : `linear-gradient(90deg, ${colors.sixthColor}, ${colors.fourthColor})`,
//                     }}
//                     >
//                         <p className="flex items-center justify-cente"
//                             ref={(el) => (headingRefs.current[index] = el)}
//                             dangerouslySetInnerHTML={{ __html: discussionItem.answer }} />
//                     </div>
//                 ))}
//             </div>
//         </div>);
// };

// export default FAQ;



// "use client";

// import Image from "next/image";
// import React from "react";

// const FAQ = ({ faq, colors, cardBgImage }) => {
//     const faqData = faq.data;

//     const getGradientId = (index) => `faq-card-${index}`;
//     const defaultBgImage = cardBgImage || "/Category background.png";

//     return (
//         <div
//             className="flex flex-col items-center justify-center pt-0 pb-10 px-5 h-auto"
//             style={{ backgroundColor: colors.sixthColor }}
//         >
//             {/* ================= Group Heading ================= */}
//             <div className="relative w-full flex justify-center items-center py-6 sm:py-8 lg:py-6 mb-10 overflow-hidden">
//                 <h1
//                     className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none whitespace-nowrap hidden sm:block"
//                     style={{
//                         fontFamily: "Dancing Script",
//                         WebkitTextStroke: "1px #ffffff",
//                         color: "transparent",
//                     }}
//                     dangerouslySetInnerHTML={{ __html: faq.groupHeading }}
//                 />
//                 <h2
//                     className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-center bg-clip-text text-transparent py-4"
//                     style={{
//                         fontFamily: "Dancing Script",
//                         backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                         WebkitBackgroundClip: "text",
//                         WebkitTextFillColor: "transparent",
//                     }}
//                     dangerouslySetInnerHTML={{ __html: faq.groupHeading }}
//                 />
//             </div>

//             {/* ================= Description ================= */}
//             {faq.description && (
//                 <div className="max-w-4xl text-center text-white mb-12 px-4">
//                     <p dangerouslySetInnerHTML={{ __html: faq.description }} />
//                 </div>
//             )}

//             {/* ================= FAQ Cards ================= */}
//             <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto mb-20">
//                 {faqData.map((item, index) => (
//                     <div
//                         key={index}
//                         className="w-[85%] sm:w-[calc(50%-22px)] lg:w-[calc(25%-18px)]"
//                     >
//                         <div
//                             className="relative w-full h-[16vh] md:h-[18vh] lg:h-[20vh] flex items-center justify-center group overflow-hidden"
//                             style={{
//                                 borderRadius: "10px",
//                                 transition: "all 0.25s ease-in-out",
//                             }}
//                             onMouseEnter={(e) => {
//                                 e.currentTarget.style.transform = "scale(1.03)";
//                             }}
//                             onMouseLeave={(e) => {
//                                 e.currentTarget.style.transform = "scale(1)";
//                             }}
//                         >
//                             {/* ===== SVG Golden Border ===== */}
//                             <svg
//                                 className="absolute inset-0 w-full h-full z-20 pointer-events-none"
//                                 preserveAspectRatio="none"
//                             >
//                                 <defs>
//                                     <linearGradient
//                                         id={getGradientId(index)}
//                                         x1="0%"
//                                         y1="0%"
//                                         x2="0%"
//                                         y2="100%"
//                                     >
//                                         <stop offset="0%" stopColor="#CE9C08" />
//                                         <stop offset="50%" stopColor={colors.tertiaryColor} stopOpacity="0.4" />
//                                         <stop offset="80%" stopOpacity="0.1" />
//                                         <stop offset="100%" stopOpacity="0" />
//                                     </linearGradient>
//                                 </defs>
//                                 <rect
//                                     x="1.5"
//                                     y="1.5"
//                                     width="calc(100% - 3px)"
//                                     height="calc(100% - 3px)"
//                                     rx="10"
//                                     ry="10"
//                                     fill="none"
//                                     stroke={`url(#${getGradientId(index)})`}
//                                     strokeWidth="2.5"
//                                 />
//                             </svg>

//                             {/* ===== Background Image ===== */}
//                             <div className="absolute inset-[3px] rounded-lg overflow-hidden">
//                                 <Image
//                                     src={item.bgImage || defaultBgImage}
//                                     alt="FAQ Background"
//                                     fill
//                                     className="object-cover"
//                                     sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 25vw"
//                                 />
//                             </div>

//                             {/* ===== Golden Overlay ===== */}
//                             <div
//                                 className="absolute inset-[3px] z-10 rounded-lg"
//                                 style={{
//                                     background: `linear-gradient(to top, ${colors.tertiaryColor}25 0%, ${colors.tertiaryColor}10 25%, transparent 55%)`,
//                                 }}
//                             />

//                             {/* ===== Floating Particles ===== */}
//                             <div className="absolute inset-0 z-10 pointer-events-none">
//                                 {[...Array(6)].map((_, i) => (
//                                     <div
//                                         key={i}
//                                         className="absolute rounded-full"
//                                         style={{
//                                             width: "3px",
//                                             height: "3px",
//                                             backgroundColor: colors.tertiaryColor,
//                                             opacity: 0.5,
//                                             top: `${20 + Math.random() * 60}%`,
//                                             left: `${20 + Math.random() * 60}%`,
//                                             animation: `float ${3 + Math.random() * 2}s infinite ease-in-out`,
//                                         }}
//                                     />
//                                 ))}
//                             </div>

//                             {/* ===== FAQ Text ===== */}
//                             <div className="relative z-20 px-6 text-center">
//                                 <p
//                                     className="text-sm md:text-base lg:text-lg text-white font-semibold"
//                                     style={{ textShadow: "0 2px 4px rgba(0,0,0,0.7)" }}
//                                     dangerouslySetInnerHTML={{ __html: item.answer }}
//                                 />
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>

//             {/* ================= Golden Section Divider ================= */}
//             <div className="flex justify-center w-full pt-2 sm:pt-3">
//                 <div className="w-full max-w-lg">
//                     <svg
//                         width="100%"
//                         height="3"
//                         viewBox="0 0 400 8"
//                         preserveAspectRatio="none"
//                         className="w-full"
//                     >
//                         <defs>
//                             <linearGradient
//                                 id="goldGradientFAQ"
//                                 x1="0%"
//                                 y1="0%"
//                                 x2="100%"
//                                 y2="0%"
//                             >
//                                 <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.1" />
//                                 <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.6" />
//                                 <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
//                                 <stop offset="80%" stopColor="#f59e0b" stopOpacity="0.6" />
//                                 <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
//                             </linearGradient>
//                         </defs>
//                         <ellipse
//                             cx="200"
//                             cy="4"
//                             rx="200"
//                             ry="4"
//                             fill="url(#goldGradientFAQ)"
//                         />
//                     </svg>
//                 </div>
//             </div>

//             {/* ================= Animations ================= */}
//
//         </div>
//     );
// };

// export default FAQ;



"use client";

import Image from "next/image";
import React from "react";

const FAQ = ({ faq, colors}) => {
    const faqData = faq.data;

    const getGradientId = (index) => `faq-card-${index}`;
    const defaultBgImage = "/Category background.png";

    return (
        <div
            className="flex flex-col items-center justify-center pt-0 pb-6 sm:pb-10 px-3 sm:px-5 h-auto"
            style={{ backgroundColor: colors.sixthColor }}
        >
            {/* ================= Group Heading ================= */}
            <div className="relative w-full flex justify-center items-center py-4 sm:py-8 lg:py-6 mb-6 sm:mb-10 overflow-hidden">
                <h1
                    className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none whitespace-nowrap hidden sm:block"
                    style={{
                        fontFamily: "Dancing Script",
                        WebkitTextStroke: "1px #ffffff",
                        color: "transparent",
                    }}
                    dangerouslySetInnerHTML={{ __html: faq.groupHeading }}
                />
                <h2
                    className="text-2xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-center bg-clip-text text-transparent py-2 sm:py-4"
                    style={{
                        fontFamily: "Dancing Script",
                        backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                    }}
                    dangerouslySetInnerHTML={{ __html: faq.groupHeading }}
                />
            </div>

            {/* ================= Description ================= */}
            {faq.description && (
                <div className="max-w-4xl text-center text-white mb-8 sm:mb-12 px-2 sm:px-4">
                    <p 
                        className="text-sm sm:text-base"
                        dangerouslySetInnerHTML={{ __html: faq.description }} 
                    />
                </div>
            )}

            {/* ================= FAQ Cards ================= */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 max-w-6xl mx-auto mb-12 sm:mb-20 w-full px-1 sm:px-0">
                {faqData.map((item, index) => (
                    <div
                        key={index}
                        className="w-full"
                    >
                        <div
                            className="relative w-full h-[14vh] sm:h-[16vh] md:h-[18vh] lg:h-[20vh] flex items-center justify-center group overflow-hidden"
                            style={{
                                borderRadius: "8px",
                                transition: "all 0.25s ease-in-out",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "scale(1.03)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "scale(1)";
                            }}
                        >
                            {/* ===== SVG Golden Border ===== */}
                            <svg
                                className="absolute inset-0 w-full h-full z-20 pointer-events-none"
                                preserveAspectRatio="none"
                            >
                                <defs>
                                    <linearGradient
                                        id={getGradientId(index)}
                                        x1="0%"
                                        y1="0%"
                                        x2="0%"
                                        y2="100%"
                                    >
                                        <stop offset="0%" stopColor="#CE9C08" />
                                        <stop offset="50%" stopColor={colors.tertiaryColor} stopOpacity="0.4" />
                                        <stop offset="80%" stopOpacity="0.1" />
                                        <stop offset="100%" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <rect
                                    x="1.5"
                                    y="1.5"
                                    width="calc(100% - 3px)"
                                    height="calc(100% - 3px)"
                                    rx="8"
                                    ry="8"
                                    fill="none"
                                    stroke={`url(#${getGradientId(index)})`}
                                    strokeWidth="2"
                                />
                            </svg>

                            {/* ===== Background Image ===== */}
                            <div className="absolute inset-[2px] sm:inset-[3px] rounded-md sm:rounded-lg overflow-hidden">
                                <Image
                                    // src={item.bgImage || defaultBgImage}
                                    // src={defaultBgImage}
                                    src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1770123218822%3A0.24170258797145805.png"
                                    alt="FAQ Background"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                                />
                            </div>

                            {/* ===== Golden Overlay ===== */}
                            <div
                                className="absolute inset-[2px] sm:inset-[3px] z-10 rounded-md sm:rounded-lg"
                                style={{
                                    background: `linear-gradient(to top, ${colors.tertiaryColor}25 0%, ${colors.tertiaryColor}10 25%, transparent 55%)`,
                                }}
                            />

                            {/* ===== Floating Particles ===== */}
                            <div className="absolute inset-0 z-10 pointer-events-none hidden sm:block">
                                {[...Array(6)].map((_, i) => (
                                    <div
                                        key={i}
                                        className="absolute rounded-full"
                                        style={{
                                            width: "3px",
                                            height: "3px",
                                            backgroundColor: colors.tertiaryColor,
                                            opacity: 0.5,
                                            top: `${20 + Math.random() * 60}%`,
                                            left: `${20 + Math.random() * 60}%`,
                                            animation: `float ${3 + Math.random() * 2}s infinite ease-in-out`,
                                        }}
                                    />
                                ))}
                            </div>

                            {/* ===== Reduced Floating Particles for Mobile ===== */}
                            <div className="absolute inset-0 z-10 pointer-events-none block sm:hidden">
                                {[...Array(3)].map((_, i) => (
                                    <div
                                        key={i}
                                        className="absolute rounded-full"
                                        style={{
                                            width: "2px",
                                            height: "2px",
                                            backgroundColor: colors.tertiaryColor,
                                            opacity: 0.4,
                                            top: `${25 + Math.random() * 50}%`,
                                            left: `${25 + Math.random() * 50}%`,
                                            animation: `float ${3 + Math.random() * 2}s infinite ease-in-out`,
                                        }}
                                    />
                                ))}
                            </div>

                            {/* ===== FAQ Text ===== */}
                            <div className="relative z-20 px-2 sm:px-6 text-center">
                                <p
                                    className="text-[11px] sm:text-sm md:text-base lg:text-lg text-white font-semibold leading-tight sm:leading-normal"
                                    style={{ textShadow: "0 2px 4px rgba(0,0,0,0.7)" }}
                                    dangerouslySetInnerHTML={{ __html: item.answer }}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* ================= Golden Section Divider ================= */}
            <div className="flex justify-center w-full pt-2 sm:pt-3">
                <div className="w-full max-w-xs sm:max-w-lg">
                    <svg
                        width="100%"
                        height="3"
                        viewBox="0 0 400 8"
                        preserveAspectRatio="none"
                        className="w-full"
                    >
                        <defs>
                            <linearGradient
                                id="goldGradientFAQ"
                                x1="0%"
                                y1="0%"
                                x2="100%"
                                y2="0%"
                            >
                                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.1" />
                                <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.6" />
                                <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
                                <stop offset="80%" stopColor="#f59e0b" stopOpacity="0.6" />
                                <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
                            </linearGradient>
                        </defs>
                        <ellipse
                            cx="200"
                            cy="4"
                            rx="200"
                            ry="4"
                            fill="url(#goldGradientFAQ)"
                        />
                    </svg>
                </div>
            </div>

            {/* ================= Animations ================= */}
        </div>
    );
};

export default FAQ;