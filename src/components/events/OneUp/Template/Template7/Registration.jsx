// import { React, useEffect, useRef } from "react";
// import Link from "next/link";

// const Registration = ({ registerData, colors, fontFamily }) => {
//     const registration = registerData.data;
//     // console.log("registration font: ", fontFamily)
//     const headingRefs = useRef([]);
//     useEffect(() => {
//         const updateRefsHeight = (refs) => {
//             if (refs.current.length > 0) {
//                 const maxHeight = Math.max(
//                     ...refs.current.map((ref) => ref.clientHeight)
//                 );
//                 refs.current.forEach((ref) => {
//                     if (ref) ref.style.height = `${maxHeight}px`;
//                 });
//             }
//         };

//         updateRefsHeight(headingRefs);
//     }, [registration]);

//     // Determine the grid layout based on number of cards
//     const getGridLayout = () => {
//         if (registration.length === 1) {
//             return "grid-cols-1";
//         } else if (registration.length === 2) {
//             return "grid-cols-1 sm:grid-cols-2";
//         } else {
//             return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
//         }
//     };

//     // Determine max width based on number of cards
//     const getMaxWidth = () => {
//         if (registration.length === 1) {
//             return "max-w-sm";
//         } else if (registration.length === 2) {
//             return "max-w-3xl";
//         } else {
//             return "max-w-5xl";
//         }
//     };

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
//                              <div className="relative w-full flex justify-center items-center py-8 sm:py-8 lg:py-8 bg-transparent">
//                             <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//                                 {/* Left sidebar element */}
//                                 <div
//                                     className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-4 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
//                                     style={{ backgroundColor: colors.secondaryColor }}
//                                 />

//                                 <h1
//                                     className="text-xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
//                                     style={{
//                                         fontFamily: "Cinzel",
//                                         color: colors.fourthColor
//                                     }}
//                                     dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
//                                 />
//                             </div>
//                         </div>
//                         )}

//                         {/* Description */}
//                         <div className="text-center mb-6 sm:mb-8 lg:mb-12 px-4">
//                             <p
//                                 className="text-lg text-gray-600 leading-relaxed font-medium max-w-3xl mx-auto"
//                                 dangerouslySetInnerHTML={{ __html: registerData.description }}
//                             />
//                         </div>
//                     </div>

//                     {/* Registration Cards Container */}
//                     <div
//                         className={`mt-4 sm:mt-6 lg:mt-8 grid gap-6 sm:gap-8 lg:gap-10 ${getGridLayout()} ${getMaxWidth()} mx-auto px-8 sm:px-6 lg:px-0 justify-center`}
//                     >
//                         {registration.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="group rounded-lg p-4 sm:p-6 lg:p-10 transition duration-300 transform hover:scale-105 bg-transparent text-gray-800 hover:text-white"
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
//                                         colors.fourthColor || "#A45E5F";
//                                 }}
//                                 onMouseLeave={(e) => {
//                                     e.currentTarget.style.backgroundColor = "transparent";
//                                 }}
//                             >
//                                 <div
//                                     className="flex flex-col justify-between h-full"
//                                     ref={(el) => (headingRefs.current[index] = el)}
//                                 >
//                                     {/* Registration Type */}
//                                     <h3
//                                         className="text-lg sm:text-xl lg:text-2xl font-bold text-center mb-2 sm:mb-3 min-h-[70px] line-clamp-2 flex items-center justify-center"
//                                         dangerouslySetInnerHTML={{
//                                             __html: item.registrationType,
//                                         }}
//                                     />

//                                     {/* Registration Fee */}
//                                     {item.registrationFee && (
//                                         <div className="text-center mb-4 sm:mb-6 lg:mb-8">
//                                             <div className="flex items-center justify-center mb-1">
//                                                 <span
//                                                     className="text-xl sm:text-2xl lg:text-3xl font-bold mr-1"
//                                                     style={{ fontFamily: fontFamily.font }}
//                                                 >
//                                                     ₹
//                                                 </span>
//                                                 <p
//                                                     className="text-xl sm:text-2xl lg:text-3xl font-bold m-0"
//                                                     style={{ fontFamily: fontFamily.font }}
//                                                     dangerouslySetInnerHTML={{
//                                                         __html: item.registrationFee,
//                                                     }}
//                                                 />
//                                             </div>

//                                             {item.gstInfo && (
//                                                 <p
//                                                     className="text-xs sm:text-sm opacity-75"
//                                                     dangerouslySetInnerHTML={{
//                                                         __html: item.gstInfo,
//                                                     }}
//                                                 />
//                                             )}
//                                         </div>
//                                     )}

//                                     {/* Features */}
//                                     {item.features && (
//                                         <div className="mb-4 sm:mb-5 lg:mb-6 space-y-1">
//                                             {item.features.map((feature, i) => (
//                                                 <div
//                                                     key={i}
//                                                     className={`flex items-start gap-2 sm:gap-3 ${!feature.available ? "opacity-60" : ""
//                                                         }`}
//                                                 >
//                                                     <span className="mt-0.5 text-sm sm:text-base lg:text-lg">
//                                                         {feature.available ? "✓" : "✕"}
//                                                     </span>
//                                                     <span
//                                                         className={`text-[12px] sm:text-base lg:text-md leading-relaxed ${!feature.available ? "line-through" : ""
//                                                             }`}
//                                                     >
//                                                         {feature.text}
//                                                     </span>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     )}

//                                     {/* Comments and Description */}
//                                     <div className="space-y-2 flex-1 mb-4">
//                                         {item.comments && (
//                                             <p
//                                                 className="text-gray-600 group-hover:text-gray-200 text-center leading-relaxed text-sm"
//                                                 dangerouslySetInnerHTML={{ __html: item.comments }}
//                                             />
//                                         )}
//                                         {item.description && (
//                                             <p
//                                                 className="text-gray-500 group-hover:text-gray-300 text-center text-xs leading-relaxed"
//                                                 dangerouslySetInnerHTML={{
//                                                     __html: item.description,
//                                                 }}
//                                             />
//                                         )}
//                                     </div>

//                                     {/* Button */}
//                                     {item.saveMySeat && (
//                                         <div className="text-center">
//                                             <Link href={item.registrationLink} target="_blank">
//                                                 <button
//                                                     className="inline-block rounded-full px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 lg:py-3 text-xs sm:text-sm font-bold transition duration-300 hover:scale-105 hover:shadow-md text-white"
//                                                     style={{
//                                                         backgroundColor: `${colors.fourthColor || "#A45E5F"
//                                                             }`,
//                                                         color: `${colors.tertiaryColor || "#EDDEBA"}`,
//                                                     }}
//                                                     onMouseEnter={(e) => {
//                                                         e.target.style.backgroundColor =
//                                                             colors.tertiaryColor || "#EDDEBA";
//                                                         e.target.style.color =
//                                                             colors.fourthColor || "#A45E5F";
//                                                     }}
//                                                     onMouseLeave={(e) => {
//                                                         e.target.style.backgroundColor =
//                                                             colors.fourthColor || "#A45E5F";
//                                                         e.target.style.color =
//                                                             colors.tertiaryColor || "#EDDEBA";
//                                                     }}
//                                                     dangerouslySetInnerHTML={{
//                                                         __html: `${item.saveMySeat}`,
//                                                     }}
//                                                 />
//                                             </Link>
//                                         </div>
//                                     )}
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default Registration;




// import { React, useEffect, useRef } from "react";
// import Link from "next/link";

// const Registration = ({ registerData, colors, fontFamily }) => {
//     const registration = registerData.data;
//     // console.log("registration font: ", fontFamily)
//     const cardRefs = useRef([]);
    
//     useEffect(() => {
//         const updateCardsHeight = () => {
//             if (cardRefs.current.length > 0) {
//                 // Reset heights first
//                 cardRefs.current.forEach((ref) => {
//                     if (ref) ref.style.height = 'auto';
//                 });

//                 // Calculate max height
//                 const maxHeight = Math.max(
//                     ...cardRefs.current.map((ref) => ref ? ref.clientHeight : 0)
//                 );

//                 // Apply max height to all cards
//                 cardRefs.current.forEach((ref) => {
//                     if (ref) ref.style.height = `${maxHeight}px`;
//                 });
//             }
//         };

//         updateCardsHeight();

//         // Update on window resize
//         window.addEventListener('resize', updateCardsHeight);
//         return () => window.removeEventListener('resize', updateCardsHeight);
//     }, [registration]);

//     // Determine the grid layout based on number of cards
//     const getGridLayout = () => {
//         if (registration.length === 1) {
//             return "grid-cols-1";
//         } else if (registration.length === 2) {
//             return "grid-cols-1 sm:grid-cols-2";
//         } else {
//             return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
//         }
//     };

//     // Determine max width based on number of cards
//     const getMaxWidth = () => {
//         if (registration.length === 1) {
//             return "max-w-xs";
//         } else if (registration.length === 2) {
//             return "max-w-3xl";
//         } else {
//             return "max-w-5xl";
//         }
//     };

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
//                              <div className="relative w-full flex justify-center items-center py-8 sm:py-8 lg:py-8 bg-transparent">
//                             <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//                                 {/* Left sidebar element */}
//                                 <div
//                                     className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-4 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
//                                     style={{ backgroundColor: colors.secondaryColor }}
//                                 />

//                                 <h1
//                                     className="text-xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
//                                     style={{
//                                         fontFamily: "Cinzel",
//                                         color: colors.fourthColor
//                                     }}
//                                     dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
//                                 />
//                             </div>
//                         </div>
//                         )}

//                         {/* Description */}
//                         <div className="text-center mb-6 sm:mb-8 lg:mb-12 px-4">
//                             <p
//                                 className="text-lg text-gray-600 leading-relaxed font-medium max-w-3xl mx-auto"
//                                 dangerouslySetInnerHTML={{ __html: registerData.description }}
//                             />
//                         </div>
//                     </div>

//                     {/* Registration Cards Container */}
//                     <div
//                         className={`mt-4 sm:mt-6 lg:mt-8 grid gap-6 sm:gap-8 lg:gap-10 ${getGridLayout()} ${getMaxWidth()}  mx-auto px-10 sm:px-6 lg:px-0 justify-center`}
//                     >
//                         {registration.map((item, index) => (
//                             <div
//                                 key={index}
//                                 ref={(el) => (cardRefs.current[index] = el)}
//                                 className="group rounded-lg p-4 sm:p-6 lg:p-10 transition duration-300 transform hover:scale-105 bg-transparent text-gray-800 hover:text-white flex flex-col"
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
//                                         colors.fourthColor || "#A45E5F";
//                                 }}
//                                 onMouseLeave={(e) => {
//                                     e.currentTarget.style.backgroundColor = "transparent";
//                                 }}
//                             >
//                                 <div className="flex flex-col justify-between h-full">
//                                     {/* Registration Type */}
//                                     {item.registrationType && (
//                                         <h3
//                                             className="text-lg sm:text-xl lg:text-2xl font-bold text-center mb-2 sm:mb-3 min-h-[70px] line-clamp-2 flex items-center justify-center"
//                                             dangerouslySetInnerHTML={{
//                                                 __html: item.registrationType,
//                                             }}
//                                         />
//                                     )}

//                                     {/* Registration Fee */}
//                                     {item.registrationFee && (
//                                         <div className="text-center mb-4 sm:mb-6 lg:mb-8">
//                                             <div className="flex items-center justify-center mb-1">
//                                                 <span
//                                                     className="text-xl sm:text-2xl lg:text-3xl font-bold mr-1"
//                                                     style={{ fontFamily: fontFamily.font }}
//                                                 >
//                                                     ₹
//                                                 </span>
//                                                 <p
//                                                     className="text-xl sm:text-2xl lg:text-3xl font-bold m-0"
//                                                     style={{ fontFamily: fontFamily.font }}
//                                                     dangerouslySetInnerHTML={{
//                                                         __html: item.registrationFee,
//                                                     }}
//                                                 />
//                                             </div>

//                                             {item.gstInfo && (
//                                                 <p
//                                                     className="text-xs sm:text-sm opacity-75"
//                                                     dangerouslySetInnerHTML={{
//                                                         __html: item.gstInfo,
//                                                     }}
//                                                 />
//                                             )}
//                                         </div>
//                                     )}

//                                     {/* Features */}
//                                     {item.features && item.features.length > 0 && (
//                                         <div className="mb-4 sm:mb-5 lg:mb-6 space-y-1">
//                                             {item.features.map((feature, i) => (
//                                                 <div
//                                                     key={i}
//                                                     className={`flex items-start gap-2 sm:gap-3 ${!feature.available ? "opacity-60" : ""
//                                                         }`}
//                                                 >
//                                                     <span className="mt-0.5 text-sm sm:text-base lg:text-lg">
//                                                         {feature.available ? "✓" : "✕"}
//                                                     </span>
//                                                     <span
//                                                         className={`text-[12px] sm:text-base lg:text-md leading-relaxed ${!feature.available ? "line-through" : ""
//                                                             }`}
//                                                     >
//                                                         {feature.text}
//                                                     </span>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     )}

//                                     {/* Comments and Description */}
//                                     <div className="space-y-2 flex-1 mb-4">
//                                         {item.comments && (
//                                             <p
//                                                 className="text-gray-600 group-hover:text-gray-200 text-center leading-relaxed text-sm"
//                                                 dangerouslySetInnerHTML={{ __html: item.comments }}
//                                             />
//                                         )}
//                                         {item.description && (
//                                             <p
//                                                 className="text-gray-500 group-hover:text-gray-300 text-center text-xs leading-relaxed"
//                                                 dangerouslySetInnerHTML={{
//                                                     __html: item.description,
//                                                 }}
//                                             />
//                                         )}
//                                     </div>

//                                     {/* Button */}
//                                     {item.saveMySeat && (
//                                         <div className="text-center mt-auto">
//                                             <Link href={item.registrationLink} target="_blank">
//                                                 <button
//                                                     className="inline-block rounded-full px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 lg:py-3 text-xs sm:text-sm font-bold transition duration-300 hover:scale-105 hover:shadow-md text-white"
//                                                     style={{
//                                                         backgroundColor: `${colors.fourthColor || "#A45E5F"
//                                                             }`,
//                                                         color: `${colors.tertiaryColor || "#EDDEBA"}`,
//                                                     }}
//                                                     onMouseEnter={(e) => {
//                                                         e.target.style.backgroundColor =
//                                                             colors.tertiaryColor || "#EDDEBA";
//                                                         e.target.style.color =
//                                                             colors.fourthColor || "#A45E5F";
//                                                     }}
//                                                     onMouseLeave={(e) => {
//                                                         e.target.style.backgroundColor =
//                                                             colors.fourthColor || "#A45E5F";
//                                                         e.target.style.color =
//                                                             colors.tertiaryColor || "#EDDEBA";
//                                                     }}
//                                                     dangerouslySetInnerHTML={{
//                                                         __html: `${item.saveMySeat}`,
//                                                     }}
//                                                 />
//                                             </Link>
//                                         </div>
//                                     )}
//                                 </div>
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

    return (
        <div id="registration" className="relative">
            <section
                className="relative overflow-hidden pb-4 sm:pb-6 lg:pb-10"
                style={{ backgroundColor: `${colors.tertiaryColor || "#EDDEBA"}` }}
            >
                <div className="max-w-7xl mx-auto">
                    {/* Header Section */}
                    <div className="text-center">
                        {registerData.groupHeading && (
                            <div className="relative w-full flex justify-center items-center py-8 sm:py-8 lg:py-8 bg-transparent">
                                <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                                    {/* Left sidebar element */}
                                    <div
                                        className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-6 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
                                        style={{ backgroundColor: colors.secondaryColor }}
                                    />

                                    <h1
                                        className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
                                        style={{
                                            fontFamily: "Cinzel",
                                            color: colors.fourthColor
                                        }}
                                        dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Description */}
                        <div className="text-center mb-6 sm:mb-8 lg:mb-12 px-4">
                            <p
                                className="text-lg text-gray-600 leading-relaxed font-medium max-w-3xl mx-auto"
                                dangerouslySetInnerHTML={{ __html: registerData.description }}
                            />
                        </div>
                    </div>

                    {/* Registration Cards Container */}
                    <div className="flex flex-wrap justify-center gap-6 sm:gap-8 lg:gap-10 mt-4 sm:mt-6 lg:mt-8 px-16 md:px-16 lg:px-0 max-w-5xl mx-auto">
                        {registration.map((item, index) => (
                            <div
                                key={index}
                                className="group rounded-lg p-4 sm:p-6 lg:p-8 transition duration-300 transform hover:scale-105 bg-transparent text-gray-800 hover:text-white flex flex-col w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.75rem)] max-w-[400px]"
                                style={{
                                    boxShadow: `0 6px 20px rgba(${colors.primaryColor
                                        ? colors.primaryColor
                                            .replace("#", "")
                                            .match(/.{2}/g)
                                            .map((x) => parseInt(x, 16))
                                            .join(", ")
                                        : "162, 27, 67"
                                        }, 0.5)`,
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor =
                                        colors.fourthColor || "#A45E5F";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = "transparent";
                                }}
                            >
                                {/* Registration Type */}
                                {item.registrationType && (
                                    <h3
                                        className="text-lg sm:text-xl lg:text-2xl font-bold text-center mb-2 sm:mb-3 line-clamp-3"
                                        dangerouslySetInnerHTML={{
                                            __html: item.registrationType,
                                        }}
                                    />
                                )}

                                {/* Registration Fee */}
                                {item.registrationFee && (
                                    <div className="text-center mb-4 sm:mb-6">
                                        <div className="flex items-center justify-center mb-1">
                                            <span
                                                className="text-xl sm:text-2xl lg:text-3xl font-bold mr-1"
                                                style={{ fontFamily: fontFamily.font }}
                                            >
                                                ₹
                                            </span>
                                            <p
                                                className="text-xl sm:text-2xl lg:text-3xl font-bold m-0"
                                                style={{ fontFamily: fontFamily.font }}
                                                dangerouslySetInnerHTML={{
                                                    __html: item.registrationFee,
                                                }}
                                            />
                                        </div>

                                        {item.gstInfo && (
                                            <p
                                                className="text-xs sm:text-sm opacity-75"
                                                dangerouslySetInnerHTML={{
                                                    __html: item.gstInfo,
                                                }}
                                            />
                                        )}
                                    </div>
                                )}

                                {/* Features */}
                                {item.features && item.features.length > 0 && (
                                    <div className="mb-4 sm:mb-5 space-y-1">
                                        {item.features.map((feature, i) => (
                                            <div
                                                key={i}
                                                className={`flex items-start gap-2 sm:gap-3 ${!feature.available ? "opacity-60" : ""
                                                    }`}
                                            >
                                                <span className="mt-0.5 text-sm sm:text-base lg:text-lg">
                                                    {feature.available ? "✓" : "✕"}
                                                </span>
                                                <span
                                                    className={`text-[12px] sm:text-base lg:text-md leading-relaxed ${!feature.available ? "line-through" : ""
                                                        }`}
                                                >
                                                    {feature.text}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Comments and Description */}
                                {(item.comments || item.description) && (
                                    <div className="space-y-2 mb-4">
                                        {item.comments && (
                                            <p
                                                className="text-gray-600 group-hover:text-gray-200 text-center leading-relaxed text-sm"
                                                dangerouslySetInnerHTML={{ __html: item.comments }}
                                            />
                                        )}
                                        {item.description && (
                                            <p
                                                className="text-gray-500 group-hover:text-gray-300 text-center text-xs leading-relaxed"
                                                dangerouslySetInnerHTML={{
                                                    __html: item.description,
                                                }}
                                            />
                                        )}
                                    </div>
                                )}

                                {/* Button */}
                                {item.saveMySeat && (
                                    <div className="text-center mt-4">
                                        <Link href={item.registrationLink} target="_blank">
                                            <button
                                                className="inline-block rounded-full px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 lg:py-3 text-xs sm:text-sm font-bold transition duration-300 hover:scale-105 hover:shadow-md text-white"
                                                style={{
                                                    backgroundColor: `${colors.fourthColor || "#A45E5F"
                                                        }`,
                                                    color: `${colors.tertiaryColor || "#EDDEBA"}`,
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.target.style.backgroundColor =
                                                        colors.tertiaryColor || "#EDDEBA";
                                                    e.target.style.color =
                                                        colors.fourthColor || "#A45E5F";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.backgroundColor =
                                                        colors.fourthColor || "#A45E5F";
                                                    e.target.style.color =
                                                        colors.tertiaryColor || "#EDDEBA";
                                                }}
                                                dangerouslySetInnerHTML={{
                                                    __html: `${item.saveMySeat}`,
                                                }}
                                            />
                                        </Link>
                                    </div>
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