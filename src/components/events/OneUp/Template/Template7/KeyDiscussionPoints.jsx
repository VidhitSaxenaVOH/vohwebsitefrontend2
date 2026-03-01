// import React from 'react';
// import Image from 'next/image';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
//     const data = discussionData.data;

//     // console.log("dataaaa: ", discussionData)

//     return (
//         <div className="py-16" style={{backgroundColor: `${colors.tertiaryColor}`}}>
//             <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="w-full">
//                     {/* Group Heading */}
//                     {discussionData.groupHeading && (
//                         <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent">
//                                 <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//                                     {/* Left sidebar element */}
//                                     <div
//                                         className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-4 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
//                                         style={{ backgroundColor: colors.secondaryColor }}
//                                     />

//                                     <h1
//                                         className="text-xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
//                                         style={{
//                                             fontFamily: "Cinzel",
//                                             color: colors.fourthColor
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                                     />
//                                 </div>
//                             </div>
//                     )}

//                     {/* Description */}
//                     <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto lg:mb-10">
//                         <p
//                             className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${discussionData.description}`,
//                             }}
//                         />
//                     </div>

//                     {/* Full Screen Icons Display */}
//                     <div className="w-full flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
//                         {data.map((item, index) => (
//                             <div key={index} className="flex flex-col items-center">
//                                 <Image
//                                     src={item.icon}
//                                     alt={`Icon ${index + 1}`}
//                                     loading="lazy"
//                                     width={1200}
//                                     height={1200}
//                                     quality={100}
//                                     className="w-20 h-20 md:w-24 md:h-24 lg:w-96 lg:h-96 xl:w-full xl:h-full"
//                                 />
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default KeyDiscussionPoints;


// import React from 'react';
// import Image from 'next/image';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
//     const data = discussionData.data;

//     return (
//         <div className="py-0" style={{backgroundColor: `${colors.tertiaryColor}`}}>
//             <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="w-full">
//                     {/* Group Heading */}
//                     {discussionData.groupHeading && (
//                         <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent">
//                                 <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//                                     {/* Left sidebar element */}
//                                     <div
//                                         className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-4 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
//                                         style={{ backgroundColor: colors.secondaryColor }}
//                                     />

//                                     <h1
//                                         className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
//                                         style={{
//                                             fontFamily: "Cinzel",
//                                             color: colors.fourthColor
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                                     />
//                                 </div>
//                             </div>
//                     )}

//                     {/* Description */}
//                     <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto lg:mb-10">
//                         <p
//                             className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${discussionData.description}`,
//                             }}
//                         />
//                     </div>

//                     {/* Icons and Points Grid Display - Copied from Participate */}
//                     <div className="w-full mt-2 sm:mt-4 md:mt-6 lg:mt-8 sm:px-4 flex justify-center items-center content-center">

//                         <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 lg:gap-0 lg:gap-y-6 space-y-0 sm:space-x-2 sm:sapce-y-0">
//                             {data.map((item, index) => (
//                                 <div 
//                                     key={item._id || index} 
//                                     className="flex flex-row items-center sm:gap-3 p-0"
//                                 >
//                                     {/* Icon */}
//                                     <div className="flex-shrink-0 self-start">
//                                         <Image
//                                             src={item.icon}
//                                             alt={`Icon ${index + 1}`}
//                                             loading="lazy"
//                                             width={100}
//                                             height={100}
//                                             quality={100}
//                                             className="w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 object-contain"
//                                         />
//                                     </div>

//                                     {/* Points Text */}
//                                     <div className="flex-1">
//                                         <div
//                                             className="text-sm sm:text-base md:text-lg font-semibold leading-normal  tracking-normal text-left"
//                                             style={{
//                                                 fontFamily: fontFamily.font,
//                                                 // color: colors.secondaryColor || '#000000',
//                                                 color: "black"
//                                             }}
//                                             dangerouslySetInnerHTML={{
//                                                 __html: item.heading,
//                                             }}
//                                         />
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default KeyDiscussionPoints;

import React from 'react';
import Image from 'next/image';

const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
    const data = discussionData.data;

    return (
        <div className="py-0" style={{backgroundColor: `${colors.tertiaryColor}`}}>
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="w-full">
                    {/* Group Heading */}
                    {discussionData.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent">
                                <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                                    {/* Left sidebar element */}
                                    <div
                                        className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-4 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
                                        style={{ backgroundColor: colors.secondaryColor }}
                                    />

                                    <h1
                                        className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
                                        style={{
                                            fontFamily: "Cinzel",
                                            color: colors.fourthColor
                                        }}
                                        dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
                                    />
                                </div>
                            </div>
                    )}

                    {/* Description */}
                    <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto lg:mb-10">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${discussionData.description}`,
                            }}
                        />
                    </div>

                    {/* Icons and Points - Using Flexbox for centered wrapping */}
                    <div className="w-full mt-2 sm:mt-4 md:mt-6 lg:mt-8 sm:px-4">
                        <div className="flex flex-wrap justify-center gap-4 md:gap-6 lg:gap-12">
                            {data.map((item, index) => (
                                <div 
                                    key={item._id || index} 
                                    className="flex flex-row items-start gap-0 sm:gap-3 p-0 w-[45%] sm:w-[45%] lg:w-[30%]"
                                >
                                    {/* Icon */}
                                    <div className="flex-shrink-0 self-start">
                                        <Image
                                            src={item.icon}
                                            alt={`Icon ${index + 1}`}
                                            loading="lazy"
                                            width={100}
                                            height={100}
                                            quality={100}
                                            className="w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 object-contain"
                                        />
                                    </div>

                                    {/* Points Text */}
                                    <div className="flex-1">
                                        <div
                                            className="text-sm sm:text-base md:text-lg font-semibold leading-normal tracking-normal text-left"
                                            style={{
                                                fontFamily: fontFamily.font,
                                                color: "black"
                                            }}
                                            dangerouslySetInnerHTML={{
                                                __html: item.heading,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default KeyDiscussionPoints;