// import React from 'react';
// import Image from 'next/image';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
//     const data = discussionData.data;

//     const removeFontFamily = (htmlString) => {
//         if (!htmlString) return "";
//         return htmlString.replace(/font-family:[^;"]*;?/gi, "");
//     };

//     return (
//         <div className="py-8 sm:py-14" style={{ backgroundColor: colors?.secondaryColor }}>
//             <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="w-full flex flex-col md:flex-row items-start gap-6 md:gap-10 lg:gap-16 px-4 sm:px-0">

//                     {/* LEFT SIDE - Group Heading */}
//                     {discussionData.groupHeading && (
//                         <div className="w-full md:w-[35%] lg:w-[30%] flex-shrink-0">
//                             <h2
//                                 className="text-2xl sm:text-3xl md:text-4xl lg:text-[60px] font-bold tracking-normal"
//                                 style={{
//                                     fontFamily: "Oswald",
//                                     color: colors.fifthColor,
//                                     lineHeight: "1.025"
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: removeFontFamily(discussionData.groupHeading) }}
//                             />
//                         </div>
//                     )}

//                     {/* RIGHT SIDE - Heading & Description */}
//                     <div className="w-full md:w-[65%] lg:w-[70%] flex flex-col gap-4 items-center justify-center align-middle">
//                         {data.map((item, index) => (
//                             <div key={index} className="flex flex-col gap-2">
//                                 {/* Heading */}
//                                 {item.heading && (
//                                     <h3
//                                         className="text-lg sm:text-xl md:text-xl font-medium"
//                                         style={{
//                                             color: colors.fifthColor,
//                                             fontFamily: fontFamily?.font || 'inherit'
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: removeFontFamily(item.heading) }}
//                                     />
//                                 )}

//                                 {/* Description */}
//                                 {/* {item.description && (
//                                     <div
//                                         className="text-sm sm:text-base md:text-lg leading-relaxed"
//                                         style={{
//                                             color: '#000000',
//                                             fontFamily: fontFamily?.font || 'inherit'
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: removeFontFamily(item.description) }}
//                                     />
//                                 )} */}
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
        <div className="py-8 sm:py-6 md:py-10 lg:py-14" style={{ backgroundColor: colors?.secondaryColor }}>
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="w-full flex flex-col md:flex-row items-center gap-6 md:gap-8 lg:gap-16">

                    {/* LEFT SIDE - Group Heading with Divider */}
                    {discussionData.groupHeading && (
                        <div className="w-full md:w-[35%] lg:w-[40%] flex-shrink-0 flex items-center gap-4 md:gap-6">
                            <h2
                                className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-semibold tracking-normal"
                                style={{
                                    fontFamily: "Oswald",
                                    color: colors.fifthColor,
                                    lineHeight: "1.1"
                                }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(discussionData.groupHeading) }}
                            />
                            
                            {/* Vertical Divider - visible on md and up */}
                            <div 
                                className="hidden md:block w-[3px] self-stretch h-[80px] rounded-full flex-shrink-0"
                                style={{ backgroundColor: colors.primaryColor }}
                            />
                        </div>
                    )}

                    {/* Horizontal Divider - visible only on mobile */}
                    <div 
                        className="block md:hidden w-full h-[2px] rounded-full"
                        style={{ backgroundColor: colors.fifthColor }}
                    />

                    {/* RIGHT SIDE - Bullet Points */}
                    <div className="w-full md:w-[65%] lg:w-[60%] flex flex-col gap-2 sm:gap-3 items-center">
                        {data.map((item, index) => (
                            <div key={index} className="flex items-start gap-3">
                                {/* Bullet Point */}
                                {/* <span 
                                    className="mt-2 w-2 h-2 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: colors.fifthColor }}
                                /> */}
                                
                                {/* Heading/Text */}
                                {item.heading && (
                                    <p
                                        className="text-sm sm:text-base md:text-lg tracking-wider"
                                        style={{
                                            color: colors.fifthColor,
                                            fontFamily: fontFamily?.font || 'inherit'
                                        }}
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(item.heading) }}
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