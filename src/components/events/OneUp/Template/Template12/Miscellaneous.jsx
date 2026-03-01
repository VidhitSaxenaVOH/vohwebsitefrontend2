// import Image from 'next/image';
// import React from 'react';

// const Miscellaneous = ({ miscellaneous, colors, fontFamily }) => {
//     console.log("miscellaneous data: ", miscellaneous);

//     // Function to handle image click
//     const handleImageClick = (imageUrl) => {
//         if (imageUrl && imageUrl.trim() !== '') {
//             // Open URL in new tab/window
//             window.open(imageUrl, '_blank', 'noopener,noreferrer');
//         }
//         // If no URL is provided, do nothing (no click action)
//     };
//     const removeFontFamily = (htmlString) => {
//   return htmlString.replace(/font-family:[^;"]*;?/gi, "");
// };


//     return (
//         <>
//             <section className=" self-stretch flex flex-row items-start justify-center pt-0 pb-[51px] box-border max-w-full text-justify text-17xl font-noto-sans lg:pb-[33px] lg:box-border m-auto" style={{ backgroundColor: `${colors.sixthColor}` }}>
//                 <div className="w-full flex flex-col items-center justify-center gap-[44px] max-w-full  mt-12 ">
//                     {/* ******************* */}
//                     {miscellaneous.groupHeading && (
//                         <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-0 bg-transparent overflow-hidden">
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
//                                     className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold text-center whitespace-nowrap"
//                                     style={{ fontFamily: "Abril Fatface", color: `${colors.primaryColor}` }}
//                                     dangerouslySetInnerHTML={{ __html: miscellaneous.groupHeading }}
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
//                     )}
//                     {/* ******************* */}
//                     {miscellaneous.description && (
//                         <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-4 box-border max-w-full m-auto">
//                             <p
//                                 className="relative font-inherit whitespace-pre-wrap inline-block m-auto font-semibold text-base sm:text-lg"
//                                 // dangerouslySetInnerHTML={{
//                                 //     __html: `${miscellaneous.description}`,
//                                 // }}
//                                 dangerouslySetInnerHTML={{ __html: removeFontFamily(miscellaneous.description) }}
//                                 style={{ fontFamily: fontFamily.font}}

//                             />
//                         </div>
//                     )}

//                     {/* Conditionally clickable image */}
//                     {miscellaneous.image && (
//                         <div className="w-[80%]">
//                             <Image
//                                 width={1000}
//                                 height={1000}
//                                 className={`w-full ${miscellaneous.imageUrl && miscellaneous.imageUrl.trim() !== '' ? 'cursor-pointer hover:opacity-100 transition-opacity' : ''}`}
//                                 loading="lazy"
//                                 alt="Picture of the author"
//                                 src={miscellaneous.image}
//                                 onClick={() => handleImageClick(miscellaneous.imageUrl)}
//                                 title={miscellaneous.imageUrl && miscellaneous.imageUrl.trim() !== '' ? 'Click to open link' : ''}
//                             />
//                         </div>
//                     )}
//                 </div>
//             </section>
//         </>
//     );
// };

// export default Miscellaneous;


import Image from 'next/image';
import React from 'react';

const Miscellaneous = ({ miscellaneous, colors, fontFamily }) => {
    console.log("miscellaneous data: ", miscellaneous);

    // Function to handle image/button click
    const handleClick = (imageUrl) => {
        if (imageUrl && imageUrl.trim() !== '') {
            // Open URL in new tab/window
            window.open(imageUrl, '_blank', 'noopener,noreferrer');
        }
        // If no URL is provided, do nothing (no click action)
    };

    const removeFontFamily = (htmlString) => {
        if (!htmlString) return "";
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    const hasValidUrl = miscellaneous.imageUrl && miscellaneous.imageUrl.trim() !== '';

    return (
        <section 
            className="w-full py-6 sm:py-10 md:py-12" 
            style={{ backgroundColor: colors?.sixthColor || '#ffffff' }}
        >
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12">
                
                {/* Group Heading */}
                {miscellaneous.groupHeading && (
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
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(miscellaneous.groupHeading) }}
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
                {miscellaneous.description && (
                    <div className="w-full sm:w-[90%] md:w-[80%] lg:w-[70%] px-2 sm:px-4">
                        <p
                            className="text-sm sm:text-base md:text-lg leading-relaxed text-center font-semibold"
                            dangerouslySetInnerHTML={{ __html: removeFontFamily(miscellaneous.description) }}
                            style={{ fontFamily: fontFamily?.font || 'inherit' }}
                        />
                    </div>
                )}

                {/* Conditionally clickable image */}
                {miscellaneous.image && (
                    <div className="w-full sm:w-[95%] md:w-[90%] lg:w-[85%] xl:w-[80%]">
                        <Image
                            width={1200}
                            height={800}
                            className={`w-full h-auto object-contain rounded-md ${hasValidUrl ? 'cursor-pointer hover:opacity-90 transition-opacity duration-300' : ''}`}
                            loading="lazy"
                            alt="Miscellaneous image"
                            src={miscellaneous.image}
                            onClick={() => handleClick(miscellaneous.imageUrl)}
                            title={hasValidUrl ? 'Click to open link' : ''}
                        />
                    </div>
                )}

                {/* Button - Only visible when URL is present */}
                {hasValidUrl && (
                    <button
                        onClick={() => handleClick(miscellaneous.imageUrl)}
                        className="px-6 py-2.5 sm:px-8 sm:py-3 md:px-10 md:py-3.5 lg:px-12 lg:py-3 rounded-full text-white text-xs sm:text-sm md:text-base lg:text-lg font-semibold uppercase tracking-normal transition-all duration-300 hover:opacity-90 hover:scale-105 active:scale-95"
                        style={{
                            backgroundColor: colors.primaryColor,
                            fontFamily: fontFamily?.font || 'inherit'
                        }}
                    >
                        Explore The Categories Now
                    </button>
                )}
            </div>
        </section>
    );
};

export default Miscellaneous;