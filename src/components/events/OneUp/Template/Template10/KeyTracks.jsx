import React, { useEffect, useRef } from 'react';
// import htmlToText from 'html-to-text';

const KeyTracks = ({ keyTracksData, colors }) => {
    const items = keyTracksData.data;
    // console.log(htmlToText(keyTracksData.description));

    const numbersRefs = useRef([]);

    useEffect(() => {
        if (numbersRefs.current.length > 0) {
            const maxHeadingHeight = Math.max(...numbersRefs.current.map((ref) => ref.clientHeight));
            numbersRefs.current.forEach((ref) => {
                if (ref) ref.style.height = `${maxHeadingHeight}px`;
            });
        }
    }, [items]);

    return (
        <>
            <section
                className="self-stretch  overflow-hidden flex flex-col items-center justify-start pt-[38px] px-5 pb-[50px] box-border gap-[51px] max-w-full text-left text-17xl text-white font-poppins w-full"
                style={{
                    background: `linear-gradient(90deg, ${colors.primaryColor},  ${colors.secondaryColor})`,
                }}
            >
                {/* ******************* */}
                <div className="w-auto max-w-[700px] ">
                    <h3
                        className="self-stretch relative m-auto text-center w-auto"
                        // style={{ color: `${colors.primaryColor}` }}
                        dangerouslySetInnerHTML={{ __html: `${keyTracksData.groupHeading}` }}
                    />
                </div>
                {/* ******************* */}

                {keyTracksData.description && ( // Check if description data is not null
                    <div className="lg:w-[60%] m-auto self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full">
                        <p
                            className="relative text-inherit font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${keyTracksData.description}`,
                            }}
                        />
                    </div>
                )}
                {/* <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 place-items-center gap-[60px] max-w-full text-5xl font-noto-sans p-8 mr-4"> */}
                <div className="flex justify-center items-center max-w-full text-5xl font-noto-sans flex-wrap ">
                    {items &&
                        items.map((item, index) => (
                            <div
                                key={index}
                                className="w-[320px] flex flex-col items-center justify-center pt-[15px] pb-0 pr-[34px] pl-0 box-border m-6 "
                            >
                                <div
                                    className="self-stretch rounded-lg flex flex-row items-start justify-start pt-6 px-6 pb-[21px] relative "
                                    style={{
                                        background: `linear-gradient(180deg, ${colors.fourthColor}, ${colors.fifthColor})`,
                                    }}
                                >
                                    <div
                                        className="w-[60px] relative font-medium inline-block shrink-0 z-[1] text-2xl h-auto"
                                        dangerouslySetInnerHTML={{ __html: item.number }}
                                        ref={(el) => (numbersRefs.current[index] = el)}
                                    />

                                    <div className="h-auto w-[305px] absolute !m-[0] top-[-15px] right-[-26px] text-xl font-poppins">
                                        <div className="  absolute top-[0px] left-[10px] rounded-lg w-full h-full z-[2] border-2 border-solid border-transparent border-l-[120px] border-l-transparent border-t-[70px] border-t-white mt-1 rounded-b-[10px] rounded-tl-lg mr-4"></div>

                                        <div
                                            className="absolute left-[100px] text-transparent !bg-clip-text w-[220px] z-[2] mr-10 p-2 flex items-center h-[75px] line-clamp-1 text-justify-center"
                                            style={{
                                                background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                                            }}
                                            dangerouslySetInnerHTML={{ __html: item.notes }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>
            </section>
        </>
    );
};

export default KeyTracks;




// import React, { useEffect, useRef } from 'react';
// // import htmlToText from 'html-to-text';

// const KeyTracks = ({ keyTracksData, colors }) => {
//     const items = keyTracksData.data;
//     // console.log(htmlToText(keyTracksData.description));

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
//             <section
//                 className="self-stretch  overflow-hidden flex flex-col items-center justify-start pt-[38px] px-5 pb-[50px] box-border gap-[51px] max-w-full text-left text-17xl text-white font-poppins w-full"
//                 // style={{
//                 //     background: `linear-gradient(90deg, ${colors.primaryColor},  ${colors.secondaryColor})`,
//                 // }}
//             >
//                 {/* ******************* */}
//                 <div className="w-auto max-w-[800px] ">
//                     {/* <h3
//                         className="self-stretch relative m-auto text-center w-auto"
//                         // style={{ color: `${colors.primaryColor}` }}
//                         dangerouslySetInnerHTML={{ __html: `${keyTracksData.groupHeading}` }}
//                     /> */}
//                     {/* ******************* */}
//                 {keyTracksData.groupHeading && (
//                     <div className="w-full flex items-center justify-center gap-2 sm:gap-4 md:gap-6 lg:gap-8 px-2 md:px-6 md:mb-10">
//                             {/* Left element */}
//                             <div className="flex-shrink-0">
//                                 <div
//                                     className="w-6 sm:w-12 md:w-20 lg:w-56 rounded-full"
//                                     style={{
//                                         height: "4px",
//                                         clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
//                                         backgroundColor: `${colors.primaryColor || "#deeppink"}`,
//                                     }}
//                                 />
//                             </div>

//                             {/* Heading */}
//                             <div className="text-center max-w-[700px]">
//                                 <h3
//                                     className="m-0 text-sm sm:text-base md:text-xl lg:text-2xl font-semibold"
//                                     style={{ color: `${colors.primaryColor || "#deeppink"}` }}
//                                     dangerouslySetInnerHTML={{ __html: `${keyTracksData.groupHeading}` }}
//                                 />
//                             </div>

//                             {/* Right element */}
//                             <div className="flex-shrink-0">
//                                 <div
//                                     className="w-6 sm:w-12 md:w-20 lg:w-56 rounded-full"
//                                     style={{
//                                         height: "4px",
//                                         clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
//                                         backgroundColor: `${colors.primaryColor || "#deeppink"}`,
//                                     }}
//                                 />
//                             </div>
//                         </div>
//                 )}
//                 </div>
//                 {/* ******************* */}

//                 {keyTracksData.description && ( // Check if description data is not null
//                     <div className="lg:w-[60%] m-auto self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full">
//                         <p
//                             className="relative text-inherit font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${keyTracksData.description}`,
//                             }}
//                         />
//                     </div>
//                 )}
//                 {/* <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 place-items-center gap-[60px] max-w-full text-5xl font-noto-sans p-8 mr-4"> */}
//                 <div className="flex justify-center items-center max-w-full text-5xl font-noto-sans flex-wrap ">
//                     {items &&
//                         items.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="w-[320px] flex flex-col items-center justify-center pt-[15px] pb-0 pr-[34px] pl-0 box-border m-6 "
//                             >
//                                 <div
//                                     className="self-stretch rounded-lg flex flex-row items-start justify-start pt-6 px-6 pb-[21px] relative "
//                                     style={{
//                                         background: `linear-gradient(180deg, ${colors.fourthColor}, ${colors.fifthColor})`,
//                                     }}
//                                 >
//                                     <div
//                                         className="w-[60px] relative font-medium inline-block shrink-0 z-[1] text-2xl h-auto"
//                                         dangerouslySetInnerHTML={{ __html: item.number }}
//                                         ref={(el) => (numbersRefs.current[index] = el)}
//                                     />

//                                     <div className="h-auto w-[305px] absolute !m-[0] top-[-15px] right-[-26px] text-xl font-poppins">
//                                         <div className="  absolute top-[0px] left-[10px] rounded-lg w-full h-full z-[2] border-2 border-solid border-transparent border-l-[120px] border-l-transparent border-t-[70px] border-t-white mt-1 rounded-b-[10px] rounded-tl-lg mr-4"></div>

//                                         <div
//                                             className="absolute left-[100px] text-transparent !bg-clip-text w-[220px] z-[2] mr-10 p-2 flex items-center h-[75px] line-clamp-1 text-justify-center"
//                                             style={{
//                                                 background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
//                                             }}
//                                             dangerouslySetInnerHTML={{ __html: item.notes }}
//                                         />
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                 </div>
//             </section>
//         </>
//     );
// };

// export default KeyTracks;


// import React, { useEffect, useRef } from 'react';
// // import htmlToText from 'html-to-text';

// const KeyTracks = ({ keyTracksData, colors }) => {
//     const items = keyTracksData.data;
//     // console.log(htmlToText(keyTracksData.description));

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
//             <section className="pb-6 sm:pb-8 lg:pb-10 overflow-hidden flex flex-col items-center justify-start w-full my-10">
//                 <div>

//                     {/* Header Section */}
//                     {keyTracksData.groupHeading && (

//                         <div className="w-full flex items-center justify-center gap-1 sm:gap-2 md:gap-3 lg:gap-4 px-2 md:px-6 md:mb-10 lg:mb-10">
//                             {/* Left element */}
//                             <div className="flex-shrink-0">
//                                 <div
//                                     className="w-6 sm:w-12 md:w-20 lg:w-56 rounded-full"
//                                     style={{
//                                         height: "4px",
//                                         clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
//                                         backgroundColor: `${colors.primaryColor || "#deeppink"}`,
//                                     }}
//                                 />
//                             </div>

//                             {/* Heading */}
//                             <div className="text-center max-w-[700px]">
//                                 <h3
//                                     className="m-0 text-sm sm:text-base md:text-xl lg:text-2xl font-semibold"
//                                     style={{ color: `${colors.primaryColor || "#deeppink"}` }}
//                                     dangerouslySetInnerHTML={{ __html: `${keyTracksData.groupHeading}` }}
//                                 />
//                             </div>

//                             {/* Right element */}
//                             <div className="flex-shrink-0">
//                                 <div
//                                     className="w-6 sm:w-12 md:w-20 lg:w-56 rounded-full"
//                                     style={{
//                                         height: "4px",
//                                         clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
//                                         backgroundColor: `${colors.primaryColor || "#deeppink"}`,
//                                     }}
//                                 />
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

//                 {/* Key Tracks Grid */}
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                     {/* Mobile Layout */}
//                     <div className="sm:hidden space-y-6">
//                         {items &&
//                             items.map((item, index) => (
//                                 <div key={index} className="flex flex-col items-center text-center">
//                                     <div className="flex items-center gap-4 mb-3">
//                                         <div className="flex items-center gap-2">
//                                             <div
//                                                 className="font-extrabold text-xl text-gray-900"
//                                                 dangerouslySetInnerHTML={{ __html: item.number }}
//                                                 ref={(el) => (numbersRefs.current[index] = el)}
//                                             />
//                                             <p className="text-sm text-gray-800 font-semibold max-w-[200px]"
//                                                 dangerouslySetInnerHTML={{ __html: item.notes }} />
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))}
//                     </div>

//                     {/* Tablet Layout */}
//                     <div className="hidden sm:grid lg:hidden grid-cols-2 gap-6 md:gap-8">
//                         {items &&
//                             items.map((item, index) => (
//                                 <div key={index} className="flex items-center justify-center">
//                                     <div className="flex items-center gap-4">
//                                         <div className="flex items-center gap-2">
//                                             <div
//                                                 className="font-extrabold text-xl text-gray-900"
//                                                 dangerouslySetInnerHTML={{ __html: item.number }}
//                                                 ref={(el) => (numbersRefs.current[index] = el)}
//                                             />
//                                             <p className="text-sm text-gray-800 font-semibold max-w-[120px]"
//                                                 dangerouslySetInnerHTML={{ __html: item.notes }} />
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))}
//                     </div>

//                     {/* Desktop Layout - 4 items in a row with separators */}
//                     <div className="hidden lg:flex items-center justify-center gap-2 xl:gap-4 2xl:gap-4 max-w-5xl mx-auto">
//                         {items &&
//                             items.map((item, index) => (
//                                 <React.Fragment key={index}>
//                                     <div className="flex items-center gap-2 xl:gap-4">
//                                         <div className="flex items-center gap-2">
//                                             <div
//                                                 className="font-extrabold text-3xl xl:text-4xl text-gray-900"
//                                                 dangerouslySetInnerHTML={{ __html: item.number }}
//                                                 ref={(el) => (numbersRefs.current[index] = el)}
//                                             />
//                                             <p className="text-sm xl:text-base text-gray-800 font-semibold max-w-[140px] xl:max-w-[160px]"
//                                                 dangerouslySetInnerHTML={{ __html: item.notes }} />
//                                         </div>
//                                     </div>

//                                     {/* Separator */}
//                                     {index !== items.length - 1 && (
//                                         <div className="flex-shrink-0 mx-2 xl:mx-1">
//                                             <div
//                                                 className="h-12 xl:h-14 rounded-full"
//                                                 style={{
//                                                     width: "4px",
//                                                     clipPath: "polygon(0 0, 100% 0, 50% 100%)",
//                                                     backgroundColor: `${colors?.primaryColor || 'white'}`
//                                                 }}
//                                             // style={{ backgroundColor: `${colors?.tertiaryColor || 'white'}` }}
//                                             ></div>
//                                         </div>
//                                     )}
//                                 </React.Fragment>
//                             ))}
//                     </div>
//                 </div>
//             </section>
//         </>
//     );
// };

// export default KeyTracks;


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
//             <section className="pb-6 sm:pb-8 lg:pb-10 overflow-hidden flex flex-col items-center justify-start w-full my-0" style={{backgroundColor: `${colors.tertiaryColor}`}}>
//                 <div>
//                     {/* Header Section */}
//                     {keyTracksData.groupHeading && (
//                         // <div className="w-full flex items-center justify-center gap-1 sm:gap-2 md:gap-3 lg:gap-4 px-2 md:px-6 md:mb-10 lg:mb-10">
//                         //     {/* Left element */}
//                         //     <div className="flex-shrink-0">
//                         //         <div
//                         //             className="w-6 sm:w-12 md:w-20 lg:w-56 rounded-full"
//                         //             style={{
//                         //                 height: "4px",
//                         //                 clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
//                         //                 backgroundColor: `${colors.primaryColor || "#deeppink"}`,
//                         //             }}
//                         //         />
//                         //     </div>

//                         //     {/* Heading */}
//                         //     <div className="text-center max-w-[700px]">
//                         //         <h3
//                         //             className="m-0 text-sm sm:text-base md:text-xl lg:text-2xl font-semibold"
//                         //             style={{ color: `${colors.primaryColor || "#deeppink"}` }}
//                         //             dangerouslySetInnerHTML={{ __html: `${keyTracksData.groupHeading}` }}
//                         //         />
//                         //     </div>

//                         //     {/* Right element */}
//                         //     <div className="flex-shrink-0">
//                         //         <div
//                         //             className="w-6 sm:w-12 md:w-20 lg:w-56 rounded-full"
//                         //             style={{
//                         //                 height: "4px",
//                         //                 clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
//                         //                 backgroundColor: `${colors.primaryColor || "#deeppink"}`,
//                         //             }}
//                         //         />
//                         //     </div>
//                         // </div>

//                         <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
//                             />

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
//                                     className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold text-[#012CDB] text-center whitespace-nowrap"
//                                     style={{ fontFamily: "Playfair Display" }}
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

//                 {/* Key Tracks Grid - WhyBeatMatters Style */}
//                 <div className="max-w-5xl mx-auto px-4 text-left">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
//                         {items &&
//                             items.map((item, index) => (
//                                 <div key={index} className="relative flex items-start space-x-6 space-y-10">
//                                     {/* Outlined background number */}
//                                     <div
//                                         className="absolute 
//                                             left-[15px] top-[17px] 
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
//                                         className="text-5xl md:text-6xl lg:text-7xl font-semibold text-black relative z-10"
//                                         ref={(el) => (numbersRefs.current[index] = el)}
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
//                                             className="text-base md:text-md lg:text-lg leading-relaxed text-[#333]"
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




// <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//     {/* Background oversized text */}
//     <h1
//         className="absolute text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[67px] font-semibold opacity-50 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//         style={{
//             fontFamily: "Playfair Display",
//             WebkitTextStroke: "1px #9ca3af",
//             color: "transparent",
//         }}
//         dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
//     />

//     {/* Center bold blue title */}
//     <div className="flex items-center z-10 px-4">
//         {/* Left line */}
//         <div className="relative mr-2 sm:mr-3">
//             <div
//                 className="w-8 sm:w-16 md:w-20 lg:w-30 bg-[#A21B43] rounded-full"
//                 style={{
//                     height: "4px",
//                     clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
//                 }}
//             ></div>
//         </div>

//         <h2
//             className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold text-[#012CDB] text-center whitespace-nowrap"
//             style={{ fontFamily: "Playfair Display" }}
//             dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
//         />

//         {/* Right line */}
//         <div className="relative ml-2 sm:ml-3">
//             <div
//                 className="w-8 sm:w-16 md:w-20 lg:w-30 bg-[#A21B43] rounded-full"
//                 style={{
//                     height: "4px",
//                     clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
//                 }}
//             ></div>
//         </div>
//     </div>
// </div>