// import React from 'react';
// import Image from 'next/image';

// const Partners = ({ partnersData, colors, fontFamily }) => {
//     // const partners = partnersData.data;
//     return (
//         <section
//             className=" w-full self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[66px] box-border max-w-full text-justify text-17xl font-noto-sans mq450:pb-[43px] mq450:box-border m-auto"
//             // style={{ background: `${partnersData.BgColor || '#deeppink'}` }}
//             style={{
//                         backgroundColor: `${colors.sixthColor}`
//                     }}
//         >
//             <div className=" flex flex-col items-end justify-start gap-[24px] max-w-full mt-0">
//                 <div className="self-stretch flex flex-row items-start justify-center py-0 pr-[22px] pl-5 box-border max-w-full">
//                     {/* ******************* */}
//                     <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-8 bg-transparent overflow-hidden z-10">
//                                 {/* Background oversized text */}
//                                 <h1
//                                     className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-white"
//                                     style={{
//                                         fontFamily: "Dancing Script",
//                                         WebkitTextStroke: "1px #ffffff",
//                                         color: "transparent",
//                                     }}
//                                     dangerouslySetInnerHTML={{ __html: partnersData.groupHeading }}
//                                 />

//                                 {/* Center bold title */}
//                                 <h2
//                                     className="text-xl sm:text-2xl md:text-3xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4"
//                                     style={{
//                                         fontFamily: "Dancing Script",
//                                         backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                                         WebkitBackgroundClip: "text",
//                                         WebkitTextFillColor: "transparent",
//                                     }}
//                                     dangerouslySetInnerHTML={{ __html: partnersData.groupHeading }}
//                                 />
//                             </div>
//                     {/* ******************* */}
//                 </div>
//                 {partnersData.description && ( // Check if description data is not null
//                     <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
//                         <p
//                             dangerouslySetInnerHTML={{
//                                 __html: `${partnersData.description}`,
//                             }}
//                         />
//                     </div>
//                 )}
//                 <div className=" w-[90%] m-auto gap-10">
//                     {partnersData.partnerTypes.map((partnerType, partnerIndex) => (
//                         <div key={partnerType} className=" flex flex-col items-center justify-center m-2 ">
//                             {partnersData.data[partnerType] && (
//                                 <h2
//                                     className="text-center font-bold mt-10 mb-5"
//                                     style={{
//                                         color: `${colors.fifthColor}`,
//                                         fontSize: `${
//                                             partnerIndex === 0 ? '35px' : partnerIndex === 1 ? '30px' : '25px'
//                                         }`,

//                                         fontFamily: `${fontFamily.font}`,
//                                     }}
//                                 >
//                                     {partnerType}
//                                 </h2>
//                             )}
//                             {partnersData.data[partnerType] &&
//                                 partnersData.data[partnerType].map((partner, index) =>
//                                     partner.image && index % (partnerIndex + 2) === 0 ? (
//                                         <div
//                                             key={index}
//                                             className="flex flex-row justify-center lg:gap-20 sm:gap-5 w-full "
//                                         >
//                                             {[...Array(partnerIndex + 2)].map((_, subIndex) =>
//                                                 partnersData.data[partnerType][index + subIndex] &&
//                                                 partnersData.data[partnerType][index + subIndex].image ? (
//                                                     <div
//                                                         key={index + subIndex}
//                                                         className="m-2 flex items-center justify-center"
//                                                     >
//                                                         {partnersData.data[partnerType][index + subIndex].link ? (
//                                                             <a
//                                                                 href={
//                                                                     partnersData.data[partnerType][
//                                                                         index + subIndex
//                                                                     ].link.startsWith('http://') ||
//                                                                     partnersData.data[partnerType][
//                                                                         index + subIndex
//                                                                     ].link.startsWith('https://')
//                                                                         ? partnersData.data[partnerType][
//                                                                               index + subIndex
//                                                                           ].link
//                                                                         : `http://${
//                                                                               partnersData.data[partnerType][
//                                                                                   index + subIndex
//                                                                               ].link
//                                                                           }`
//                                                                 }
//                                                                 target="_blank"
//                                                                 rel="noopener noreferrer"
//                                                             >
//                                                                 <Image
//                                                                     className="cursor-pointer"
//                                                                     src={
//                                                                         partnersData.data[partnerType][index + subIndex]
//                                                                             .image
//                                                                     }
//                                                                     alt={
//                                                                         partnersData.data[partnerType][index + subIndex]
//                                                                             .partnerType
//                                                                     }
//                                                                     width={
//                                                                         (15 *
//                                                                             partnersData.data[partnerType][
//                                                                                 index + subIndex
//                                                                             ].imageSize) /
//                                                                         (partnerIndex + 5)
//                                                                     }
//                                                                     height={
//                                                                         (15 *
//                                                                             partnersData.data[partnerType][
//                                                                                 index + subIndex
//                                                                             ].imageSize) /
//                                                                         (partnerIndex + 5)
//                                                                     }
//                                                                 />
//                                                             </a>
//                                                         ) : (
//                                                             <Image
//                                                                 src={
//                                                                     partnersData.data[partnerType][index + subIndex]
//                                                                         .image
//                                                                 }
//                                                                 alt={
//                                                                     partnersData.data[partnerType][index + subIndex]
//                                                                         .partnerType
//                                                                 }
//                                                                 width={
//                                                                     (15 *
//                                                                         partnersData.data[partnerType][index + subIndex]
//                                                                             .imageSize) /
//                                                                     (partnerIndex + 5)
//                                                                 }
//                                                                 height={
//                                                                     (15 *
//                                                                         partnersData.data[partnerType][index + subIndex]
//                                                                             .imageSize) /
//                                                                     (partnerIndex + 5)
//                                                                 }
//                                                             />
//                                                         )}
//                                                     </div>
//                                                 ) : null,
//                                             )}
//                                         </div>
//                                     ) : null,
//                                 )}
//                         </div>
//                     ))}
//                 </div>
                

                
//             </div>
//         </section>
//     );
// };

// export default Partners;




import React from 'react';
import Image from 'next/image';

const Partners = ({ partnersData, colors, fontFamily }) => {
    // const partners = partnersData.data;
    return (
        <section
            className=" w-full self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[10px] box-border max-w-full text-justify text-17xl font-noto-sans mq450:pb-[43px] mq450:box-border m-auto"
            // style={{ background: `${partnersData.BgColor || '#deeppink'}` }}
            style={{
                        backgroundColor: `${colors.sixthColor}`
                    }}
        >
            <div className=" flex flex-col items-end justify-start gap-[24px] max-w-full mt-2 md:mt-2 lg:mt-4">
                <div className="self-stretch flex flex-row items-start justify-center py-0 pr-[22px] pl-5 box-border max-w-full">
                    {/* ******************* */}
                    <div className="relative w-full flex justify-center items-center py-0 sm:py-2 lg:py-2 bg-transparent overflow-hidden z-10">
                                {/* Background oversized text */}
                                <h1
                                    className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-white hidden sm:block"
                                    style={{
                                        fontFamily: "Dancing Script",
                                        WebkitTextStroke: "1px #ffffff",
                                        color: "transparent",
                                    }}
                                    dangerouslySetInnerHTML={{ __html: partnersData.groupHeading }}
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
                                    dangerouslySetInnerHTML={{ __html: partnersData.groupHeading }}
                                />
                            </div>
                    {/* ******************* */}
                </div>
                {partnersData.description && ( // Check if description data is not null
                    <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
                        <p
                            dangerouslySetInnerHTML={{
                                __html: `${partnersData.description}`,
                            }}
                        />
                    </div>
                )}
                <div className=" w-[90%] m-auto gap-10">
                    {partnersData.partnerTypes.map((partnerType, partnerIndex) => (
                        <div key={partnerType} className=" flex flex-col items-center justify-center m-2 ">
                            {partnersData.data[partnerType] && (
                                <h2
                                    className="text-center font-bold mt-0 mb-5"
                                    style={{
                                        color: `${colors.fifthColor}`,
                                        fontSize: `${
                                            partnerIndex === 0 ? '25px' : partnerIndex === 1 ? '25px' : '25px'
                                        }`,

                                        fontFamily: `${fontFamily.font}`,
                                    }}
                                >
                                    {partnerType}
                                </h2>
                            )}
                            {partnersData.data[partnerType] &&
                                partnersData.data[partnerType].map((partner, index) =>
                                    partner.image && index % (partnerIndex + 2) === 0 ? (
                                        <div
                                            key={index}
                                            className="flex flex-row justify-center lg:gap-20 sm:gap-5 w-full "
                                        >
                                            {[...Array(partnerIndex + 2)].map((_, subIndex) =>
                                                partnersData.data[partnerType][index + subIndex] &&
                                                partnersData.data[partnerType][index + subIndex].image ? (
                                                    <div
                                                        key={index + subIndex}
                                                        className="m-2 flex items-center justify-center"
                                                    >
                                                        {partnersData.data[partnerType][index + subIndex].link ? (
                                                            <a
                                                                href={
                                                                    partnersData.data[partnerType][
                                                                        index + subIndex
                                                                    ].link.startsWith('http://') ||
                                                                    partnersData.data[partnerType][
                                                                        index + subIndex
                                                                    ].link.startsWith('https://')
                                                                        ? partnersData.data[partnerType][
                                                                              index + subIndex
                                                                          ].link
                                                                        : `http://${
                                                                              partnersData.data[partnerType][
                                                                                  index + subIndex
                                                                              ].link
                                                                          }`
                                                                }
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                            >
                                                                <Image
                                                                    className="cursor-pointer"
                                                                    src={
                                                                        partnersData.data[partnerType][index + subIndex]
                                                                            .image
                                                                    }
                                                                    alt={
                                                                        partnersData.data[partnerType][index + subIndex]
                                                                            .partnerType
                                                                    }
                                                                    width={
                                                                        (15 *
                                                                            partnersData.data[partnerType][
                                                                                index + subIndex
                                                                            ].imageSize) /
                                                                        (partnerIndex + 5)
                                                                    }
                                                                    height={
                                                                        (15 *
                                                                            partnersData.data[partnerType][
                                                                                index + subIndex
                                                                            ].imageSize) /
                                                                        (partnerIndex + 5)
                                                                    }
                                                                />
                                                            </a>
                                                        ) : (
                                                            <Image
                                                                src={
                                                                    partnersData.data[partnerType][index + subIndex]
                                                                        .image
                                                                }
                                                                alt={
                                                                    partnersData.data[partnerType][index + subIndex]
                                                                        .partnerType
                                                                }
                                                                width={
                                                                    (15 *
                                                                        partnersData.data[partnerType][index + subIndex]
                                                                            .imageSize) /
                                                                    (partnerIndex + 5)
                                                                }
                                                                height={
                                                                    (15 *
                                                                        partnersData.data[partnerType][index + subIndex]
                                                                            .imageSize) /
                                                                    (partnerIndex + 5)
                                                                }
                                                            />
                                                        )}
                                                    </div>
                                                ) : null,
                                            )}
                                        </div>
                                    ) : null,
                                )}
                        </div>
                    ))}
                </div>
                
                {/* Golden line at bottom */}
                <div className="flex justify-center w-full mt-8">
                    <div className="w-full max-w-lg">
                        {/* Single tapered line */}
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
                                        <linearGradient id="goldGradientReg" x1="0%" y1="0%" x2="100%" y2="0%">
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
                                        fill="url(#goldGradientReg)"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                
            </div>
        </section>
    );
};

export default Partners;