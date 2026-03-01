// import { React, useEffect, useRef } from "react";
// import Link from "next/link";

// const Registration = ({ registerData, colors, fontFamily }) => {
//     const registration = registerData.data;

//     const removeFontFamily = (htmlString) => {
//   return htmlString.replace(/font-family:[^;"]*;?/gi, "");
// };



//     return (
//         <div id="registration" className="relative">
//             <section
//                 className="relative overflow-hidden pb-4 sm:pb-6 lg:pb-10"
//                 style={{ backgroundColor: `${colors.tertiaryColor || "#EDDEBA"}` }}
//             >
//                 <div className="max-w-7xl mx-auto">
//                     {/* Header Section */}
//                     <div className="text-center">
//                         {registerData.groupHeading && (
//                            <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">


//                             {/* Center bold blue title */}
//                             <div className="flex items-center z-10 px-4">
//                                 {/* Left line */}
//                                 <div className="relative mr-2 sm:mr-3">
//                                     <div
//                                         className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
//                                         style={{
//                                             height: "4px",
//                                             clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
//                                             backgroundColor: `${colors.secondaryColor}`
//                                         }}
//                                     ></div>
//                                 </div>

//                                 <h2
//                                     className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-medium text-center whitespace-nowrap"
//                                     style={{ fontFamily: "Abril Fatface", color: colors.primaryColor }}
//                                     dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
//                                 />

//                                 {/* Right line */}
//                                 <div className="relative ml-2 sm:ml-3">
//                                     <div
//                                         className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
//                                         style={{
//                                             height: "4px",
//                                             clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
//                                             backgroundColor: `${colors.secondaryColor}`
//                                         }}
//                                     ></div>
//                                 </div>
//                             </div>
//                         </div>
//                         )}

//                         {/* Description */}
//                         <div className="text-center mb-6 sm:mb-8 lg:mb-12 px-4">
//                             <p
//                                 className="text-xl sm:text-2xl leading-relaxed max-w-3xl mx-auto font-semibold"
//                                 style={{
//                                     color: colors.primaryColor,
//                                     fontFamily: fontFamily.font
//                                 }}
//                                 // dangerouslySetInnerHTML={{ __html: registerData.description }}
//                                 dangerouslySetInnerHTML={{ __html: removeFontFamily(registerData.description) }}
//                             />
//                         </div>
//                     </div>

//                     {/* Registration Cards Container */}
//                     <div className="flex flex-wrap justify-center gap-6 sm:gap-8 lg:gap-10 mt-4 sm:mt-6 lg:mt-8 px-16 md:px-16 lg:px-0 max-w-5xl mx-auto">
//                         {registration.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="group rounded-lg p-4 sm:p-6 lg:p-8 transition duration-300 transform hover:scale-105 bg-transparent text-gray-800 hover:text-white flex flex-col w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.75rem)] max-w-[400px]"
//                                 style={{
//                                     boxShadow: `0 6px 20px rgba(${colors.primaryColor
//                                         ? colors.primaryColor
//                                             .replace("#", "")
//                                             .match(/.{2}/g)
//                                             .map((x) => parseInt(x, 16))
//                                             .join(", ")
//                                         : "162, 27, 67"
//                                         }, 0.5)`,
//                                 }}
//                                 onMouseEnter={(e) => {
//                                     e.currentTarget.style.backgroundColor =
//                                         colors.primaryColor || "#A45E5F";
//                                 }}
//                                 onMouseLeave={(e) => {
//                                     e.currentTarget.style.backgroundColor = "transparent";
//                                 }}
//                             >
//                                 {/* Registration Type */}
//                                 {item.registrationType && (
//                                     <h3
//                                         className="text-lg sm:text-xl lg:text-2xl font-bold text-center mb-2 sm:mb-3 line-clamp-3"
//                                         dangerouslySetInnerHTML={{
//                                             __html: removeFontFamily(item.registrationType),
//                                         }}
//                                         style={{fontFamily: fontFamily.font}}
//                                     />
//                                 )}

//                                 {/* Registration Fee */}
//                                 {item.registrationFee && (
//                                     <div className="text-center mb-4 sm:mb-6">
//                                         <div className="flex items-center justify-center mb-1">
//                                             <span
//                                                 className="text-xl sm:text-2xl lg:text-3xl font-bold mr-1"
//                                                 style={{ fontFamily: fontFamily.font }}
//                                             >
//                                                 ₹
//                                             </span>
//                                             <p
//                                                 className="text-xl sm:text-2xl lg:text-3xl font-bold m-0"
//                                                 style={{ fontFamily: fontFamily.font }}
//                                                 dangerouslySetInnerHTML={{
//                                                     __html: item.registrationFee,
//                                                 }}
//                                             />
//                                         </div>

//                                         {item.gstInfo && (
//                                             <p
//                                                 className="text-xs sm:text-sm opacity-75"
//                                                 dangerouslySetInnerHTML={{
//                                                     __html: item.gstInfo,
//                                                 }}
//                                             />
//                                         )}
//                                     </div>
//                                 )}

//                                 {/* Features */}
//                                 {item.features && item.features.length > 0 && (
//                                     <div className="mb-4 sm:mb-5 space-y-1">
//                                         {item.features.map((feature, i) => (
//                                             <div
//                                                 key={i}
//                                                 className={`flex items-start gap-2 sm:gap-3 ${!feature.available ? "opacity-60" : ""
//                                                     }`}
//                                             >
//                                                 <span className="mt-0.5 text-sm sm:text-base lg:text-lg">
//                                                     {feature.available ? "✓" : "✕"}
//                                                 </span>
//                                                 <span
//                                                     className={`text-[12px] sm:text-base lg:text-md leading-relaxed ${!feature.available ? "line-through" : ""
//                                                         }`}
//                                                 >
//                                                     {feature.text}
//                                                 </span>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 )}

//                                 {/* Comments and Description */}
//                                 {(item.comments || item.description) && (
//                                     <div className="space-y-2 mb-4">
//                                         {item.comments && (
//                                             <p
//                                                 className="text-gray-600 group-hover:text-gray-200 text-center leading-relaxed text-sm"
//                                                 // dangerouslySetInnerHTML={{ __html: item.comments }}
//                                                 dangerouslySetInnerHTML={{
//                                             __html: removeFontFamily(item.comments),
//                                         }}
//                                         style={{fontFamily: fontFamily.font}}
//                                             />
//                                         )}
//                                         {item.description && (
//                                             <p
//                                                 className="text-gray-500 group-hover:text-gray-300 text-center text-xs leading-relaxed"
//                                                 // dangerouslySetInnerHTML={{
//                                                 //     __html: item.description,
//                                                 // }}
//                                                 dangerouslySetInnerHTML={{
//                                             __html: removeFontFamily(item.description),
//                                         }}
//                                         style={{fontFamily: fontFamily.font}}
//                                             />
//                                         )}
//                                     </div>
//                                 )}

//                                 {/* Button */}
//                                 {item.saveMySeat && (
//                                     <div className="text-center mt-4">
//                                         <Link href={item.registrationLink} target="_blank">
//                                             <button
//                                                 className="inline-block rounded-full px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 lg:py-3 text-xs sm:text-sm font-bold transition duration-300 hover:scale-105 hover:shadow-md text-white"
//                                                 style={{
//                                                     backgroundColor: `${colors.fourthColor || "#A45E5F"
//                                                         }`,
//                                                     color: `${colors.tertiaryColor || "#EDDEBA"}`,
//                                                 }}
//                                                 onMouseEnter={(e) => {
//                                                     e.target.style.backgroundColor =
//                                                         colors.tertiaryColor || "#EDDEBA";
//                                                     e.target.style.color =
//                                                         colors.fourthColor || "#A45E5F";
//                                                 }}
//                                                 onMouseLeave={(e) => {
//                                                     e.target.style.backgroundColor =
//                                                         colors.fourthColor || "#A45E5F";
//                                                     e.target.style.color =
//                                                         colors.tertiaryColor || "#EDDEBA";
//                                                 }}
//                                                 dangerouslySetInnerHTML={{
//                                                     __html: `${item.saveMySeat}`,
//                                                 }}
//                                             />
//                                         </Link>
//                                     </div>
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
                className="relative overflow-hidden py-4 sm:py-6 lg:py-10"
                style={{ backgroundColor: `${colors.tertiaryColor || "#EDDEBA"}` }}
            >
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center">
                        {registerData.groupHeading && (
                            <div className="relative w-full flex justify-center items-center py-10 pb-0">
                                <div className="flex items-center z-10 px-4">
                                    <div
                                        className="w-20 rounded-full mr-3"
                                        style={{
                                            height: "4px",
                                            clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
                                            backgroundColor: `${colors.secondaryColor}`
                                        }}
                                    ></div>

                                    <h2
                                        className="text-2xl md:text-3xl lg:text-[32px] font-medium text-center whitespace-nowrap"
                                        style={{ fontFamily: "Abril Fatface", color: colors.primaryColor }}
                                        dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
                                    />

                                    <div
                                        className="w-20 rounded-full ml-3"
                                        style={{
                                            height: "4px",
                                            clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
                                            backgroundColor: `${colors.secondaryColor}`
                                        }}
                                    ></div>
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

                    {/* Registration Cards */}
                    <div className="flex flex-wrap justify-center gap-8 max-w-5xl mx-auto px-10 sm:px-4">
                        {registration.map((item, index) => (
                            <div
                                key={index}
                                className="group rounded-xl p-6 sm:p-8 flex flex-col justify-between items-center text-center
                                           transition duration-300 hover:scale-105 bg-white"
                                style={{
                                    height: "380px",          // FIXED HEIGHT LIKE IMAGE
                                    width: "100%",
                                    maxWidth: "320px",        // GOOD SIZE LIKE IMAGE
                                    borderRadius: "16px",
                                    backgroundColor: "#D9E8F8", // LIGHT BLUE LIKE YOUR IMAGE
                                    boxShadow: `0 6px 20px rgba(${
                                        colors.secondaryColor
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
                                        className="text-[22px] sm:text-[26px] font-bold mb-3"
                                        dangerouslySetInnerHTML={{
                                            __html: removeFontFamily(item.registrationType),
                                        }}
                                        style={{ fontFamily: fontFamily.font, color:colors.primaryColor }}
                                    />
                                )}

                                {/* Middle Description */}
                                {item.comments && (
                                    <p
                                        className="text-sm sm:text-base leading-relaxed mb-6 max-w-[280px]"
                                        dangerouslySetInnerHTML={{
                                            __html: removeFontFamily(item.comments),
                                        }}
                                        style={{ fontFamily: fontFamily.font }}
                                    />
                                )}

                                {item.description && (
                                    <p
                                        className="text-base sm:text-lg leading-relaxed mb-6 mt-6 max-w-[280px]"
                                        dangerouslySetInnerHTML={{
                                            __html: removeFontFamily(item.description),
                                        }}
                                        style={{ fontFamily: fontFamily.font, color:colors.fourthColor }}
                                    />
                                )}

                                {/* Button */}
                                {item.saveMySeat && (
                                    <Link href={item.registrationLink} target="_blank" className="mt-auto">
                                        <button
                                            className="rounded-full px-8 py-2 text-white font-semibold text-sm transition duration-300"
                                            style={{
                                                backgroundColor: colors.fourthColor || "#007BFF",
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.backgroundColor = colors.tertiaryColor;
                                                e.target.style.color = colors.fourthColor;
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.backgroundColor = colors.fourthColor;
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
