import Image from 'next/image';
import React from 'react';

const Miscellaneous = ({ miscellaneous, colors }) => {
    // console.log(miscellaneous);
    return (
        <>
            <section className=" self-stretch flex flex-row items-start justify-center pt-0 pb-[51px] box-border max-w-full text-justify text-17xl font-noto-sans lg:pb-[33px] lg:box-border m-auto">
                <div className="w-full flex flex-col items-center justify-center gap-[44px] max-w-full  mt-12 ">
                    {/* ******************* */}
                    {miscellaneous.groupHeading && (
                        <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6">
                            <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto">
                                <div className="flex flex-col items-center justify-center box-border min-w-[175px] max-w-[300px] md:flex-1">
                                    <div
                                        className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                        style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
                                    />
                                </div>
                                <div className="w-auto max-w-[700px] ">
                                    <h3
                                        className="self-stretch relative m-auto text-center w-auto"
                                        // style={{ color: `${colors.primaryColor}` }}
                                        dangerouslySetInnerHTML={{ __html: `${miscellaneous.groupHeading}` }}
                                    />
                                </div>
                                <div className="flex flex-col items-center justify-center box-border min-w-[170px] max-w-[300px] md:flex-1 ">
                                    <div
                                        className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                        style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                    {/* ******************* */}
                    {miscellaneous.description && (
                        <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-4 box-border max-w-full m-auto">
                            <p
                                className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                                dangerouslySetInnerHTML={{
                                    __html: `${miscellaneous.description}`,
                                }}
                            />
                        </div>
                    )}
                    <Image
                        width={1000}
                        height={1000}
                        className="w-full"
                        loading="lazy"
                        alt="Picture of the author"
                        src={miscellaneous.image}
                    />
                </div>
            </section>
        </>
    );
};
export default Miscellaneous;


// import Image from 'next/image';
// import React from 'react';

// const Miscellaneous = ({ miscellaneous, colors }) => {
//     console.log("miscellaneous data: ", miscellaneous);
//     return (
//         <>
//             <section className=" self-stretch flex flex-row items-start justify-center pt-0 pb-[51px] box-border max-w-full text-justify text-17xl font-noto-sans lg:pb-[33px] lg:box-border m-auto">
//                 <div className="w-full flex flex-col items-center justify-center gap-[44px] max-w-full  mt-12 ">
//                     {/* ******************* */}
//                     {miscellaneous.groupHeading && (
//                        <div className="w-full flex items-center justify-center gap-1 sm:gap-2 md:gap-3 lg:gap-4 px-2 md:px-6 md:mb-10 lg:mb-10">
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
//                                     dangerouslySetInnerHTML={{ __html: `${miscellaneous.groupHeading}` }}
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
//                     {/* ******************* */}
//                     {miscellaneous.description && (
//                         <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-4 box-border max-w-full m-auto">
//                             <p
//                                 className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                                 dangerouslySetInnerHTML={{
//                                     __html: `${miscellaneous.description}`,
//                                 }}
//                             />
//                         </div>
//                     )}
//                     <Image
//                         width={1000}
//                         height={1000}
//                         className="w-[80%]"
//                         loading="lazy"
//                         alt="Picture of the author"
//                         src={miscellaneous.image}
//                     />
//                 </div>
//             </section>
//         </>
//     );
// };
// export default Miscellaneous;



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

//     return (
//         <>
//             <section className=" self-stretch flex flex-row items-start justify-center pt-0 pb-[51px] box-border max-w-full text-justify text-17xl font-noto-sans lg:pb-[33px] lg:box-border m-auto" style={{backgroundColor: `${colors.tertiaryColor}`}}>
//                 <div className="w-full flex flex-col items-center justify-center gap-[44px] max-w-full  mt-12 ">
//                     {/* ******************* */}
//                     {miscellaneous.groupHeading && (
//                        <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: miscellaneous.groupHeading }}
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
//                                 className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                                 dangerouslySetInnerHTML={{
//                                     __html: `${miscellaneous.description}`,
//                                 }}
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