// import React from 'react';
// import Image from 'next/image';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
//     const data = discussionData.data;

//     const removeFontFamily = (htmlString) => {
//   return htmlString.replace(/font-family:[^;"]*;?/gi, "");
// };


//     console.log("dataaaa: ", discussionData)

//     return (
//         <div className="py-6" style={{ backgroundColor: `${colors.tertiaryColor}` }}>
//             <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="w-full">
//                     {/* Group Heading */}
//                     {discussionData.groupHeading && (
//                         <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-8 bg-transparent">
//                             <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//                                 {/* Left sidebar element */}
//                                 <div
//                                     className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-6 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
//                                     style={{ backgroundColor: colors.secondaryColor }}
//                                 />

//                                 <h1
//                                     className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
//                                     style={{
//                                         fontFamily: "Cinzel",
//                                         color: colors.fourthColor
//                                     }}
//                                     dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
//                                 />
//                             </div>
//                         </div>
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
//                     {/* Responsive Attendees Section */}
//                     <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mt-4 align-center justify-items-center max-w-5xl mx-auto">

//                         {data.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="flex items-start gap-2 sm:gap-2 md:gap-4"
//                             >
//                                 {/* Icon */}
//                                 <Image
//                                     src={item.icon}
//                                     alt={`Icon ${index + 1}`}
//                                     loading="lazy"
//                                     width={1200}
//                                     height={1200}
//                                     quality={100}
//                                     className="
//                     w-10 h-10 
//                     sm:w-12 sm:h-12 
//                     md:w-14 md:h-14 
//                     lg:w-16 lg:h-16
//                     object-contain
//                 "
//                                 />

//                                 {/* Heading Text */}
//                                 <div>
//                                     <div
//                                         className="
//                         text-sm 
//                         sm:text-base 
//                         md:text-lg 
//                         lg:text-xl 
//                         font-[550] 
//                         leading-tight
//                     "
//                                         style={{
//                                             fontFamily: fontFamily.font,
//                                             color: colors.secondaryColor
//                                         }}
//                                         dangerouslySetInnerHTML={{
//                                             __html: item.heading,
//                                         }}
//                                     />
//                                 </div>
//                             </div>
//                         ))}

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

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    console.log("dataaaa: ", discussionData)

    return (
        <div className="py-6" style={{ backgroundColor: `${colors.tertiaryColor}` }}>
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="w-full">
                    {/* Group Heading */}
                    {discussionData.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-8 bg-transparent">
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

                    {/* Full Screen Icons Display - Using flexbox for center alignment */}
                    <div className="flex flex-wrap justify-center gap-6 sm:gap-8 lg:gap-10 mt-4 max-w-5xl mx-auto">
                        {data.map((item, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-2 sm:gap-2 md:gap-4 w-[calc(50%-12px)] sm:w-[calc(33.333%-22px)] lg:w-[calc(33.333%-27px)]"
                            >
                                {/* Icon */}
                                <Image
                                    src={item.icon}
                                    alt={`Icon ${index + 1}`}
                                    loading="lazy"
                                    width={1200}
                                    height={1200}
                                    quality={100}
                                    className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 object-contain flex-shrink-0"
                                />

                                {/* Heading Text */}
                                <div>
                                    <div
                                        className="text-sm sm:text-base md:text-lg lg:text-xl font-[550] leading-tight"
                                        style={{
                                            fontFamily: fontFamily.font,
                                            color: colors.secondaryColor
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
            </section>
        </div>
    );
};

export default KeyDiscussionPoints;