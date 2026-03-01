// import React, { useEffect, useRef } from 'react';
// // import htmlToText from 'html-to-text';

// const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
//     const items = keyTracksData.data;
//     // console.log(htmlToText(keyTracksData.description));
//     console.log("Key Tracks data: ", keyTracksData)

//     const numbersRefs = useRef([]);

//     useEffect(() => {
//         if (numbersRefs.current.length > 0) {
//             const maxHeadingHeight = Math.max(...numbersRefs.current.map((ref) => ref.clientHeight));
//             numbersRefs.current.forEach((ref) => {
//                 if (ref) ref.style.height = `${maxHeadingHeight}px`;
//             });
//         }
//     }, [items]);

//     return (
//         <>
//             <section className="pb-6 sm:pb-8 lg:pb-6 overflow-hidden flex flex-col items-center justify-start w-full my-0" style={{backgroundColor: `${colors.tertiaryColor}`}}>
//                 <div>
//                     {/* Header Section */}
//                     {keyTracksData.groupHeading && (
//                          <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-8 bg-transparent">
//                             <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//                                 {/* Left sidebar element */}
//                                 <div
//                                     className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-6 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
//                                     style={{ backgroundColor: colors.secondaryColor }}
//                                 />

//                                 <h1
//                                     className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
//                                     style={{
//                                         fontFamily: "Cinzel",
//                                         color: colors.fourthColor
//                                     }}
//                                     dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
//                                 />
//                             </div>
//                         </div>
//                     )}
//                 </div>

//                 {/* Description Section */}
//                 {keyTracksData.description && (
//                     <div className="w-full flex justify-center items-center mb-4 sm:mb-4 lg:mb-4 px-4 sm:px-6 lg:px-8">
//                         <div className="max-w-4xl">
//                             <p
//                                 className="font-medium text-center text-sm sm:text-base lg:text-lg leading-relaxed"
//                                 dangerouslySetInnerHTML={{
//                                     __html: keyTracksData.description,
//                                 }}
//                                 style={{
//                                         // fontFamily: "Cinzel",
//                                         color: colors.fourthColor
//                                     }}
//                             />
//                         </div>
//                     </div>
//                 )}

//                 {/* Key Tracks Grid - WhyBeatMatters Style */}
//                 <div className="max-w-5xl mx-auto px-4 text-left">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 gap-y-1 md:gap-y-2">
//                         {items &&
//                             items.map((item, index) => (
//                                 <div key={index} className="relative flex items-start space-x-6 space-y-10">
//                                     {/* Outlined background number */}
//                                     <div
//                                         className="absolute 
//                                             left-[15px] top-[18px] 
//                                             md:left-[12px] md:top-[12px] 
//                                             lg:left-[8px] lg:top-[6px] 
//                                             text-[60px] md:text-[80px] lg:text-[90px] 
//                                             font-bold opacity-50 select-none tracking-[0.001em] 
//                                             whitespace-nowrap text-[#4f4f4f]"
//                                         style={{
//                                             WebkitTextStroke: "1px #9ca3af",
//                                             color: "transparent"
//                                         }}
//                                     >
//                                         {String(index + 1).padStart(2, '0')}
//                                     </div>


//                                     {/* Foreground solid number */}
//                                     <div
//                                         className="text-5xl md:text-6xl lg:text-7xl font-semibold relative z-10"
//                                         ref={(el) => (numbersRefs.current[index] = el)}
//                                         style={{color: `${colors.primaryColor}`}}
//                                     >
//                                         {String(index + 1).padStart(2, '0')}
//                                     </div>

//                                     {/* Content */}
//                                     <div className="relative z-10 pl-2">
//                                         {/* Display the original number from data */}
//                                         <div
//                                             className="text-lg md:text-xl font-semibold text-[#000] mb-2"
//                                             dangerouslySetInnerHTML={{ __html: item.number }}
//                                         />

//                                         {/* Display the notes */}
//                                         <p
//                                             className="text-base md:text-md lg:text-lg leading-relaxed text-[#000]"
//                                             dangerouslySetInnerHTML={{ __html: item.notes }}
//                                         />
//                                     </div>
//                                 </div>
//                             ))}
//                     </div>
//                 </div>
//             </section>
//         </>
//     );
// };

// export default KeyTracks;


// import React from 'react';

// const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
//     const items = keyTracksData.data;
//     const removeFontFamily = (htmlString) => {
//   return htmlString.replace(/font-family:[^;"]*;?/gi, "");
// };

//     return (
//         <>
//             <section
//                 className="pb-4 sm:pb-6 lg:pb-8 overflow-hidden flex flex-col items-center w-full"
//                 style={{ backgroundColor: colors.tertiaryColor }}
//             >

//                 {/* ************** HEADING ************** */}
//                 {keyTracksData.groupHeading && (
//                     <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent">
//                                 <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//                                     {/* Left sidebar element */}
//                                     <div
//                                         className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-6 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
//                                         style={{ backgroundColor: colors.secondaryColor }}
//                                     />

//                                     <h1
//                                         className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
//                                         style={{
//                                             fontFamily: "Cinzel",
//                                             color: colors.fourthColor
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
//                                     />
//                                 </div>
//                             </div>
//                 )}

//                 {/* ************** DESCRIPTION ************** */}
//                 {keyTracksData.description && keyTracksData.description.trim() !== "" && (
//                     <div className="w-full flex justify-center items-center mb-6 px-4">
//                         <div className="max-w-4xl">
//                             <p
//                                 className="font-medium text-center text-sm sm:text-base lg:text-lg leading-relaxed"
//                                 dangerouslySetInnerHTML={{
//                                     __html: keyTracksData.description,
//                                 }}
//                                 style={{ color: colors.fourthColor }}
//                             />
//                         </div>
//                     </div>
//                 )}

//                 {/* ************** GRID START ************** */}
//                 <div className="max-w-5xl mx-auto px-10 sm:px-0 w-full">
//                     <div className="
//                         grid 
//                         grid-cols-2 
//                         sm:grid-cols-2 
//                         md:grid-cols-2 
//                         lg:grid-cols-4 
//                         gap-10 
//                         text-center
//                     ">

//                         {items &&
//                             items.map((item, index) => (
//                                 <div key={index} className="flex flex-col items-center justify-center">

//                                     {/* NUMBER FROM BACKEND */}
//                                     {item.number && item.number.trim() !== "" && (
//                                         <div
//                                             className="
//                                                 font-black 
//                                                 text-3xl 
//                                                 sm:text-4xl 
//                                                 md:text-5xl 
//                                                 lg:text-6xl 
//                                                 mb-1
//                                             "
//                                             style={{
//                                                 color: colors.primaryColor,
//                                                 fontFamily: fontFamily.font
//                                             }}
//                                             // dangerouslySetInnerHTML={{ __html: item.number }}
//                                             dangerouslySetInnerHTML={{ __html: removeFontFamily(item.number) }}

//                                         />
//                                     )}

//                                     {/* NOTES TEXT */}
//                                     <div
//                                         className="
//                                             text-base 
//                                             sm:text-lg 
//                                             md:text-xl 
//                                             font-bold 
//                                             leading-relaxed
//                                         "
//                                         style={{
//                                             color: colors.secondaryColor,
//                                             fontFamily: fontFamily.font
//                                         }}
//                                         // dangerouslySetInnerHTML={{ __html: item.notes }}
//                                         dangerouslySetInnerHTML={{ __html: removeFontFamily(item.notes) }}

//                                     />
//                                 </div>
//                             ))}

//                     </div>
//                 </div>
//                 {/* ************** GRID END ************** */}
//             </section>
//         </>
//     );
// };

// export default KeyTracks;



import React from 'react';

const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
    const items = keyTracksData.data;

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    return (
        <>
            <section
                className="pb-4 sm:pb-6 lg:pb-8 overflow-hidden flex flex-col items-center w-full"
                style={{ backgroundColor: colors.tertiaryColor }}
            >
                {/* ************** HEADING ************** */}
                {keyTracksData.groupHeading && (
                    <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent">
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
                                dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
                            />
                        </div>
                    </div>
                )}

                {/* ************** DESCRIPTION ************** */}
                {keyTracksData.description && keyTracksData.description.trim() !== "" && (
                    <div className="w-full flex justify-center items-center mb-6 px-4">
                        <div className="max-w-4xl">
                            <p
                                className="font-medium text-center text-sm sm:text-base lg:text-lg leading-relaxed"
                                dangerouslySetInnerHTML={{
                                    __html: keyTracksData.description,
                                }}
                                style={{ color: colors.fourthColor }}
                            />
                        </div>
                    </div>
                )}

                {/* ************** GRID START - Using flexbox for center alignment ************** */}
                <div className="max-w-5xl mx-auto px-0 sm:px-0 w-full">
                    <div className="flex flex-wrap justify-center gap-10 text-center">
                        {items &&
                            items.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex flex-col items-center justify-center w-[calc(50%-20px)] lg:w-[calc(25%-30px)]"
                                >
                                    {/* NUMBER FROM BACKEND */}
                                    {item.number && item.number.trim() !== "" && (
                                        <div
                                            className="font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-1"
                                            style={{
                                                color: colors.primaryColor,
                                                fontFamily: fontFamily.font
                                            }}
                                            dangerouslySetInnerHTML={{ __html: removeFontFamily(item.number) }}
                                        />
                                    )}

                                    {/* NOTES TEXT */}
                                    <div
                                        className="text-base sm:text-lg md:text-xl font-bold leading-relaxed"
                                        style={{
                                            color: colors.secondaryColor,
                                            fontFamily: fontFamily.font
                                        }}
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(item.notes) }}
                                    />
                                </div>
                            ))}
                    </div>
                </div>
                {/* ************** GRID END ************** */}
            </section>
        </>
    );
};

export default KeyTracks;