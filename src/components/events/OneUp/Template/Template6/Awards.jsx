// import React from 'react';


// const Awards = ({ awardsData, colors, fontFamily }) => {
//     const awards = awardsData.data;

//     return (
//         <>
//             <section className="flex flex-col items-center justify-center max-w-full text-black font-noto-sans">
//                 <div className="w-full flex flex-col items-center justify-start gap-5 border">
//                     {/* ******************* */}
//                     <div className="self-stretch flex flex-col items-center justify-center box-border gap-[8px] max-w-full md:px-6 md:mb-6 md:mt-6">
//                                 <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto">
//                                     <div className="flex flex-col items-center justify-center box-border min-w-[175px] max-w-[300px] md:flex-1">
//                                         <div className="relative mr-2 sm:mr-3">
//                                             <div
//                                                 className="w-8 sm:w-16 md:w-20 lg:w-56 rounded-full"
//                                                 style={{
//                                                     height: '4px',
//                                                     clipPath: 'polygon(0 50%, 100% 0, 100% 100%, 0 50%)',
//                                                     backgroundColor: `${colors?.secondaryColor || '#deeppink'}`
//                                                 }}
//                                             />
//                                         </div>
//                                     </div>
//                                     <div className="w-auto max-w-[700px]">
//                                         <h3
//                                             className="self-stretch relative m-auto mx-0 text-center w-auto mt-0 mb-0"
//                                             style={{ color: `${colors?.primaryColor || '#deeppink'}` }}
//                                             dangerouslySetInnerHTML={{ __html: `${awardsData.groupHeading}` }}
//                                         />
//                                     </div>
//                                     <div className="flex flex-col items-center justify-center px-0 pb-0 box-border min-w-[170px] max-w-[300px] md:flex-1">
//                                         <div className="relative ml-2 sm:ml-3">
//                                             <div
//                                                 className="w-8 sm:w-16 md:w-20 lg:w-56 rounded-full"
//                                                 style={{
//                                                     height: '4px',
//                                                     clipPath: 'polygon(0 0, 100% 50%, 0 100%, 0 0)',
//                                                     backgroundColor: `${colors?.secondaryColor || '#deeppink'}`
//                                                 }}
//                                             />
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                     <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
//                         <p
//                             dangerouslySetInnerHTML={{
//                                 __html: `${awardsData.description}`,
//                             }}
//                         />
//                     </div>
//                     {/* ******************* */}
//                     <div className="w-[100%] flex justify-center items-center flex-wrap m-auto">
//                         {awards.map((discussionItem, index) => (
//                             <div key={index} className="transition-transform duration-300 ease-in-out hover:-translate-y-2 w-full md:w-[85%] flex flex-col md:flex-row items-center md:items-center justify-center box-border p-2 gap-4 md:gap-20 mb-10 ml-4 group">
//                                 <div
//                                     className="w-full md:w-[55%] shadow-2xl border-2 border-solid border-white self-stretch rounded-full flex flex-col items-center justify-center relative h-[115px]"
//                                 >
//                                     <div className="absolute top-[-10px] left-[-20px] ">
//                                         <div className="rounded-bl-3xl rounded-tl-3xl absolute border-2 border-solid w-[150px] z-[2] border-transparent  border-r-[75px] border-r-transparent border-b-[130px] border-b-black"
//                                             style={{
//                                                 borderBottomColor: index % 2 === 0 ? colors.fourthColor : colors.fifthColor,
//                                             }}
//                                             >
//                                             <p className="font-poppins absolute top-[65px] left-2/3 transform -translate-x-1/2 -translate-y-1/2 text-white text-5xl z-10" style={{
//                                                 fontFamily: `${fontFamily}`,
//                                             }}>
//                                                 {String(index + 1).padStart(2, '0')}
//                                             </p>
//                                         </div>
//                                     </div>

//                                     <div className="relative flex items-center px-1 z-[1] lg:w-[60%] w-[60%] h-[100px] lg:ml-8 ml-20">
//                                         <p dangerouslySetInnerHTML={{ __html: discussionItem.organization }} />
//                                     </div>

//                                     <div className="absolute right-5 h-[85px] w-[12%] rounded-r-full hidden sm:block"
//                                         style={{
//                                             background: index % 2 === 0 ? colors.fourthColor : colors.fifthColor,
//                                         }}
//                                     >
//                                         <div className="relative right-[-6px] mt-3 h-[60px] w-[70%] rounded-r-full shadow-[rgba(50,50,93,0.25)_0px_2px_5px_-1px,rgba(0,0,0,0.3)_0px_1px_3px_-1px]"
//                                             style={{
//                                                 background: index % 2 === 0 ? colors.fifthColor : colors.fourthColor,
//                                             }}
//                                         >
//                                         </div>
//                                     </div>
//                                 </div>
//                                 <div className="h-auto md:h-[115px] w-full md:w-[50%] flex justify-center items-center mt-4 md:mt-0 border-[1px] border-solid border-red-700 border-transparent group-hover:border-current rounded-3xl lg:p-0 p-2">
//                                     <p className="line-clamp-4 ml-2" dangerouslySetInnerHTML={{ __html: discussionItem.categorie }} />
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//         </>
//     );
// };

// export default Awards;




// import React from 'react';

// const Awards = ({ awardsData, colors, fontFamily }) => {
//     const awards = awardsData.data;
//     // console.log("awards colors: ", colors)
//     return (
//         <>
//             <section className="flex flex-col items-center justify-center max-w-full text-white font-noto-sans">
//                 <div className="w-full flex flex-col items-center justify-start gap-5" style={{ backgroundColor: `${colors.sixthColor}` }}>
//                     {/* Header Section */}
//                     <div className="relative w-full flex justify-center items-center py-6 sm:py-8 lg:py-6 pb-0 bg-transparent overflow-hidden mb-8 sm:mb-12">
//                         {/* Background oversized text */}
//                         <h1
//                             className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.05em] whitespace-nowrap text-white py-2"
//                             style={{
//                                 fontFamily: "Dancing Script",
//                                 WebkitTextStroke: "1px #ffffff",
//                                 color: "transparent",
//                             }}
//                             dangerouslySetInnerHTML={{ __html: awardsData.groupHeading }}
//                         />

//                         {/* Center bold title */}
//                         <h2
//                             className="text-2xl sm:text-2xl md:text-3xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-2 tracking-wider"
//                             style={{
//                                 fontFamily: "Dancing Script",
//                                 backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                                 WebkitBackgroundClip: "text",
//                                 WebkitTextFillColor: "transparent",
//                             }}
//                             dangerouslySetInnerHTML={{ __html: awardsData.groupHeading }}
//                         />
//                     </div>

//                     {/* Awards Cards Grid - Responsive */}
//                     <div className="w-full max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-6 px-4 sm:px-6 lg:px-8 py-0 pb-16">
//                         {awards.map((discussionItem, index) => (
//                             <div
//                                 key={index}
//                                 className="transition-all duration-300 ease-in-out hover:scale-100"
//                             >
//                                 {/* Outer Card with visible border */}
//                                 <div
//                                     className="rounded-[54px] overflow-hidden shadow-lg h-full flex flex-col"
//                                     style={{
//                                         border: `4px solid ${colors.fourthColor || '#ffffff'}`, // Changed to fifthColor for visibility
//                                         backgroundColor: colors.sixthColor || '#4a5568',
//                                     }}
//                                 >
//                                     {/* Top Section - Award Title */}
//                                     <div
//                                         className="px-2 py-3 sm:px-2 sm:py-4 text-center"
//                                         style={{
//                                             background: `linear-gradient(135deg, ${colors.fifthColor}, ${colors.fifthColor})`,
//                                             // fontFamily: "Dancing Script",
//                                         }}
//                                     >
//                                         <p
//                                             className="text-white font-extrabold text-[10px] sm:text-base leading-slug uppercase tracking-wide line-clamp-6"
//                                             dangerouslySetInnerHTML={{ __html: discussionItem.organization }}
//                                         />
//                                     </div>

//                                     {/* Bottom Section - Awardee Name with top border divider */}
//                                     <div
//                                         className="px-2 py-4 sm:px-6 sm:py-4 flex items-center justify-center flex-grow"
//                                         style={{
//                                             backgroundColor: colors.sixthColor || '#4a5568',
//                                             // borderTop: `4px solid ${colors.fifthColor || '#ffffff'}`, // Added border between sections
//                                         }}
//                                     >
//                                         <p
//                                             className="text-white font-normal text-[8px] sm:text-[14px] text-center leading-snug "
//                                             dangerouslySetInnerHTML={{ __html: discussionItem.categorie }}
//                                         />
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}

//                     </div>

//                     {/* Decorative Line */}
//                     <div className="flex justify-center w-full pb-8">
//                         <div className="w-full max-w-lg">
//                             <div className="relative flex items-center">
//                                 <div className="w-full relative">
//                                     <svg
//                                         width="100%"
//                                         height="3"
//                                         viewBox="0 0 400 8"
//                                         className="w-full"
//                                         preserveAspectRatio="none"
//                                     >
//                                         <defs>
//                                             <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
//                                                 <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.1" />
//                                                 <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.6" />
//                                                 <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
//                                                 <stop offset="80%" stopColor="#f59e0b" stopOpacity="0.6" />
//                                                 <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
//                                             </linearGradient>
//                                         </defs>
//                                         <ellipse
//                                             cx="200"
//                                             cy="4"
//                                             rx="200"
//                                             ry="4"
//                                             fill="url(#goldGradient)"
//                                         />
//                                     </svg>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>
//         </>
//     );
// };

// export default Awards;



import React from 'react';

const Awards = ({ awardsData, colors, fontFamily }) => {
    const awards = awardsData.data;

    return (
        <>
            <section className="flex flex-col items-center justify-center max-w-full text-white font-noto-sans pb-0">
                <div className="w-full flex flex-col items-center justify-start gap-5 py-2" style={{ backgroundColor: `${colors.sixthColor}` }}>
                    {/* Header Section */}
                    <div className="relative w-full flex justify-center items-center py-6 sm:py-8 lg:py-4 bg-transparent overflow-hidden mb-8 sm:mb-12 lg:mt-3">
                        {/* Background oversized text */}
                        <h1
                            className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.015em] whitespace-nowrap text-white py-4 hidden sm:block"
                            style={{
                                fontFamily: "Dancing Script",
                                WebkitTextStroke: "1px #ffffff",
                                color: "transparent",
                            }}
                            dangerouslySetInnerHTML={{ __html: awardsData.groupHeading }}
                        />

                        {/* Center bold title */}
                        <h2
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4 tracking-wider"
                            style={{
                                fontFamily: "Dancing Script",
                                backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                            dangerouslySetInnerHTML={{ __html: awardsData.groupHeading }}
                        />
                    </div>

                    {/* Awards Cards Grid - Responsive */}
                    <div className="w-full max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-6 px-4 sm:px-8 lg:px-8 py-0 pb-10">
                        {awards.map((award, index) => (
                            <div
                                key={index}
                                className="transition-all duration-300 ease-in-out hover:scale-100"
                            >
                                {/* Card with curved borders - setting a fixed aspect ratio for consistency */}
                                <div
                                    className="rounded-[40px] overflow-hidden shadow-lg h-full flex flex-col"
                                    style={{
                                        border: `4px solid ${colors.fourthColor || '#ffffff'}`
                                    }}
                                >
                                    {/* Top Section - Award Title with gold/brown text - Using exact 50% height */}
                                    {/* <div
                                        className="px-3 flex items-center justify-center text-center rounded-t-[30px]"
                                        style={{
                                            backgroundColor: 'white',
                                            height: '110px' // Fixed height for top section
                                        }}
                                    >
                                        <p
                                            className="font-bold text-[10px] md:text-sm leading-tight tracking-wide"
                                            style={{
                                                backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor},${colors.tertiaryColor})`,
                                                WebkitBackgroundClip: "text",
                                                WebkitTextFillColor: "transparent",
                                            }}
                                            dangerouslySetInnerHTML={{ __html: award.organization }}
                                        />
                                    </div> */}
                                    {/* Top Section - Award Title with gold/brown text - Responsive height */}
                                    <div
                                        className="px-3 flex items-center justify-center text-center rounded-t-[30px] bg-white 
             h-[80px] sm:h-[100px] md:h-[100px]"
                                    >
                                        <p
                                            className="font-bold text-[10px] md:text-sm leading-tight tracking-wide"
                                            style={{
                                                backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.tertiaryColor})`,
                                                WebkitBackgroundClip: "text",
                                                WebkitTextFillColor: "transparent",
                                            }}
                                            dangerouslySetInnerHTML={{ __html: award.organization }}
                                        />
                                    </div>


                                    {/* Bottom Section - Awardee Name - Using exact 50% height */}
                                    {/* <div
                                        className="px-3 flex items-center justify-center rounded-b-[40px]"
                                        style={{
                                            backgroundColor: 'transparent',
                                            height: '110px' // Fixed height for bottom section - matching top
                                        }}
                                    >
                                        <p
                                            className="text-white font-bold text-xs sm:text-sm text-center leading-tight tracking-wide"
                                            dangerouslySetInnerHTML={{ __html: award.categorie }}
                                        />
                                    </div> */}
                                    <div
                                        className="px-3 flex items-center justify-center rounded-b-[40px] bg-transparent 
             h-[80px] sm:h-[100px] md:h-[100px]"
                                    >
                                        <p
                                            className="text-white font-bold text-xs sm:text-sm text-center leading-tight tracking-wide"
                                            dangerouslySetInnerHTML={{ __html: award.categorie }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Golden Section Divider */}
                    <div className="flex justify-center w-full pt-2 sm:pt-3">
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
                                            <linearGradient id="goldGradientSchedule" x1="0%" y1="0%" x2="100%" y2="0%">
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
                                            fill="url(#goldGradientSchedule)"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Awards;