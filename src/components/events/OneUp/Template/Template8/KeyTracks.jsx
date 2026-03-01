// import React, { useEffect, useRef } from 'react';

// const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
//     const items = keyTracksData.data;
//     const removeFontFamily = (htmlString) => {
//         return htmlString.replace(/font-family:[^;"]*;?/gi, "");
//     };

//     return (
//         <>
//             <section className="pb-2 sm:pb-4 lg:pb-6 pt-4 overflow-hidden flex flex-col items-center justify-start w-full my-0" style={{ backgroundColor: `${colors.tertiaryColor}` }}>
//                 <div>
//                     {/* Header Section */}
//                     {keyTracksData.groupHeading && (
//                         <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-10 bg-transparent overflow-hidden">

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
//                                     style={{ fontFamily: "Abril Fatface", color: `${colors.primaryColor}` }}
//                                     dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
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
//                 </div>

//                 {/* Description Section */}
//                 {keyTracksData.description && (
//                     <div className="w-full flex justify-center items-center mb-8 sm:mb-10 lg:mb-12 px-4 sm:px-6 lg:px-8">
//                         <div className="max-w-4xl">
//                             <p
//                                 className="text-gray-800 font-medium text-center text-sm sm:text-base lg:text-lg leading-relaxed"
//                                 dangerouslySetInnerHTML={{
//                                     __html: keyTracksData.description,
//                                 }}
//                             />
//                         </div>
//                     </div>
//                 )}

//                 {/* Key Tracks Button Grid */}
//                 <div className="max-w-6xl mx-auto px-2 sm:px-0 mt-2">
//                     <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 lg:gap-12 justify-items-center align-center">
//                         {items &&
//                             items.map((item, index) => (
//                                 <button className="relative group">
//                                     {/* Bottom Shadow Layer */}
//                                     <div
//                                         className="
//             absolute 
//             inset-0 
//             rounded-[14px] 
//             translate-y-2 
//             -translate-x-1
//             w-[180px] sm:w-[270px] lg:w-[350px]
//             h-[70px] sm:h-[80px] lg:h-[90px]
//         "
//                                         style={{ backgroundColor: "#003B80" }}
//                                     />

//                                     {/* Top Button Layer */}
//                                     <div
//                                         className="
//             relative 
//             rounded-[14px] 
//             flex 
//             items-center 
//             justify-center
//             px-3 
//             text-center 
//             overflow-hidden
//             w-[180px] sm:w-[270px] lg:w-[350px]
//             h-[70px] sm:h-[80px] lg:h-[90px]
//         "
//                                         style={{ backgroundColor: colors.primaryColor }}
//                                     >
//                                         <span
//                                             className="text-white font-medium text-sm sm:text-base lg:text-xl leading-tight break-words"
//                                             style={{ fontFamily: fontFamily.font }}
//                                             dangerouslySetInnerHTML={{ __html: item.notes || item.number }}
//                                         />
//                                     </div>
//                                 </button>

//                             ))}
//                     </div>
//                 </div>
//             </section>
//         </>
//     );
// };

// export default KeyTracks;



import React from 'react';

const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
    const items = keyTracksData.data;

    return (
        <>
            <section className="pb-2 sm:pb-4 lg:pb-2 pt-4 overflow-hidden flex flex-col items-center justify-start w-full my-0" style={{ backgroundColor: `${colors.tertiaryColor}` }}>
                <div>
                    {/* Header Section */}
                    {keyTracksData.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-10 bg-transparent overflow-hidden">
                            <div className="flex items-center z-10 px-4">
                                <div className="relative mr-2 sm:mr-3">
                                    <div
                                        className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                        style={{
                                            height: "4px",
                                            clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
                                            backgroundColor: `${colors.secondaryColor}`
                                        }}
                                    ></div>
                                </div>

                                <h2
                                    className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-medium text-center whitespace-nowrap"
                                    style={{ fontFamily: "Abril Fatface", color: `${colors.primaryColor}` }}
                                    dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
                                />

                                <div className="relative ml-2 sm:ml-3">
                                    <div
                                        className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                        style={{
                                            height: "4px",
                                            clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
                                            backgroundColor: `${colors.secondaryColor}`
                                        }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Description Section */}
                {keyTracksData.description && (
                    <div className="w-full flex justify-center items-center mb-8 sm:mb-10 lg:mb-12 px-4 sm:px-6 lg:px-8">
                        <div className="max-w-4xl">
                            <p
                                className="text-gray-800 font-medium text-center text-sm sm:text-base lg:text-lg leading-relaxed"
                                dangerouslySetInnerHTML={{
                                    __html: keyTracksData.description,
                                }}
                            />
                        </div>
                    </div>
                )}

                {/* Key Tracks Button Grid - Using flexbox for center alignment */}
                <div className="max-w-6xl mx-auto px-2 sm:px-0 mt-2">
                    <div className="flex flex-wrap justify-center gap-4 sm:gap-8 lg:gap-12">
                        {items &&
                            items.map((item, index) => (
                                <button key={index} className="relative group">
                                    {/* Bottom Shadow Layer */}
                                    <div
                                        className="absolute inset-0 rounded-[14px] translate-y-2 -translate-x-1 w-[170px] sm:w-[270px] lg:w-[350px] h-[70px] sm:h-[80px] lg:h-[90px]"
                                        style={{ backgroundColor: "#003B80" }}
                                    />

                                    {/* Top Button Layer */}
                                    <div
                                        className="relative rounded-[14px] flex items-center justify-center px-3 text-center overflow-hidden w-[170px] sm:w-[270px] lg:w-[350px] h-[70px] sm:h-[80px] lg:h-[90px]"
                                        style={{ backgroundColor: colors.primaryColor }}
                                    >
                                        <span
                                            className="text-white font-medium text-sm sm:text-base lg:text-xl leading-tight break-words"
                                            style={{ fontFamily: fontFamily.font }}
                                            dangerouslySetInnerHTML={{ __html: item.notes || item.number }}
                                        />
                                    </div>
                                </button>
                            ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default KeyTracks;