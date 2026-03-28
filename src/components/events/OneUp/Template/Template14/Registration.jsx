// import { React, useEffect, useRef } from "react";
// import Link from "next/link";

// const Registration = ({ registerData, colors, fontFamily }) => {
//     const registration = registerData.data;

//     const removeFontFamily = (htmlString) => {
//         return htmlString.replace(/font-family:[^;"]*;?/gi, "");
//     };

//     return (
//         <div id="registration" className="relative">
//             <section
//                 className="relative overflow-hidden py-4 sm:py-5 md:py-6 lg:py-12"
//                 style={{ backgroundColor: `${colors.sixthColor}` }}
//             >
//                 <div className="max-w-7xl mx-auto">
//                     {/* Header */}
//                     <div className="text-center">
//                         {registerData.groupHeading && (
//                             <div className="relative w-full flex justify-center items-center bg-transparent overflow-hidden">
//                                 <div className="flex items-center z-10 px-2 sm:px-4">
//                                     <h2
//                                         className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[32px] font-bold text-center leading-tight"
//                                         style={{
//                                             fontFamily: "Oswald",
//                                             color: colors.primaryColor
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: removeFontFamily(registerData.groupHeading) }}
//                                     />
//                                 </div>
//                             </div>
//                         )}

//                         {/* Description */}
//                         <div className="text-center mb-10 px-4">
//                             <p
//                                 className="text-xl sm:text-2xl leading-relaxed max-w-3xl mx-auto font-semibold"
//                                 style={{
//                                     color: colors.primaryColor,
//                                     fontFamily: fontFamily.font
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: removeFontFamily(registerData.description) }}
//                             />
//                         </div>
//                     </div>

//                     {/* Registration Cards - Flex wrap so single card centers */}
//                     <div className="flex flex-wrap justify-center gap-6 lg:gap-8 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
//                         {registration.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="group rounded-xl p-6 sm:p-8 flex flex-col justify-between items-center text-center
//                                            transition duration-300 hover:scale-105 bg-white"
//                                 style={{
//                                     height: "380px",
//                                     width: "100%",
//                                     maxWidth: "320px",
//                                     borderRadius: "16px",
//                                     backgroundColor: colors.fourthColor,
//                                     boxShadow: `0 6px 20px rgba(${colors.secondaryColor
//                                             ? colors.secondaryColor.replace("#", "")
//                                                 .match(/.{2}/g)
//                                                 .map((x) => parseInt(x, 16))
//                                                 .join(", ")
//                                             : "0, 60, 150"
//                                         }, 0.18)`
//                                 }}
//                                 onMouseEnter={(e) => {
//                                     e.currentTarget.style.transform = "scale(1.05)";
//                                 }}
//                                 onMouseLeave={(e) => {
//                                     e.currentTarget.style.transform = "scale(1)";
//                                 }}
//                             >
//                                 {/* Title */}
//                                 {item.registrationType && (
//                                     <h3
//                                         className="text-[22px] sm:text-[26px] font-bold mb-2"
//                                         dangerouslySetInnerHTML={{
//                                             __html: removeFontFamily(item.registrationType),
//                                         }}
//                                         style={{ fontFamily: fontFamily.font, color: colors.primaryColor }}
//                                     />
//                                 )}

//                                 {item.registrationFee && (
//                                     <p
//                                         className="text-lg sm:text-xl font-semibold mb-2"
//                                         style={{
//                                             fontFamily: fontFamily.font,
//                                             color: colors.secondaryColor,
//                                         }}
//                                     >
//                                         ₹ {item.registrationFee}
//                                     </p>
//                                 )}

//                                 {/* Middle Description */}
//                                 {item.comments && (
//                                     <p
//                                         className="text-sm sm:text-base leading-relaxed mb-3 max-w-[280px]"
//                                         dangerouslySetInnerHTML={{
//                                             __html: removeFontFamily(item.comments),
//                                         }}
//                                         style={{ fontFamily: fontFamily.font }}
//                                     />
//                                 )}

//                                 {item.description && (
//                                     <p
//                                         className="text-base sm:text-lg leading-relaxed mb-6 mt-3 max-w-[280px]"
//                                         dangerouslySetInnerHTML={{
//                                             __html: removeFontFamily(item.description),
//                                         }}
//                                         style={{ fontFamily: fontFamily.font, color: colors.fourthColor }}
//                                     />
//                                 )}

//                                 {/* Button */}
//                                 {item.saveMySeat && (
//                                     <Link href={item.registrationLink} target="_blank" className="mt-auto">
//                                         <button
//                                             className="rounded-full px-8 py-2 text-white font-semibold text-sm transition duration-300"
//                                             style={{
//                                                 backgroundColor: colors.primaryColor || "#007BFF",
//                                             }}
//                                             onMouseEnter={(e) => {
//                                                 e.target.style.backgroundColor = colors.tertiaryColor;
//                                                 e.target.style.color = colors.fourthColor;
//                                             }}
//                                             onMouseLeave={(e) => {
//                                                 e.target.style.backgroundColor = colors.primaryColor;
//                                                 e.target.style.color = "#fff";
//                                             }}
//                                             dangerouslySetInnerHTML={{
//                                                 __html: `${item.saveMySeat}`,
//                                             }}
//                                         />
//                                     </Link>
//                                 )}
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default Registration;


'use client';

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const Registration = ({ registerData, colors, fontFamily }) => {
    const registration = registerData.data;

    const headingRef = useRef(null);
    const descRef = useRef(null);
    const cardRefs = useRef([]);

    const [headingVisible, setHeadingVisible] = useState(false);
    const [descVisible, setDescVisible] = useState(false);
    const [cardsVisible, setCardsVisible] = useState([]);

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    useEffect(() => {
        setCardsVisible(new Array(registration.length).fill(false));
    }, [registration.length]);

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

        const cardObservers = cardRefs.current.map((el, i) => {
            if (!el) return null;
            const obs = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting) {
                    setCardsVisible(prev => {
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
            cardObservers.forEach(o => o?.disconnect());
        };
    }, [cardsVisible.length]);

    const base = 'transition-all duration-700 ease-out';
    const hidden = 'opacity-0 translate-y-12';
    const visible = 'opacity-100 translate-y-0';

    return (
        <div id="registration" className="relative">
            <section
                className="relative overflow-hidden py-4 sm:py-5 md:py-6 lg:py-12"
                style={{ backgroundColor: `${colors.sixthColor}` }}
            >
                <div className="max-w-7xl mx-auto">

                    {/* Header */}
                    <div className="text-center">
                        {registerData.groupHeading && (
                            <div
                                ref={headingRef}
                                className={`relative w-full flex justify-center items-center bg-transparent overflow-hidden ${base} ${headingVisible ? visible : hidden}`}
                            >
                                <div className="flex items-center z-10 px-2 sm:px-4">
                                    <h2
                                        className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[32px] font-bold text-center leading-tight"
                                        style={{ fontFamily: "Oswald", color: colors.primaryColor }}
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(registerData.groupHeading) }}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Description */}
                        <div
                            ref={descRef}
                            className={`text-center mb-10 px-4 ${base} ${descVisible ? visible : hidden}`}
                            style={{ transitionDelay: '100ms' }}
                        >
                            <p
                                className="text-xl sm:text-2xl leading-relaxed max-w-3xl mx-auto font-semibold"
                                style={{ color: colors.primaryColor, fontFamily: fontFamily.font }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(registerData.description) }}
                            />
                        </div>
                    </div>

                    {/* Registration Cards */}
                    <div className="flex flex-wrap justify-center gap-6 lg:gap-8 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
                        {registration.map((item, index) => (
                            <div
                                key={index}
                                ref={el => cardRefs.current[index] = el}
                                className={`group rounded-xl p-6 sm:p-8 flex flex-col justify-between items-center text-center ${base} ${cardsVisible[index] ? visible : hidden}`}
                                style={{
                                    height: "380px",
                                    width: "100%",
                                    maxWidth: "320px",
                                    borderRadius: "16px",
                                    backgroundColor: colors.fourthColor,
                                    transitionDelay: `${index * 100}ms`,
                                    boxShadow: `0 6px 20px rgba(${colors.secondaryColor
                                        ? colors.secondaryColor.replace("#", "")
                                            .match(/.{2}/g)
                                            .map((x) => parseInt(x, 16))
                                            .join(", ")
                                        : "0, 60, 150"
                                    }, 0.18)`
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "scale(1.05)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "scale(1)";
                                }}
                            >
                                {/* Title */}
                                {item.registrationType && (
                                    <h3
                                        className="text-[22px] sm:text-[26px] font-bold mb-2"
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(item.registrationType) }}
                                        style={{ fontFamily: fontFamily.font, color: colors.primaryColor }}
                                    />
                                )}

                                {item.registrationFee && (
                                    <p
                                        className="text-lg sm:text-xl font-semibold mb-2"
                                        style={{ fontFamily: fontFamily.font, color: colors.secondaryColor }}
                                    >
                                        ₹ {item.registrationFee}
                                    </p>
                                )}

                                {/* Middle Description */}
                                {item.comments && (
                                    <p
                                        className="text-sm sm:text-base leading-relaxed mb-3 max-w-[280px]"
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(item.comments) }}
                                        style={{ fontFamily: fontFamily.font }}
                                    />
                                )}

                                {item.description && (
                                    <p
                                        className="text-base sm:text-lg leading-relaxed mb-6 mt-3 max-w-[280px]"
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(item.description) }}
                                        style={{ fontFamily: fontFamily.font, color: colors.fourthColor }}
                                    />
                                )}

                                {/* Button */}
                                {item.saveMySeat && (
                                    <Link href={item.registrationLink} target="_blank" className="mt-auto">
                                        <button
                                            className="rounded-full px-8 py-2 text-white font-semibold text-sm transition duration-300"
                                            style={{ backgroundColor: colors.primaryColor || "#007BFF" }}
                                            onMouseEnter={(e) => {
                                                e.target.style.backgroundColor = colors.tertiaryColor;
                                                e.target.style.color = colors.fourthColor;
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.backgroundColor = colors.primaryColor;
                                                e.target.style.color = "#fff";
                                            }}
                                            dangerouslySetInnerHTML={{ __html: `${item.saveMySeat}` }}
                                        />
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Registration;