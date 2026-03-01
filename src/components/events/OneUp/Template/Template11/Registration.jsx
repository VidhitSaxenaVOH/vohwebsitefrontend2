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
//                 className="relative overflow-hidden py-2"
//                 style={{ backgroundColor: `${colors.sixthColor}` }}
//             >
//                 <div className="max-w-7xl mx-auto">
//                     {/* Header */}
//                     <div className="text-center">
//                         {registerData.groupHeading && (
//                             <div className="relative w-full flex justify-center items-center bg-transparent overflow-hidden">
//                                 <div className="flex items-center z-10 px-2 sm:px-4">
//                                     {/* Left line */}
//                                     <div className="relative mr-2 sm:mr-3">
//                                         <div
//                                             className="w-6 sm:w-12 md:w-16 lg:w-24 rounded-full"
//                                             style={{
//                                                 height: "3px",
//                                                 clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
//                                                 backgroundColor: colors.secondaryColor
//                                             }}
//                                         ></div>
//                                     </div>

//                                     <h2
//                                         className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[32px] font-bold text-center leading-tight"
//                                         style={{
//                                             fontFamily: "Abril Fatface",
//                                             color: colors.primaryColor
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: removeFontFamily(registerData.groupHeading) }}
//                                     />

//                                     {/* Right line */}
//                                     <div className="relative ml-2 sm:ml-3">
//                                         <div
//                                             className="w-6 sm:w-12 md:w-16 lg:w-24 rounded-full"
//                                             style={{
//                                                 height: "3px",
//                                                 clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
//                                                 backgroundColor: colors.secondaryColor
//                                             }}
//                                         ></div>
//                                     </div>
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
//                     <div className="flex flex-wrap justify-center gap-8 max-w-5xl mx-auto px-10 sm:px-4">
//                         {registration.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="group rounded-xl p-6 sm:p-8 flex flex-col justify-between items-center text-center
//                                            transition duration-300 hover:scale-105 bg-white"
//                                 style={{
//                                     height: "380px",          // FIXED HEIGHT LIKE IMAGE
//                                     width: "100%",
//                                     maxWidth: "320px",        // GOOD SIZE LIKE IMAGE
//                                     borderRadius: "16px",
//                                     backgroundColor: colors.fourthColor, // LIGHT BLUE LIKE YOUR IMAGE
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
//                                                 e.target.style.backgroundColor = colors.tertiaryColor;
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



import { React, useEffect, useRef } from "react";
import Link from "next/link";

const Registration = ({ registerData, colors, fontFamily }) => {
    const registration = registerData.data;

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    return (
        <div id="registration" className="relative">
            <section
                className="relative overflow-hidden py-2"
                style={{ backgroundColor: `${colors.sixthColor}` }}
            >
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center">
                        {registerData.groupHeading && (
                            <div className="relative w-full flex justify-center items-center bg-transparent overflow-hidden">
                                <div className="flex items-center z-10 px-2 sm:px-4">
                                    {/* Left line */}
                                    <div className="relative mr-2 sm:mr-3">
                                        <div
                                            className="w-6 sm:w-12 md:w-16 lg:w-24 rounded-full"
                                            style={{
                                                height: "3px",
                                                clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
                                                backgroundColor: colors.secondaryColor
                                            }}
                                        ></div>
                                    </div>

                                    <h2
                                        className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[32px] font-bold text-center leading-tight"
                                        style={{
                                            fontFamily: "Abril Fatface",
                                            color: colors.primaryColor
                                        }}
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(registerData.groupHeading) }}
                                    />

                                    {/* Right line */}
                                    <div className="relative ml-2 sm:ml-3">
                                        <div
                                            className="w-6 sm:w-12 md:w-16 lg:w-24 rounded-full"
                                            style={{
                                                height: "3px",
                                                clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
                                                backgroundColor: colors.secondaryColor
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Description */}
                        <div className="text-center mb-10 px-4">
                            <p
                                className="text-xl sm:text-2xl leading-relaxed max-w-3xl mx-auto font-semibold"
                                style={{
                                    color: colors.primaryColor,
                                    fontFamily: fontFamily.font
                                }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(registerData.description) }}
                            />
                        </div>
                    </div>

                    {/* Registration Cards - Grid Layout for 3 Cards Per Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
                        {registration.map((item, index) => (
                            <div
                                key={index}
                                className="group rounded-xl p-6 sm:p-8 flex flex-col justify-between items-center text-center
                                           transition duration-300 hover:scale-105 bg-white mx-auto"
                                style={{
                                    height: "380px",
                                    width: "100%",
                                    maxWidth: "320px",
                                    borderRadius: "16px",
                                    backgroundColor: colors.fourthColor,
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
                                        dangerouslySetInnerHTML={{
                                            __html: removeFontFamily(item.registrationType),
                                        }}
                                        style={{ fontFamily: fontFamily.font, color: colors.primaryColor }}
                                    />
                                )}

                                {item.registrationFee && (
                                    <p
                                        className="text-lg sm:text-xl font-semibold mb-2"
                                        style={{
                                            fontFamily: fontFamily.font,
                                            color: colors.secondaryColor,
                                        }}
                                    >
                                        ₹ {item.registrationFee}
                                    </p>
                                )}

                                {/* Middle Description */}
                                {item.comments && (
                                    <p
                                        className="text-sm sm:text-base leading-relaxed mb-3 max-w-[280px]"
                                        dangerouslySetInnerHTML={{
                                            __html: removeFontFamily(item.comments),
                                        }}
                                        style={{ fontFamily: fontFamily.font }}
                                    />
                                )}

                                {item.description && (
                                    <p
                                        className="text-base sm:text-lg leading-relaxed mb-6 mt-3 max-w-[280px]"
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
                                            className="rounded-full px-8 py-2 text-white font-semibold text-sm transition duration-300"
                                            style={{
                                                backgroundColor: colors.primaryColor || "#007BFF",
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.backgroundColor = colors.tertiaryColor;
                                                e.target.style.color = colors.fourthColor;
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.backgroundColor = colors.tertiaryColor;
                                                e.target.style.color = "#fff";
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