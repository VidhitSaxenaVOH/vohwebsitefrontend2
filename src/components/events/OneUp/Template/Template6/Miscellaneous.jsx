// import Image from 'next/image';
// import React from 'react';

// const Miscellaneous = ({ miscellaneous, colors, fontFamily }) => {
//     // console.log("miscellaneous data: ", miscellaneous);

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
//             <section className="self-stretch flex flex-col items-center justify-center pt-0 pb-[10px] box-border max-w-full text-justify text-17xl font-noto-sans lg:pb-[20px] lg:box-border m-auto" style={{backgroundColor: `${colors.sixthColor}`}}>
//                 <div className="w-full flex flex-col items-center justify-center gap-[20px] max-w-full mt-0">
//                     {/* Header Section */}
//                     {miscellaneous.groupHeading && (
//                        <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-6 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-white"
//                                 style={{
//                                     fontFamily: "Dancing Script",
//                                     WebkitTextStroke: "2px #ffffff",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: miscellaneous.groupHeading }}
//                             />

//                             {/* Center bold title */}
//                             <h2
//                                 className="text-2xl sm:text-2xl md:text-3xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4"
//                                 style={{
//                                     fontFamily: "Dancing Script",
//                                     backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                                     WebkitBackgroundClip: "text",
//                                     WebkitTextFillColor: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: miscellaneous.groupHeading }}
//                             />
//                         </div>
//                     )}

//                     {/* Description Section */}
//                     {/* {miscellaneous.description && (
//                         <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-4 box-border max-w-full m-auto">
//                             <p
//                                 className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                                 dangerouslySetInnerHTML={{
//                                     __html: `${miscellaneous.description}`,
//                                 }}
//                             />
//                         </div>
//                     )} */}

//                     {/* Conditionally clickable image */}
//                     {miscellaneous.image && (
//                         <div className="w-[85%] mb-6">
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

//                 {/* Golden Section Divider - Now at the very end */}
//                 <div className="flex justify-center w-full">
//                     <div className="w-full max-w-lg">
//                         {/* Single tapered line */}
//                         <div className="relative flex items-center">
//                             <div className="w-full relative">
//                                 {/* SVG for smooth tapered line */}
//                                 <svg
//                                     width="100%"
//                                     height="3"
//                                     viewBox="0 0 400 8"
//                                     className="w-full"
//                                     preserveAspectRatio="none"
//                                 >
//                                     <defs>
//                                         <linearGradient id="goldGradientMisc" x1="0%" y1="0%" x2="100%" y2="0%">
//                                             <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.1" />
//                                             <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.6" />
//                                             <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
//                                             <stop offset="80%" stopColor="#f59e0b" stopOpacity="0.6" />
//                                             <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
//                                         </linearGradient>
//                                     </defs>
//                                     <ellipse
//                                         cx="200"
//                                         cy="4"
//                                         rx="200"
//                                         ry="4"
//                                         fill="url(#goldGradientMisc)"
//                                     />
//                                 </svg>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>
//         </>
//     );
// };

// export default Miscellaneous;


import Image from 'next/image';
import React from 'react';

const Miscellaneous = ({ miscellaneous, colors, fontFamily }) => {
    // Function to handle button click to open URL
    const handleOpenLink = (imageUrl) => {
        if (imageUrl && imageUrl.trim() !== '') {
            // Open URL in new tab/window
            window.open(imageUrl, '_blank', 'noopener,noreferrer');
        }
    };
    const handleImageClick = (imageUrl) => {
        if (imageUrl && imageUrl.trim() !== '') {
            // Open URL in new tab/window
            window.open(imageUrl, '_blank', 'noopener,noreferrer');
        }
        // If no URL is provided, do nothing (no click action)
    };
    // console.log("Misccccc: ", miscellaneous)
    return (
        <>
            <section className="self-stretch flex flex-col items-center justify-center pt-0 pb-[10px] box-border max-w-full text-justify text-17xl font-noto-sans lg:pb-[20px] lg:box-border m-auto" style={{ backgroundColor: `${colors.sixthColor}` }}>
                <div className="w-full flex flex-col items-center justify-center gap-[20px] max-w-full mt-0">
                    {/* Header Section */}
                    {miscellaneous.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-6 bg-transparent overflow-hidden">
                            {/* Background oversized text */}
                            <h1
                                className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-white hidden sm:block"
                                style={{
                                    fontFamily: "Dancing Script",
                                    WebkitTextStroke: "2px #ffffff",
                                    color: "transparent",
                                }}
                                dangerouslySetInnerHTML={{ __html: miscellaneous.groupHeading }}
                            />

                            {/* Center bold title */}
                            <h2
                                className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4"
                                style={{
                                    fontFamily: "Dancing Script",
                                    backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                }}
                                dangerouslySetInnerHTML={{ __html: miscellaneous.groupHeading }}
                            />
                        </div>
                    )}

                    {/* Image Section with See More Button */}
                    {miscellaneous.image && (
                        <div className="w-[85%] mb-12 flex flex-col items-center">
                            {/* <Image
                                width={1000}
                                height={1000}
                                className="w-full"
                                loading="lazy"
                                alt="Picture of the author"
                                src={miscellaneous.image}
                            /> */}
                            <Image
                                width={1000}
                                height={1000}
                                className={`w-full ${miscellaneous.imageUrl && miscellaneous.imageUrl.trim() !== '' ? 'cursor-pointer hover:opacity-100 transition-opacity' : ''}`}
                                loading="lazy"
                                alt="Picture of the author"
                                src={miscellaneous.image}
                                onClick={() => handleImageClick(miscellaneous.imageUrl)}
                                title={miscellaneous.imageUrl && miscellaneous.imageUrl.trim() !== '' ? 'Click to open link' : ''}
                            />

                            {/* See More Button - Only rendered when imageUrl exists */}
                            {miscellaneous.imageUrl && miscellaneous.imageUrl.trim() !== '' && (
                                <button
                                    onClick={() => handleOpenLink(miscellaneous.imageUrl)}
                                    className="px-[4px] py-[2px] sm:px-[6px] sm:py[4px] md:px-[8px] md:py-[6px] lg:px-6 lg:py-2 bg-transparent font-medium rounded-full shadow-md transition-all text-[16px] md:text-[18px] lg:text-base"
                                    style={{
                                        border: `1px solid ${colors.fourthColor}`,
                                        color: colors.fourthColor,
                                        fontFamily: `${fontFamily.font}`,
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.backgroundColor = colors.fourthColor;
                                        e.target.style.color = 'black';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.backgroundColor = 'transparent';
                                        e.target.style.color = colors.fourthColor;
                                    }}
                                    dangerouslySetInnerHTML={{ __html: miscellaneous.description }}
                                >
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* Golden Section Divider */}
                <div className="flex justify-center w-full">
                    <div className="w-full max-w-lg">
                        <div className="relative flex items-center">
                            <div className="w-full relative">
                                <svg
                                    width="100%"
                                    height="3"
                                    viewBox="0 0 400 8"
                                    className="w-full"
                                    preserveAspectRatio="none"
                                >
                                    <defs>
                                        <linearGradient id="goldGradientMisc" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.1" />
                                            <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.6" />
                                            <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
                                            <stop offset="80%" stopColor="#f59e0b" stopOpacity="0.6" />
                                            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
                                        </linearGradient>
                                    </defs>
                                    <ellipse
                                        cx="200"
                                        cy="4"
                                        rx="200"
                                        ry="4"
                                        fill="url(#goldGradientMisc)"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Miscellaneous;