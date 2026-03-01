// import Image from 'next/image';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
//     const data = discussionData.data;
//     // console.log("Discussion Data: ", discussionData)
//     return (
//         <div className=" flex flex-col items-center justify-center pt-0 pb-20 px-5 md:pb-28 h-auto" style={{backgroundColor: `${colors.sixthColor}`}}> 
//             <div className="w-full flex flex-col items-center justify-center gap-12 h-auto mt-20">
//                 {/* Group Heading */}
//                 <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6">
//                     <div className="w-auto max-w-[700px] ">
//                         <h3
//                             className="self-stretch relative m-auto  w-auto"
//                             style={{ color: `${colors.primaryColor}` }}
//                             dangerouslySetInnerHTML={{ __html: `${discussionData.groupHeading}` }}
//                         />
//                     </div>
//                 </div>
//                 {discussionData.description && (// Check if description data is not null}
//                     <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
//                         <p
//                             dangerouslySetInnerHTML={{
//                                 __html: `${discussionData.description}`,
//                             }}
//                         />
//                     </div>
//                 )}
//                 <div className="flex flex-wrap justify-center gap-6 w-[90%] mx-auto my-8">
//                     {data.map((item, index) => (
//                         <div
//                             key={index}
//                             className="flex flex-col items-center justify-center rounded-3xl w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] hover:transform hover:rotate-3 transition-transform duration-300 ease-in-out shadow-[0_2px_5px_-1px_rgba(50,50,93,0.25),0_1px_3px_-1px_rgba(0,0,0,0.3)]" >
//                             <div className=" text-3xl mb-4 p-6" style={{ fontFamily: `${fontFamily.font}` }}>
//                                 <p className="font-bold">STEP {(index + 1).toString().padStart(2, '0')}</p>
//                             </div>
//                             <div className="mb-6 px-6 border">
//                                 <p dangerouslySetInnerHTML={{ __html: item.heading }} />
//                             </div>
//                             <div className=" p-4 rounded-3xl w-[100%] mt-auto flex justify-center items-center h-[20vh]" style={{
//                                 background: `linear-gradient(90deg, ${colors.sixthColor}, ${colors.fourthColor})`,
//                             }}>
//                                 <Image
//                                     src={item.icon}
//                                     alt={`Step ${index + 1} icon`}
//                                     width={40}
//                                     height={40}
//                                     quality={100}
//                                     className="w-20 h-20 hover:scale-110 transgestion duration-300 ease-in-out"
//                                 />
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default KeyDiscussionPoints;

// import Image from 'next/image';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
//     const data = discussionData.data;
//     // console.log("Discussion Data: ", discussionData)
//     return (
//         <div className=" flex flex-col items-center justify-center pt-0 pb-20 px-5 md:pb-28 h-auto" style={{ backgroundColor: `${colors.sixthColor}` }}>
//             <div className="w-full flex flex-col items-center justify-center h-auto mt-10">
//                 {/* Group Heading */}
//                 <div className="relative w-full flex justify-center items-center py-6 sm:py-8 lg:py-4 bg-transparent overflow-hidden mb-8 sm:mb-12">
//                     {/* Background oversized text */}
//                     <h1
//                         className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.15em] whitespace-nowrap text-white py-2"
//                         style={{
//                             fontFamily: "Dancing Script",
//                             WebkitTextStroke: "1px #ffffff",
//                             color: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                     />

//                     {/* Center bold title */}
//                     <h2
//                         className="text-2xl sm:text-2xl md:text-3xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4 tracking-wider"
//                         style={{
//                             fontFamily: "Dancing Script",
//                             backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                             WebkitBackgroundClip: "text",
//                             WebkitTextFillColor: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                     />
//                 </div>
//                 {/* {discussionData.description && (// Check if description data is not null}
//                     <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
//                         <p
//                             dangerouslySetInnerHTML={{
//                                 __html: `${discussionData.description}`,
//                             }}
//                         />
//                     </div>
//                 )} */}
//                 <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto my-8">
//                     {data.map((item, index) => (
//                         <div
//                             key={index}
//                             className="flex flex-col items-center justify-center rounded-3xl w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] hover:transform hover:rotate-3 transition-transform duration-300 ease-in-out shadow-[0_2px_5px_-1px_rgba(50,50,93,0.25),0_1px_3px_-1px_rgba(0,0,0,0.3)]" >
//                             {/* <div className=" text-3xl mb-4 p-6" style={{ fontFamily: `${fontFamily.font}` }}>
//                                 <p className="font-bold text-white">STEP {(index + 1).toString().padStart(2, '0')}</p>
//                             </div> */}
//                             {/* <div className="mb-6 px-6">
//                                 <p dangerouslySetInnerHTML={{ __html: item.heading }} />
//                             </div>
//                             <div className="mb-6 px-6 ">
//                                 <p dangerouslySetInnerHTML={{ __html: item.description}} />
//                             </div> */}
//                             <div className=" p-4 rounded-3xl w-[100%] mt-auto flex justify-center items-center h-[20vh]" style={{
//                                 background: `linear-gradient(120deg, ${colors.tertiaryColor}, ${colors.fourthColor},  ${colors.tertiaryColor})`,
//                             }}>
//                                 {/* <Image
//                                     src={item.icon}
//                                     alt={`Step ${index + 1} icon`}
//                                     width={40}
//                                     height={40}
//                                     quality={100}
//                                     className="w-20 h-20 hover:scale-110 transgestion duration-300 ease-in-out"
//                                 /> */}
//                                 <div className='flex flex-col justify-center'>
//                                     <div className="mb-6 px-6">
//                                         <p dangerouslySetInnerHTML={{ __html: item.heading }} />
//                                     </div>
//                                     {/* <div className="mb-6 px-6 ">
//                                         <p dangerouslySetInnerHTML={{ __html: item.description }} />
//                                     </div> */}
//                                 </div>

//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default KeyDiscussionPoints;


// import Image from 'next/image';
// import React from 'react';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
//     const data = discussionData.data;
    
//     return (
//         <div className="flex flex-col items-center justify-center pt-0 pb-10 px-5 md:pb-10 h-auto" style={{ backgroundColor: `${colors.sixthColor}` }}>
//             <div className="w-full flex flex-col items-center justify-center h-auto mt-10">
//                 {/* Group Heading */}
//                 <div className="relative w-full flex justify-center items-center py-6 sm:py-8 lg:py-4 bg-transparent overflow-hidden mb-8 sm:mb-12">
//                     {/* Background oversized text */}
//                     <h1
//                         className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.15em] whitespace-nowrap text-white py-2"
//                         style={{
//                             fontFamily: "Dancing Script",
//                             WebkitTextStroke: "1px #ffffff",
//                             color: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                     />

//                     {/* Center bold title */}
//                     <h2
//                         className="text-2xl sm:text-2xl md:text-3xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4 tracking-wider"
//                         style={{
//                             fontFamily: "Dancing Script",
//                             backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                             WebkitBackgroundClip: "text",
//                             WebkitTextFillColor: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                     />
//                 </div>

//                 {/* Description section (commented out but kept for reference) */}
//                 {/* {discussionData.description && (
//                     <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
//                         <p
//                             dangerouslySetInnerHTML={{
//                                 __html: `${discussionData.description}`,
//                             }}
//                         />
//                     </div>
//                 )} */}

//                 {/* Cards container */}
//                 <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto my-0 mb-20">
//                     {data.map((item, index) => (
//                         <div
//                             key={index}
//                             className="flex flex-col items-center justify-center w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
//                         >
//                             {/* Card with hover animation from Participate component */}
//                             <div
//                                 className="w-full h-[25vh] shadow-xl hover:shadow-[0_2px_4px_rgba(0,0,0,0.4),0_7px_13px_-3px_rgba(0,0,0,0.3),inset_0_-3px_0_rgba(0,0,0,0.2)] flex items-center justify-center px-4 rounded-tl-[40px] rounded-br-[40px] hover:rounded-tl-[0px] hover:rounded-br-[0px] hover:rounded-tr-[40px] hover:rounded-bl-[40px] transition-all duration-500 ease-in-out transform hover:scale-105 cursor-pointer"
//                                 style={{
//                                     background: index % 2 !== 0
//                                         ? `linear-gradient(180deg, ${colors.tertiaryColor}, ${colors.fourthColor})`
//                                         : `linear-gradient(90deg, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                                     animationDelay: `${index * 0.1}s`,
//                                     opacity: 0,
//                                     animation: 'fadeIn 0.5s ease-out forwards',
//                                 }}
//                             >
//                                 {/* Content with heading from original KeyDiscussionPoints */}
//                                 <div className='flex flex-col justify-center items-center'>
//                                     <div className="mb-0 px-6">
//                                         <p className="text-center" dangerouslySetInnerHTML={{ __html: item.heading }} />
//                                     </div>
//                                     {/* Description from original is kept commented out for reference */}
//                                     {/* <div className="mb-6 px-6">
//                                         <p dangerouslySetInnerHTML={{ __html: item.description }} />
//                                     </div> */}
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Golden Section Divider */}
//                     <div className="flex justify-center w-full pt-2 sm:pt-3">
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
//                                             <linearGradient id="goldGradientSchedule" x1="0%" y1="0%" x2="100%" y2="0%">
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
//                                             fill="url(#goldGradientSchedule)"
//                                         />
//                                     </svg>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//             </div>
//         </div>
//     );
// };

// export default KeyDiscussionPoints;


// import Image from 'next/image';
// import React, { useState } from 'react';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
//     const data = discussionData.data;
//     // State to track which popup is open (if any)
//     const [openPopup, setOpenPopup] = useState(null);
    
//     // Function to open popup
//     const handleOpenPopup = (index) => {
//         setOpenPopup(index);
//     };
    
//     // Function to close popup
//     const handleClosePopup = () => {
//         setOpenPopup(null);
//     };

//     // console.log("Discussion points data: ", discussionData)
    
//     return (
//         <div className="flex flex-col items-center justify-center pt-0 pb-10 px-5 md:pb-10 h-auto" style={{ backgroundColor: `${colors.sixthColor}` }}>
//             <div className="w-full flex flex-col items-center justify-center h-auto mt-10">
//                 {/* Group Heading */}
//                 <div className="relative w-full flex justify-center items-center py-6 sm:py-8 lg:py-4 bg-transparent overflow-hidden mb-8 sm:mb-12">
//                     {/* Background oversized text */}
//                     <h1
//                         className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.005em] whitespace-nowrap text-white py-2"
//                         style={{
//                             fontFamily: "Dancing Script",
//                             WebkitTextStroke: "1px #ffffff",
//                             color: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                     />

//                     {/* Center bold title */}
//                     <h2
//                         className="text-2xl sm:text-2xl md:text-3xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4 tracking-wider"
//                         style={{
//                             fontFamily: "Dancing Script",
//                             backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                             WebkitBackgroundClip: "text",
//                             WebkitTextFillColor: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                     />
//                 </div>

//                 {/* Cards container */}
//                 <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto my-0 mb-20">
//                     {data.map((item, index) => (
//                         <div
//                             key={index}
//                             className="flex flex-col items-center justify-center w-[85%] sm:w-[calc(50%-22px)] lg:w-[calc(25%-18px)]"
//                         >
//                             {/* Card with hover animation from Participate component */}
//                             <div
//                                 className="w-full h-[12vh] md:h-[15vh] lg:h-[25vh] shadow-xl hover:shadow-[0_2px_4px_rgba(0,0,0,0.4),0_7px_13px_-3px_rgba(0,0,0,0.3),inset_0_-3px_0_rgba(0,0,0,0.2)] flex items-center justify-center px-4 rounded-tl-[40px] rounded-br-[40px] hover:rounded-tl-[0px] hover:rounded-br-[0px] hover:rounded-tr-[40px] hover:rounded-bl-[40px] transition-all duration-500 ease-in-out transform hover:scale-105 cursor-pointer"
//                                 style={{
//                                     background: index % 2 !== 0
//                                         ? `linear-gradient(180deg, ${colors.tertiaryColor}, ${colors.fourthColor})`
//                                         : `linear-gradient(90deg, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                                     animationDelay: `${index * 0.1}s`,
//                                     opacity: 0,
//                                     animation: 'fadeIn 0.5s ease-out forwards',
//                                 }}
//                                 onClick={() => handleOpenPopup(index)}
//                             >
//                                 {/* Content with heading from original KeyDiscussionPoints */}
//                                 <div className='flex flex-col justify-center items-center'>
//                                     <div className="mb-0 px-6">
//                                         <p className="text-center text-sm md:text-base text-white font-semibold" dangerouslySetInnerHTML={{ __html: item.heading }} />
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Popup Modal */}
//                 {/* {openPopup !== null && (
//                     <div 
//                         className="fixed inset-0 flex items-center justify-center z-50"
//                         style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
//                         onClick={handleClosePopup}
//                     >
//                         <div 
//                             className="bg-white rounded-lg p-8 max-w-md w-11/12 max-h-[80vh] overflow-y-auto"
//                             style={{
//                                 background: `linear-gradient(135deg, ${colors.primaryColor}22, ${colors.secondaryColor}44)`,
//                                 backdropFilter: 'blur(8px)',
//                                 border: `1px solid ${colors.tertiaryColor}66`,
//                                 boxShadow: `0 10px 25px ${colors.primaryColor}33`
//                             }}
//                             onClick={(e) => e.stopPropagation()}
//                         >
//                             <div className="flex justify-between items-start mb-4">
//                                 <h3 
//                                     className="text-xl font-bold"
//                                     style={{ color: colors.tertiaryColor }}
//                                     dangerouslySetInnerHTML={{ __html: data[openPopup].heading }}
//                                 />
//                                 <button
//                                     onClick={handleClosePopup}
//                                     className="text-gray-400 hover:text-gray-600 focus:outline-none"
//                                 >
//                                     <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
//                                     </svg>
//                                 </button>
//                             </div>
//                             <div className="mt-4">
//                                 <p 
//                                     className="text-base"
//                                     style={{ color: colors.fourthColor }}
//                                     dangerouslySetInnerHTML={{ __html: data[openPopup].description}}
//                                     // dangerouslySetInnerHTML={{ __html: data[openPopup].description || "No description available." }}
//                                 />
//                                 <p 
//                                     className="text-base"
//                                     style={{ color: colors.fourthColor }}
//                                     dangerouslySetInnerHTML={{ __html: data[openPopup].url}}
//                                     // dangerouslySetInnerHTML={{ __html: data[openPopup].url || "No link available." }}
//                                 />
//                             </div>
//                         </div>
//                     </div>
//                 )} */}

//                 {/* Golden Section Divider */}
//                 <div className="flex justify-center w-full pt-2 sm:pt-3">
//                     <div className="w-full max-w-lg">
//                         <div className="relative flex items-center">
//                             <div className="w-full relative">
//                                 <svg
//                                     width="100%"
//                                     height="3"
//                                     viewBox="0 0 400 8"
//                                     className="w-full"
//                                     preserveAspectRatio="none"
//                                 >
//                                     <defs>
//                                         <linearGradient id="goldGradientSchedule" x1="0%" y1="0%" x2="100%" y2="0%">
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
//                                         fill="url(#goldGradientSchedule)"
//                                     />
//                                 </svg>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default KeyDiscussionPoints;
import Image from 'next/image';
import React, { useState } from 'react';

const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
    const data = discussionData.data;

    // Track which popup is open
    const [openPopup, setOpenPopup] = useState(null);

    const handleOpenPopup = (index) => {
        setOpenPopup(index);
    };

    const handleClosePopup = () => {
        setOpenPopup(null);
    };

    return (
        <div
            className="flex flex-col items-center justify-center pt-0 pb-0 px-5 md:pb-10 h-auto"
            style={{ backgroundColor: `${colors.sixthColor}` }}
        >
            <div className="w-full flex flex-col items-center justify-center h-auto mt-0 sm:mt-10">

                {/* Group Heading */}
                <div className="relative w-full flex justify-center items-center py-6 sm:py-8 lg:py-4 bg-transparent overflow-hidden mb-8 sm:mb-12">
                    <h1
                        className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.005em] whitespace-nowrap text-white py-2 hidden sm:block"
                        style={{
                            fontFamily: "Dancing Script",
                            WebkitTextStroke: "1px #ffffff",
                            color: "transparent",
                        }}
                        dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
                    />

                    <h2
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4 tracking-wider"
                        style={{
                            fontFamily: "Dancing Script",
                            backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                        dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
                    />
                </div>

                {/* Cards Container */}
                <div
                    className="
                        grid grid-cols-2 gap-6
                        md:flex md:flex-wrap md:justify-center
                        max-w-6xl mx-auto mb-20
                    "
                >
                    {data.map((item, index) => (
                        <div
                            key={index}
                            className="
                                flex flex-col items-center justify-center
                                w-full
                                md:w-[calc(50%-22px)]
                                lg:w-[calc(25%-18px)]
                            "
                        >
                            {/* Card */}
                            <div
                                className="
                                    w-full
                                    h-[12vh] md:h-[15vh] lg:h-[25vh]
                                    shadow-xl
                                    hover:shadow-[0_2px_4px_rgba(0,0,0,0.4),0_7px_13px_-3px_rgba(0,0,0,0.3),inset_0_-3px_0_rgba(0,0,0,0.2)]
                                    flex items-center justify-center px-4
                                    rounded-tl-[40px] rounded-br-[40px]
                                    hover:rounded-tl-[0px] hover:rounded-br-[0px]
                                    hover:rounded-tr-[40px] hover:rounded-bl-[40px]
                                    transition-all duration-500 ease-in-out
                                    transform hover:scale-105
                                    cursor-pointer
                                "
                                style={{
                                    background:
                                        index % 2 !== 0
                                            ? `linear-gradient(180deg, ${colors.tertiaryColor}, ${colors.fourthColor})`
                                            : `linear-gradient(90deg, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                                    animationDelay: `${index * 0.1}s`,
                                    opacity: 0,
                                    animation: 'fadeIn 0.5s ease-out forwards',
                                }}
                                onClick={() => handleOpenPopup(index)}
                            >
                                <div className="flex flex-col justify-center items-center">
                                    <div className="px-2 sm:px-6">
                                        <p
                                            className="text-center text-xs sm:text-sm md:text-base lg:text-lg text-white font-semibold"
                                            dangerouslySetInnerHTML={{ __html: item.heading }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Golden Divider */}
                <div className="flex justify-center w-full pt-2 sm:pt-3">
                    <div className="w-full max-w-lg">
                        <svg width="100%" height="3" viewBox="0 0 400 8" preserveAspectRatio="none">
                            <defs>
                                <linearGradient id="goldGradientSchedule" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.1" />
                                    <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.6" />
                                    <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
                                    <stop offset="80%" stopColor="#f59e0b" stopOpacity="0.6" />
                                    <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
                                </linearGradient>
                            </defs>
                            <ellipse cx="200" cy="4" rx="200" ry="4" fill="url(#goldGradientSchedule)" />
                        </svg>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default KeyDiscussionPoints;



// import Image from 'next/image';
// import React, { useState } from 'react';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
//     const data = discussionData.data;
//     const [openPopup, setOpenPopup] = useState(null);
    
//     const handleOpenPopup = (index) => {
//         setOpenPopup(index);
//     };
    
//     const handleClosePopup = () => {
//         setOpenPopup(null);
//     };
    
//     return (
//         <div className="flex flex-col items-center justify-center pt-0 pb-10 px-5 md:pb-10 h-auto" style={{ backgroundColor: `${colors.sixthColor}` }}>
//             <div className="w-full flex flex-col items-center justify-center h-auto mt-10">
//                 {/* Group Heading */}
//                 <div className="relative w-full flex justify-center items-center py-6 sm:py-8 lg:py-4 bg-transparent overflow-hidden mb-8 sm:mb-12">
//                     <h1
//                         className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.005em] whitespace-nowrap text-white py-2"
//                         style={{
//                             fontFamily: "Dancing Script",
//                             WebkitTextStroke: "1px #ffffff",
//                             color: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                     />
//                     <h2
//                         className="text-2xl sm:text-2xl md:text-3xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4 tracking-wider"
//                         style={{
//                             fontFamily: "Dancing Script",
//                             backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                             WebkitBackgroundClip: "text",
//                             WebkitTextFillColor: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                     />
//                 </div>

//                 {/* Cards container */}
//                 <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto my-0 mb-20">
//                     {data.map((item, index) => (
//                         <div
//                             key={index}
//                             className="flex flex-col items-center justify-center w-[85%] sm:w-[calc(50%-22px)] lg:w-[calc(25%-18px)]"
//                         >
//                             {/* Card with new UI matching the uploaded image */}
//                             <div
//                                 className="relative w-full h-[14vh] md:h-[18vh] lg:h-[24vh] flex items-center justify-center cursor-pointer group overflow-hidden"
//                                 style={{
//                                     background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%)',
//                                     borderRadius: '20px',
//                                     border: `3px solid #CE9C08`,
//                                     boxShadow: `0 0 20px ${colors.tertiaryColor || '#d4a528'}33, inset 0 0 60px rgba(0,0,0,0.5)`,
//                                     transition: 'all 0.4s ease-in-out',
//                                 }}
//                                 onClick={() => handleOpenPopup(index)}
//                                 onMouseEnter={(e) => {
//                                     e.currentTarget.style.boxShadow = `0 0 30px ${colors.tertiaryColor || '#d4a528'}66, inset 0 0 60px rgba(0,0,0,0.5)`;
//                                     e.currentTarget.style.transform = 'scale(1.03)';
//                                 }}
//                                 onMouseLeave={(e) => {
//                                     e.currentTarget.style.boxShadow = `0 0 20px ${colors.tertiaryColor || '#d4a528'}33, inset 0 0 60px rgba(0,0,0,0.5)`;
//                                     e.currentTarget.style.transform = 'scale(1)';
//                                 }}
//                             >
//                                 {/* Decorative curved lines */}
//                                 <svg
//                                     className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
//                                     viewBox="0 0 300 200"
//                                     preserveAspectRatio="none"
//                                 >
//                                     <path
//                                         d="M 50 0 Q 150 100 50 200"
//                                         fill="none"
//                                         stroke={colors.tertiaryColor || '#d4a528'}
//                                         strokeWidth="1"
//                                         opacity="0.4"
//                                     />
//                                     <path
//                                         d="M 250 0 Q 150 100 250 200"
//                                         fill="none"
//                                         stroke={colors.tertiaryColor || '#d4a528'}
//                                         strokeWidth="1"
//                                         opacity="0.3"
//                                     />
//                                 </svg>

//                                 {/* Floating particles */}
//                                 <div className="absolute inset-0 pointer-events-none overflow-hidden">
//                                     {[...Array(8)].map((_, i) => (
//                                         <div
//                                             key={i}
//                                             className="absolute rounded-full"
//                                             style={{
//                                                 width: `${2 + Math.random() * 3}px`,
//                                                 height: `${2 + Math.random() * 3}px`,
//                                                 backgroundColor: colors.tertiaryColor || '#d4a528',
//                                                 opacity: 0.3 + Math.random() * 0.4,
//                                                 top: `${10 + Math.random() * 80}%`,
//                                                 left: `${10 + Math.random() * 80}%`,
//                                                 animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
//                                                 animationDelay: `${Math.random() * 2}s`,
//                                             }}
//                                         />
//                                     ))}
//                                 </div>

//                                 {/* Corner accent glow */}
//                                 <div
//                                     className="absolute top-0 left-0 w-24 h-24 pointer-events-none"
//                                     style={{
//                                         background: `radial-gradient(circle at top left, ${colors.tertiaryColor || '#d4a528'}15 0%, transparent 70%)`,
//                                     }}
//                                 />
//                                 <div
//                                     className="absolute bottom-0 right-0 w-24 h-24 pointer-events-none"
//                                     style={{
//                                         background: `radial-gradient(circle at bottom right, ${colors.tertiaryColor || '#d4a528'}15 0%, transparent 70%)`,
//                                     }}
//                                 />

//                                 {/* Content */}
//                                 <div className='flex flex-col justify-center items-center px-6 z-10'>
//                                     <p 
//                                         className="text-center text-sm md:text-base lg:text-lg text-white font-bold tracking-wide"
//                                         style={{
//                                             textShadow: '0 2px 4px rgba(0,0,0,0.5)',
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: item.heading }} 
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Golden Section Divider */}
//                 <div className="flex justify-center w-full pt-2 sm:pt-3">
//                     <div className="w-full max-w-lg">
//                         <div className="relative flex items-center">
//                             <div className="w-full relative">
//                                 <svg
//                                     width="100%"
//                                     height="3"
//                                     viewBox="0 0 400 8"
//                                     className="w-full"
//                                     preserveAspectRatio="none"
//                                 >
//                                     <defs>
//                                         <linearGradient id="goldGradientSchedule" x1="0%" y1="0%" x2="100%" y2="0%">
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
//                                         fill="url(#goldGradientSchedule)"
//                                     />
//                                 </svg>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* CSS for floating animation */}
//
//         </div>
//     );
// };

// export default KeyDiscussionPoints;



// import Image from 'next/image';
// import React, { useState } from 'react';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
//     const data = discussionData.data;
//     const [openPopup, setOpenPopup] = useState(null);
    
//     const handleOpenPopup = (index) => {
//         setOpenPopup(index);
//     };
    
//     const handleClosePopup = () => {
//         setOpenPopup(null);
//     };

//     // Generate unique IDs for each card's gradients
//     const getGradientId = (index, type) => `card-${index}-${type}`;
    
//     return (
//         <div className="flex flex-col items-center justify-center pt-0 pb-10 px-5 md:pb-10 h-auto" style={{ backgroundColor: `${colors.sixthColor}` }}>
//             <div className="w-full flex flex-col items-center justify-center h-auto mt-10">
//                 {/* Group Heading */}
//                 <div className="relative w-full flex justify-center items-center py-6 sm:py-8 lg:py-4 bg-transparent overflow-hidden mb-8 sm:mb-12">
//                     <h1
//                         className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.005em] whitespace-nowrap text-white py-2"
//                         style={{
//                             fontFamily: "Dancing Script",
//                             WebkitTextStroke: "1px #ffffff",
//                             color: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                     />
//                     <h2
//                         className="text-2xl sm:text-2xl md:text-3xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4 tracking-wider"
//                         style={{
//                             fontFamily: "Dancing Script",
//                             backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                             WebkitBackgroundClip: "text",
//                             WebkitTextFillColor: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                     />
//                 </div>

//                 {/* Cards container */}
//                 <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto my-0 mb-20">
//                     {data.map((item, index) => (
//                         <div
//                             key={index}
//                             className="flex flex-col items-center justify-center w-[85%] sm:w-[calc(50%-22px)] lg:w-[calc(25%-18px)]"
//                         >
//                             {/* Card with fading border effect */}
//                             <div
//                                 className="relative w-full h-[14vh] md:h-[18vh] lg:h-[24vh] flex items-center justify-center cursor-pointer group overflow-hidden"
//                                 style={{
//                                     borderRadius: '20px',
//                                     transition: 'all 0.4s ease-in-out',
//                                 }}
//                                 onClick={() => handleOpenPopup(index)}
//                                 onMouseEnter={(e) => {
//                                     e.currentTarget.style.transform = 'scale(1.03)';
//                                 }}
//                                 onMouseLeave={(e) => {
//                                     e.currentTarget.style.transform = 'scale(1)';
//                                 }}
//                             >
//                                 {/* SVG for fading border effect */}
//                                 <svg
//                                     className="absolute inset-0 w-full h-full pointer-events-none"
//                                     preserveAspectRatio="none"
//                                     style={{ borderRadius: '20px' }}
//                                 >
//                                     <defs>
//                                         {/* Gradient for side borders - fades from top to bottom */}
//                                         <linearGradient id={getGradientId(index, 'side')} x1="0%" y1="0%" x2="0%" y2="100%">
//                                             {/* <stop offset="0%" stopColor={colors.tertiaryColor || '#d4a528'} stopOpacity="1" /> */}
//                                             <stop offset="0%" stopColor={'#CE9C08'} stopOpacity="1" />
//                                             <stop offset="50%" stopColor={colors.tertiaryColor || '#d4a528'} stopOpacity="0.4" />
//                                             <stop offset="80%" stopColor={colors.tertiaryColor || '#d4a528'} stopOpacity="0.1" />
//                                             <stop offset="100%" stopColor={colors.tertiaryColor || '#d4a528'} stopOpacity="0" />
//                                         </linearGradient>
//                                     </defs>
                                    
//                                     {/* Top border - solid golden with rounded corners */}
//                                     <rect
//                                         x="1.5"
//                                         y="1.5"
//                                         width="calc(100% - 3px)"
//                                         height="calc(100% - 3px)"
//                                         rx="20"
//                                         ry="20"
//                                         fill="none"
//                                         stroke={`url(#${getGradientId(index, 'side')})`}
//                                         strokeWidth="3"
//                                     />
//                                 </svg>

//                                 {/* Inner card background with golden gradient from bottom */}
//                                 <div
//                                     className="absolute inset-[3px]"
//                                     style={{
//                                         borderRadius: '17px',
//                                         background: `
//                                             linear-gradient(to top, ${colors.tertiaryColor || '#d4a528'}18 0%, ${colors.tertiaryColor || '#d4a528'}08 15%, transparent 40%),
//                                             linear-gradient(to top, #1a1a2e 0%, #16213e 50%, #0f0f23 100%)
//                                         `,
//                                     }}
//                                 />

//                                 {/* Floating particles */}
//                                 <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ borderRadius: '20px' }}>
//                                     {[...Array(6)].map((_, i) => (
//                                         <div
//                                             key={i}
//                                             className="absolute rounded-full"
//                                             style={{
//                                                 width: `${2 + Math.random() * 2}px`,
//                                                 height: `${2 + Math.random() * 2}px`,
//                                                 backgroundColor: colors.tertiaryColor || '#d4a528',
//                                                 opacity: 0.4 + Math.random() * 0.3,
//                                                 top: `${15 + Math.random() * 70}%`,
//                                                 left: `${15 + Math.random() * 70}%`,
//                                                 animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
//                                                 animationDelay: `${Math.random() * 2}s`,
//                                             }}
//                                         />
//                                     ))}
//                                 </div>

//                                 {/* Content */}
//                                 <div className='flex flex-col justify-center items-center px-6 z-10'>
//                                     <p 
//                                         className="text-center text-sm md:text-base lg:text-base text-white font-bold tracking-wide"
//                                         style={{
//                                             textShadow: '0 2px 4px rgba(0,0,0,0.5)',
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: item.heading }} 
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Golden Section Divider */}
//                 <div className="flex justify-center w-full pt-2 sm:pt-3">
//                     <div className="w-full max-w-lg">
//                         <div className="relative flex items-center">
//                             <div className="w-full relative">
//                                 <svg
//                                     width="100%"
//                                     height="3"
//                                     viewBox="0 0 400 8"
//                                     className="w-full"
//                                     preserveAspectRatio="none"
//                                 >
//                                     <defs>
//                                         <linearGradient id="goldGradientSchedule" x1="0%" y1="0%" x2="100%" y2="0%">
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
//                                         fill="url(#goldGradientSchedule)"
//                                     />
//                                 </svg>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* CSS for floating animation */}
//
//         </div>
//     );
// };

// export default KeyDiscussionPoints;


// import Image from 'next/image';
// import React, { useState } from 'react';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily, cardBgImage }) => {
//     const data = discussionData.data;
//     const [openPopup, setOpenPopup] = useState(null);
    
//     const handleOpenPopup = (index) => {
//         setOpenPopup(index);
//     };
    
//     const handleClosePopup = () => {
//         setOpenPopup(null);
//     };

//     // Generate unique IDs for each card's gradients
//     const getGradientId = (index, type) => `card-${index}-${type}`;

//     // Default background image (can be overridden via props or item.bgImage)
//     const defaultBgImage = cardBgImage || '/Category background.png';
    
//     return (
//         <div className="flex flex-col items-center justify-center pt-0 pb-10 px-5 md:pb-10 h-auto" style={{ backgroundColor: `${colors.sixthColor}` }}>
//             <div className="w-full flex flex-col items-center justify-center h-auto mt-10">
//                 {/* Group Heading */}
//                 <div className="relative w-full flex justify-center items-center py-6 sm:py-8 lg:py-4 bg-transparent overflow-hidden mb-8 sm:mb-12">
//                     <h1
//                         className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.005em] whitespace-nowrap text-white py-2"
//                         style={{
//                             fontFamily: "Dancing Script",
//                             WebkitTextStroke: "1px #ffffff",
//                             color: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                     />
//                     <h2
//                         className="text-2xl sm:text-2xl md:text-3xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4 tracking-wider"
//                         style={{
//                             fontFamily: "Dancing Script",
//                             backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                             WebkitBackgroundClip: "text",
//                             WebkitTextFillColor: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                     />
//                 </div>

//                 {/* Cards container */}
//                 <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto my-0 mb-20">
//                     {data.map((item, index) => (
//                         <div
//                             key={index}
//                             className="flex flex-col items-center justify-center w-[85%] sm:w-[calc(50%-22px)] lg:w-[calc(25%-18px)]"
//                         >
//                             {/* Card with fading border effect */}
//                             <div
//                                 className="relative w-full h-[14vh] md:h-[18vh] lg:h-[20vh] flex items-center justify-center cursor-pointer group overflow-hidden"
//                                 style={{
//                                     borderRadius: '10px',
//                                     transition: 'all 0.2s ease-in-out',
//                                 }}
//                                 onClick={() => handleOpenPopup(index)}
//                                 onMouseEnter={(e) => {
//                                     e.currentTarget.style.transform = 'scale(1.03)';
//                                 }}
//                                 onMouseLeave={(e) => {
//                                     e.currentTarget.style.transform = 'scale(1)';
//                                 }}
//                             >
//                                 {/* SVG for fading border effect */}
//                                 <svg
//                                     className="absolute inset-0 w-full h-full pointer-events-none z-20"
//                                     preserveAspectRatio="none"
//                                     style={{ borderRadius: '10px' }}
//                                 >
//                                     <defs>
//                                         {/* Gradient for side borders - fades from top to bottom */}
//                                         <linearGradient id={getGradientId(index, 'side')} x1="0%" y1="0%" x2="0%" y2="100%">
//                                             <stop offset="0%" stopColor={'#CE9C08'} stopOpacity="1" />
//                                             <stop offset="50%" stopColor={colors.tertiaryColor || '#d4a528'} stopOpacity="0.4" />
//                                             <stop offset="80%" stopColor={colors.tertiaryColor || '#d4a528'} stopOpacity="0.1" />
//                                             <stop offset="100%" stopColor={colors.tertiaryColor || '#d4a528'} stopOpacity="0" />
//                                         </linearGradient>
//                                     </defs>
                                    
//                                     {/* Top border - solid golden with rounded corners */}
//                                     <rect
//                                         x="1.5"
//                                         y="1.5"
//                                         width="calc(100% - 3px)"
//                                         height="calc(100% - 3px)"
//                                         rx="10"
//                                         ry="10"
//                                         fill="none"
//                                         stroke={`url(#${getGradientId(index, 'side')})`}
//                                         strokeWidth="2.5"
//                                     />
//                                 </svg>

//                                 {/* Background Image */}
//                                 <div
//                                     className="absolute inset-[3px] overflow-hidden"
//                                     style={{
//                                         borderRadius: '8px',
//                                     }}
//                                 >
//                                     <Image
//                                         src={item.bgImage || defaultBgImage}
//                                         alt="Card background"
//                                         fill
//                                         className="object-cover"
//                                         sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 25vw"
//                                     />
//                                 </div>

//                                 {/* Golden gradient overlay from bottom */}
//                                 <div
//                                     className="absolute inset-[3px] z-10"
//                                     style={{
//                                         borderRadius: '8px',
//                                         background: `linear-gradient(to top, ${colors.tertiaryColor || '#d4a528'}25 0%, ${colors.tertiaryColor || '#d4a528'}10 20%, transparent 50%)`,
//                                     }}
//                                 />

//                                 {/* Dark overlay for better text readability */}
//                                 {/* <div
//                                     className="absolute inset-[3px] z-10"
//                                     style={{
//                                         borderRadius: '17px',
//                                         background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 100%)',
//                                     }}
//                                 /> */}

//                                 {/* Floating particles */}
//                                 <div className="absolute inset-0 pointer-events-none overflow-hidden z-10" style={{ borderRadius: '10px' }}>
//                                     {[...Array(6)].map((_, i) => (
//                                         <div
//                                             key={i}
//                                             className="absolute rounded-full"
//                                             style={{
//                                                 width: `${2 + Math.random() * 2}px`,
//                                                 height: `${2 + Math.random() * 2}px`,
//                                                 backgroundColor: colors.tertiaryColor || '#d4a528',
//                                                 opacity: 0.4 + Math.random() * 0.3,
//                                                 top: `${15 + Math.random() * 70}%`,
//                                                 left: `${15 + Math.random() * 70}%`,
//                                                 animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
//                                                 animationDelay: `${Math.random() * 2}s`,
//                                             }}
//                                         />
//                                     ))}
//                                 </div>

//                                 {/* Content */}
//                                 <div className='flex flex-col justify-center items-center px-6 z-20'>
//                                     <p 
//                                         className="text-center text-sm md:text-base lg:text-lg text-white font-bold"
//                                         style={{
//                                             textShadow: '0 2px 4px rgba(0,0,0,0.7)',
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: item.heading }} 
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Golden Section Divider */}
//                 <div className="flex justify-center w-full pt-2 sm:pt-3">
//                     <div className="w-full max-w-lg">
//                         <div className="relative flex items-center">
//                             <div className="w-full relative">
//                                 <svg
//                                     width="100%"
//                                     height="3"
//                                     viewBox="0 0 400 8"
//                                     className="w-full"
//                                     preserveAspectRatio="none"
//                                 >
//                                     <defs>
//                                         <linearGradient id="goldGradientSchedule" x1="0%" y1="0%" x2="100%" y2="0%">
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
//                                         fill="url(#goldGradientSchedule)"
//                                     />
//                                 </svg>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* CSS for floating animation */}
//
//         </div>
//     );
// };

// export default KeyDiscussionPoints;