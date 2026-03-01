// import { React, useEffect, useRef } from "react";
// import Link from "next/link";

// const Registration = ({ registerData, colors, fontFamily }) => {
//     const registration = registerData.data;

//     const removeFontFamily = (htmlString) => {
//         if (!htmlString) return "";
//         if (typeof htmlString !== "string") {
//             return String(htmlString);
//         }

//         return htmlString.replace(/font-family:[^;"]*;?/gi, "");
//     };

//     // Function to convert hex to rgba
//     const hexToRgba = (hex, alpha = 0.3) => {
//         if (!hex) return `rgba(0, 0, 0, ${alpha})`;
//         const cleanHex = hex.replace("#", "");
//         const r = parseInt(cleanHex.substring(0, 2), 16);
//         const g = parseInt(cleanHex.substring(2, 4), 16);
//         const b = parseInt(cleanHex.substring(4, 6), 16);
//         return `rgba(${r}, ${g}, ${b}, ${alpha})`;
//     };

//     console.log("registration data: ", registerData)

//     return (
//         <div id="registration" className="relative">
//             <section
//                 className="relative overflow-hidden"
//                 style={{ backgroundColor: `${colors.sixthColor}` }}
//             >
//                 <div className="max-w-6xl mx-auto">
//                     {/* Header */}
//                     <div className="text-center">
//                         {registerData.groupHeading && (
//                             <div className="w-full flex justify-center py-2 sm:py-4 lg:py-6">
//                                 <div className="inline-flex flex-col items-center text-center">
//                                     {/* Heading */}
//                                     <h2
//                                         className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold line-clamp-2 sm:line-clamp-none"
//                                         style={{
//                                             fontFamily: "Oswald",
//                                             color: colors.primaryColor,
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
//                                     />

//                                     {/* Underline */}
//                                     <span
//                                         className="mt-2 sm:mt-3 h-[3px] rounded-full transition-all duration-300"
//                                         style={{
//                                             backgroundColor: colors.secondaryColor,
//                                             width: "60%",
//                                             maxWidth: "140px",
//                                         }}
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

//                     {/* Registration Cards */}
//                     <div className="flex flex-wrap justify-center gap-6 sm:gap-8 max-w-5xl mx-auto px-8 sm:px-6 pb-8">
//                         {registration.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="group rounded-lg p-6 sm:p-8 flex flex-col justify-between items-center text-center
//                                            transition duration-300 hover:scale-105 w-full sm:w-[calc(50%-16px)] lg:w-[calc(33.333%-22px)]"
//                                 style={{
//                                     minHeight: "400px",
//                                     borderRadius: "16px",
//                                     backgroundColor: colors.fourthColor,
//                                     boxShadow: `0 8px 24px ${hexToRgba(colors.tertiaryColor, 0.4)}, 0 4px 12px ${hexToRgba(colors.tertiaryColor, 0.2)}`
//                                 }}
//                                 onMouseEnter={(e) => {
//                                     e.currentTarget.style.transform = "scale(1.05)";
//                                     e.currentTarget.style.boxShadow = `0 12px 32px ${hexToRgba(colors.tertiaryColor, 0.5)}, 0 6px 16px ${hexToRgba(colors.tertiaryColor, 0.3)}`;
//                                 }}
//                                 onMouseLeave={(e) => {
//                                     e.currentTarget.style.transform = "scale(1)";
//                                     e.currentTarget.style.boxShadow = `0 8px 24px ${hexToRgba(colors.tertiaryColor, 0.4)}, 0 4px 12px ${hexToRgba(colors.tertiaryColor, 0.2)}`;
//                                 }}
//                             >
//                                 {/* Title */}
//                                 {item.registrationType && (
//                                     <h3
//                                         className="text-[18px] sm:text-[22px] font-bold mb-3"
//                                         dangerouslySetInnerHTML={{
//                                             __html: removeFontFamily(item.registrationType),
//                                         }}
//                                         style={{ fontFamily: fontFamily.font, color: colors.primaryColor }}
//                                     />
//                                 )}

//                                 {item.registrationFee && (
//                                     <p
//                                         className="text-[18px] sm:text-[22px] leading-relaxed mb-6 max-w-[280px] font-semibold"
//                                         style={{ fontFamily: fontFamily.font, color: "white" }}
//                                     >
//                                         <span className="mr-1">₹</span>
//                                         <span
//                                             dangerouslySetInnerHTML={{
//                                                 __html: removeFontFamily(item.registrationFee),
//                                             }}
//                                         />
//                                     </p>
//                                 )}

//                                 {/* Middle Description */}
//                                 {item.comments && (
//                                     <p
//                                         className="text-sm sm:text-base leading-relaxed mb-4 max-w-[280px]"
//                                         dangerouslySetInnerHTML={{
//                                             __html: removeFontFamily(item.comments),
//                                         }}
//                                         style={{ fontFamily: fontFamily.font }}
//                                     />
//                                 )}

//                                 {item.description && (
//                                     <p
//                                         className="text-sm sm:text-base leading-relaxed mb-4 mt-2 max-w-[280px]"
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
//                                             className="rounded-full px-8 py-2 font-semibold text-sm transition duration-300"
//                                             style={{
//                                                 backgroundColor: colors.tertiaryColor,
//                                                 color: colors.primaryColor
//                                             }}
//                                             onMouseEnter={(e) => {
//                                                 e.target.style.backgroundColor = colors.sixthColor;
//                                                 e.target.style.color = colors.primaryColor;
//                                             }}
//                                             onMouseLeave={(e) => {
//                                                 e.target.style.backgroundColor = colors.tertiaryColor;
//                                                 e.target.style.color = colors.primaryColor;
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


import { React, useEffect, useRef } from "react";
import Link from "next/link";

const Registration = ({ registerData, colors, fontFamily }) => {
    const registration = registerData.data;

    const removeFontFamily = (htmlString) => {
        if (!htmlString) return "";
        if (typeof htmlString !== "string") {
            return String(htmlString);
        }

        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    // Function to convert hex to rgba
    const hexToRgba = (hex, alpha = 0.3) => {
        if (!hex) return `rgba(0, 0, 0, ${alpha})`;
        const cleanHex = hex.replace("#", "");
        const r = parseInt(cleanHex.substring(0, 2), 16);
        const g = parseInt(cleanHex.substring(2, 4), 16);
        const b = parseInt(cleanHex.substring(4, 6), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };

    console.log("registration data: ", registerData)

    return (
        <div id="registration" className="relative">
            <section
                className="relative overflow-hidden"
                style={{ backgroundColor: `${colors.sixthColor}` }}
            >
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="text-center">
                        {registerData.groupHeading && (
                            <div className="w-full flex justify-center py-3 sm:py-4 lg:py-6">
                                <div className="inline-flex flex-col items-center text-center px-4">
                                    {/* Heading */}
                                    <h2
                                        className="text-lg sm:text-2xl md:text-3xl lg:text-[32px] font-bold line-clamp-2 sm:line-clamp-none"
                                        style={{
                                            fontFamily: "Oswald",
                                            color: colors.primaryColor,
                                        }}
                                        dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
                                    />

                                    {/* Underline */}
                                    <span
                                        className="mt-2 sm:mt-3 h-[3px] rounded-full transition-all duration-300"
                                        style={{
                                            backgroundColor: colors.secondaryColor,
                                            width: "60%",
                                            maxWidth: "140px",
                                        }}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Description */}
                        <div className="text-center mb-6 sm:mb-8 lg:mb-10 px-4">
                            <p
                                className="text-base sm:text-xl lg:text-2xl leading-relaxed max-w-3xl mx-auto font-semibold"
                                style={{
                                    color: colors.primaryColor,
                                    fontFamily: fontFamily.font
                                }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(registerData.description) }}
                            />
                        </div>
                    </div>

                    {/* Registration Cards */}
                    <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto px-10 sm:px-6 lg:px-8 pb-6 sm:pb-8">
                        {registration.map((item, index) => (
                            <div
                                key={index}
                                className="group rounded-lg p-4 sm:p-6 lg:p-8 flex flex-col justify-between items-center text-center
                                           transition duration-300 hover:scale-105 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-22px)]"
                                style={{
                                    minHeight: "auto",
                                    borderRadius: "16px",
                                    backgroundColor: colors.fourthColor,
                                    boxShadow: `0 8px 24px ${hexToRgba(colors.tertiaryColor, 0.4)}, 0 4px 12px ${hexToRgba(colors.tertiaryColor, 0.2)}`
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "scale(1.05)";
                                    e.currentTarget.style.boxShadow = `0 12px 32px ${hexToRgba(colors.tertiaryColor, 0.5)}, 0 6px 16px ${hexToRgba(colors.tertiaryColor, 0.3)}`;
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "scale(1)";
                                    e.currentTarget.style.boxShadow = `0 8px 24px ${hexToRgba(colors.tertiaryColor, 0.4)}, 0 4px 12px ${hexToRgba(colors.tertiaryColor, 0.2)}`;
                                }}
                            >
                                {/* Title */}
                                {item.registrationType && (
                                    <h3
                                        className="text-base sm:text-[18px] lg:text-[22px] font-bold mb-2 sm:mb-3"
                                        dangerouslySetInnerHTML={{
                                            __html: removeFontFamily(item.registrationType),
                                        }}
                                        style={{ fontFamily: fontFamily.font, color: colors.primaryColor }}
                                    />
                                )}

                                {item.registrationFee && (
                                    <p
                                        className="text-base sm:text-[18px] lg:text-[22px] leading-relaxed mb-4 sm:mb-6 max-w-[280px] font-semibold"
                                        style={{ fontFamily: fontFamily.font, color: "white" }}
                                    >
                                        <span className="mr-1">₹</span>
                                        <span
                                            dangerouslySetInnerHTML={{
                                                __html: removeFontFamily(item.registrationFee),
                                            }}
                                        />
                                    </p>
                                )}

                                {/* Middle Description */}
                                {item.comments && (
                                    <p
                                        className="text-xs sm:text-sm lg:text-base leading-relaxed mb-3 sm:mb-4 max-w-[280px]"
                                        dangerouslySetInnerHTML={{
                                            __html: removeFontFamily(item.comments),
                                        }}
                                        style={{ fontFamily: fontFamily.font }}
                                    />
                                )}

                                {item.description && (
                                    <p
                                        className="text-xs sm:text-sm lg:text-base leading-relaxed mb-3 sm:mb-4 mt-2 max-w-[280px]"
                                        dangerouslySetInnerHTML={{
                                            __html: removeFontFamily(item.description),
                                        }}
                                        style={{ fontFamily: fontFamily.font, color: colors.fourthColor }}
                                    />
                                )}

                                {/* Button */}
                                {item.saveMySeat && (
                                    <Link href={item.registrationLink} target="_blank" className="mt-auto">
                                        <button
                                            className="rounded-full px-6 sm:px-8 py-2 font-semibold text-xs sm:text-sm transition duration-300"
                                            style={{
                                                backgroundColor: colors.tertiaryColor,
                                                color: colors.primaryColor
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.backgroundColor = colors.sixthColor;
                                                e.target.style.color = colors.primaryColor;
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.backgroundColor = colors.tertiaryColor;
                                                e.target.style.color = colors.primaryColor;
                                            }}
                                            dangerouslySetInnerHTML={{
                                                __html: `${item.saveMySeat}`,
                                            }}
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