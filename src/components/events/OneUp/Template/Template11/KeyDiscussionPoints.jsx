// import React from 'react';
// import Image from 'next/image';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
//     const data = discussionData.data;

//     console.log("dataaaa: ", discussionData)

//     return (
//         <div className="py-0" style={{ backgroundColor: `${colors.sixthColor}` }}>
//             <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="w-full">
//                     {/* Group Heading */}
//                     {discussionData.groupHeading && (
//                         <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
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
//                                     dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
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



import React from 'react';
import Image from 'next/image';

const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
    const data = discussionData.data;

    const removeFontFamily = (htmlString) => {
        if (!htmlString) return "";
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    return (
        <div className="py-8 sm:py-14" style={{ backgroundColor: colors?.sixthColor }}>
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="w-full flex flex-col md:flex-row items-start gap-6 md:gap-10 lg:gap-16">

                    {/* LEFT SIDE - Group Heading */}
                    {discussionData.groupHeading && (
                        <div className="w-full md:w-[35%] lg:w-[30%] flex-shrink-0">
                            <h2
                                className="text-2xl sm:text-3xl md:text-4xl lg:text-[60px] font-bold tracking-normal"
                                style={{
                                    fontFamily: "Abril Fatface",
                                    color: colors.primaryColor,
                                    lineHeight: "1.025"
                                }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(discussionData.groupHeading) }}
                            />
                        </div>
                    )}

                    {/* RIGHT SIDE - Heading & Description */}
                    <div className="w-full md:w-[65%] lg:w-[70%] flex flex-col gap-4">
                        {data.map((item, index) => (
                            <div key={index} className="flex flex-col gap-2">
                                {/* Heading */}
                                {item.heading && (
                                    <h3
                                        className="text-lg sm:text-xl md:text-2xl font-bold"
                                        style={{
                                            color: colors.secondaryColor,
                                            fontFamily: fontFamily?.font || 'inherit'
                                        }}
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(item.heading) }}
                                    />
                                )}

                                {/* Description */}
                                {item.description && (
                                    <div
                                        className="text-sm sm:text-base md:text-lg leading-relaxed"
                                        style={{
                                            color: '#000000',
                                            fontFamily: fontFamily?.font || 'inherit'
                                        }}
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(item.description) }}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default KeyDiscussionPoints;