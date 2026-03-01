// import React from 'react';
// import Image from 'next/image';

// const Participate = ({ participate, colors, fontFamily }) => {

//     const removeFontFamily = (htmlString) => {
//   return htmlString.replace(/font-family:[^;"]*;?/gi, "");
// };
//     return (
//         <div className="py-2" style={{ backgroundColor: `${colors.tertiaryColor}` }}>
//             <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="w-full">
//                     {/* Group Heading */}
//                     {participate.groupHeading && (
//                         <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-10 bg-transparent overflow-hidden">
//                             {/* Center bold title */}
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
//                                     className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-medium text-center whitespace-nowrap"
//                                     style={{ fontFamily: "Abril Fatface", color: colors.primaryColor }}
//                                     dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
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
//                     <div className="self-stretch flex flex-row items-center justify-center box-border max-w-5xl mx-auto text-center mb-6">
//                         <div
//                             className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-center font-normal text-sm sm:text-base md:text-lg"
//                             style={{ color: colors.fourthColor || '#333', fontFamily:fontFamily.font }}
//                             dangerouslySetInnerHTML={{ __html: removeFontFamily(participate.description) }}

//                             // dangerouslySetInnerHTML={{
//                             //     __html: `${participate.description}`,
//                             // }}
//                         />
//                     </div>

//                     {/* Grid Display - 2 columns */}
//                     <div className="w-full max-w-6xl mx-auto 
//     grid grid-cols-2 md:grid-cols-4 
//     gap-6 md:gap-8 lg:gap-12
//     justify-items-center md:justify-center">

//                         {participate.data.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="flex items-center gap-2"
//                             >
//                                 {/* Icon */}
//                                 <div className="flex-shrink-0">
//                                     <Image
//                                         src={item.icon}
//                                         alt={item.points?.replace(/<\/?p>/g, '') || `Icon ${index + 1}`}
//                                         loading="lazy"
//                                         width={80}
//                                         height={80}
//                                         quality={100}
//                                         className="w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 object-contain"
//                                     />
//                                 </div>

//                                 {/* Text */}
//                                 <div className="flex-1">
//                                     <div
//                                         className="text-sm md:text-base tracking-tight font-[550] text-center text-black"
//                                         style={{
//                                             // color: colors.primaryColor || '#0066CC',
//                                             fontFamily: fontFamily.font || 'inherit'
//                                         }}
//                                         dangerouslySetInnerHTML={{
//                                             __html: item.points || '',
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

// export default Participate;



import React from 'react';
import Image from 'next/image';

const Participate = ({ participate, colors, fontFamily }) => {

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    return (
        <div className="py-2" style={{ backgroundColor: `${colors.tertiaryColor}` }}>
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="w-full">
                    {/* Group Heading */}
                    {participate.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-10 bg-transparent overflow-hidden">
                            {/* Center bold title */}
                            <div className="flex items-center z-10 px-4">
                                {/* Left line */}
                                <div className="relative mr-2 sm:mr-3">
                                    <div
                                        className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                        style={{
                                            height: "4px",
                                            clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
                                            backgroundColor: `${colors.secondaryColor}`
                                        }}
                                    ></div>
                                </div>

                                <h2
                                    className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-medium text-center whitespace-nowrap"
                                    style={{ fontFamily: "Abril Fatface", color: colors.primaryColor }}
                                    dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
                                />

                                {/* Right line */}
                                <div className="relative ml-2 sm:ml-3">
                                    <div
                                        className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                        style={{
                                            height: "4px",
                                            clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
                                            backgroundColor: `${colors.secondaryColor}`
                                        }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    <div className="self-stretch flex flex-row items-center justify-center box-border max-w-5xl mx-auto text-center mb-6">
                        <div
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-center font-normal text-sm sm:text-base md:text-lg"
                            style={{ color: colors.fourthColor || '#333', fontFamily: fontFamily.font }}
                            dangerouslySetInnerHTML={{ __html: removeFontFamily(participate.description) }}
                        />
                    </div>

                    {/* Grid Display - Using flexbox for center alignment */}
                    <div className="w-full max-w-7xl mx-auto flex flex-wrap justify-center gap-6 md:gap-8 lg:gap-6">
                        {participate.data.map((item, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-2 w-[calc(50%-12px)] md:w-[calc(25%-24px)]"
                            >
                                {/* Icon */}
                                <div className="flex-shrink-0">
                                    <Image
                                        src={item.icon}
                                        alt={item.points?.replace(/<\/?p>/g, '') || `Icon ${index + 1}`}
                                        loading="lazy"
                                        width={80}
                                        height={80}
                                        quality={100}
                                        className="w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 object-contain"
                                    />
                                </div>

                                {/* Text */}
                                <div className="flex-1">
                                    <div
                                        className="text-sm md:text-base tracking-tight font-[550] text-center text-black"
                                        style={{
                                            fontFamily: fontFamily.font || 'inherit'
                                        }}
                                        dangerouslySetInnerHTML={{
                                            __html: item.points || '',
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

export default Participate;