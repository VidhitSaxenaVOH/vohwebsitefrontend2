import React from 'react';
import Image from 'next/image';

const Partners = ({ partnersData, colors, fontFamily }) => {
    console.log("Partner_Data",partnersData)
    return (
        <section className="w-full self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[66px] box-border max-w-full text-17xl font-noto-sans m-auto ">
            <div className="flex flex-col items-center justify-center gap-[24px] w-full max-w-full mt-12">
                {/* ******************* */}
                {partnersData.groupHeading && (
                    <div className="self-stretch flex flex-col items-center justify-center box-border gap-[8px] max-w-full md:px-6">
                                <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto">
                                    <div className="flex flex-col items-center justify-center box-border min-w-[175px] max-w-[300px] md:flex-1">
                                        <div className="relative mr-2 sm:mr-3">
                                            <div
                                                className="w-8 sm:w-16 md:w-20 lg:w-56 rounded-full"
                                                style={{
                                                    height: '4px',
                                                    clipPath: 'polygon(0 50%, 100% 0, 100% 100%, 0 50%)',
                                                    backgroundColor: `${colors.secondaryColor || '#deeppink'}`
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div className="w-auto max-w-[700px]">
                                        <h3
                                            className="self-stretch relative m-auto mx-0 text-center w-auto mt-0 mb-0"
                                            style={{ color: `${colors.primaryColor || '#deeppink'}` }}
                                            dangerouslySetInnerHTML={{ __html: `${partnersData.groupHeading}` }}
                                        />
                                    </div>
                                    <div className="flex flex-col items-center justify-center px-0 pb-0 box-border min-w-[170px] max-w-[300px] md:flex-1">
                                        <div className="relative ml-2 sm:ml-3">
                                            <div
                                                className="w-8 sm:w-16 md:w-20 lg:w-56 rounded-full"
                                                style={{
                                                    height: '4px',
                                                    clipPath: 'polygon(0 0, 100% 50%, 0 100%, 0 0)',
                                                    backgroundColor: `${colors.secondaryColor || '#deeppink'}`
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                )}
                {/* ******************* */}
                <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-2 box-border max-w-full m-auto">
                    <p
                        className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                        dangerouslySetInnerHTML={{
                            __html: `${partnersData.description}`,
                        }}
                    />
                </div>
                <div className=" w-[90%] m-auto gap-10">
                    {partnersData.partnerTypes.map((partnerType, partnerIndex) => (
                        <div key={partnerType} className=" flex flex-col items-center justify-center m-2 ">
                            {partnersData.data[partnerType] && (
                                <h2
                                    className="text-center font-bold mt-10 mb-5"
                                    style={{
                                        color: `${colors.secondaryColor}`,
                                        fontSize: `${
                                            partnerIndex === 0 ? '35px' : partnerIndex === 1 ? '30px' : '25px'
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
            </div>
        </section>
    );
};

export default Partners;


// import React from 'react';
// import Image from 'next/image';

// const Partners = ({ partnersData, colors, fontFamily }) => {
//     // console.log("Partner_Data",partnersData)
//     return (
//         <section 
//             className="w-full self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[66px] box-border max-w-full text-17xl font-noto-sans m-auto"
//             // style={{ backgroundColor: `${colors.tertiaryColor || '#f9f9f9'}` }}
//             style={{backgroundColor: `${colors.tertiaryColor}`}}
//         >
//             <div className="flex flex-col items-center justify-center gap-[24px] w-full max-w-full mt-12">
//                 {/* ******************* */}
//                 {partnersData.groupHeading && (
//                     <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: partnersData.groupHeading }}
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
//                                     dangerouslySetInnerHTML={{ __html: partnersData.groupHeading }}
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
//                 )}
//                 {/* ******************* */}
//                 <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-2 box-border max-w-full m-auto">
//                     <p
//                         className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                         dangerouslySetInnerHTML={{
//                             __html: `${partnersData.description}`,
//                         }}
//                     />
//                 </div>
//                 <div className=" w-[90%] m-auto gap-10">
//                     {partnersData.partnerTypes.map((partnerType, partnerIndex) => (
//                         <div key={partnerType} className=" flex flex-col items-center justify-center m-2 ">
//                             {partnersData.data[partnerType] && (
//                                 <h2
//                                     className="text-center font-bold mt-10 mb-5"
//                                     style={{
//                                         color: `${colors.secondaryColor}`,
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



// import React from 'react';
// import Image from 'next/image';

// const Partners = ({ partnersData, colors, fontFamily }) => {
//     return (
//         <div className="relative bg-gradient-to-br from-gray-50 to-white min-h-screen">
//             {/* Decorative background elements */}
//             <div className="absolute inset-0 opacity-5">
//                 <div className="absolute top-32 left-20 w-48 h-48 rounded-full bg-blue-300 blur-3xl animate-pulse"></div>
//                 <div className="absolute bottom-20 right-16 w-32 h-32 rounded-full bg-purple-300 blur-2xl animate-pulse delay-1000"></div>
//                 <div className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full bg-pink-300 blur-xl animate-pulse delay-500"></div>
//             </div>

//             <section className="relative z-10 py-20 px-6">
//                 <div className="max-w-7xl mx-auto">
//                     {/* Header Section */}
//                     {partnersData.groupHeading && (
//                         <div className="text-center mb-16">
//                             <div className="flex items-center justify-center mb-8">
//                                 <div className="flex-1 max-w-xs">
//                                     <div 
//                                         className="h-0.5 w-full"
//                                         style={{ backgroundColor: colors.primaryColor || '#deeppink' }}
//                                     />
//                                 </div>
//                                 <div className="px-8">
//                                     <h3
//                                         className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-800"
//                                         dangerouslySetInnerHTML={{ __html: partnersData.groupHeading }}
//                                     />
//                                 </div>
//                                 <div className="flex-1 max-w-xs">
//                                     <div 
//                                         className="h-0.5 w-full"
//                                         style={{ backgroundColor: colors.primaryColor || '#deeppink' }}
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     )}

//                     {/* Description */}
//                     <div className="text-center mb-16">
//                         <div className="max-w-4xl mx-auto">
//                             <p
//                                 className="text-lg text-gray-600 leading-relaxed font-medium"
//                                 dangerouslySetInnerHTML={{ __html: partnersData.description }}
//                             />
//                         </div>
//                     </div>

//                     {/* Partners Content */}
//                     <div className="space-y-16">
//                         {partnersData.partnerTypes.map((partnerType, partnerIndex) => (
//                             <div key={partnerType} className="text-center">
//                                 {partnersData.data[partnerType] && (
//                                     <>
//                                         {/* Partner Type Header */}
//                                         <div className="mb-12">
//                                             <h2
//                                                 className="font-bold mb-4"
//                                                 style={{
//                                                     color: colors.secondaryColor,
//                                                     fontSize: partnerIndex === 0 ? '35px' : partnerIndex === 1 ? '30px' : '25px',
//                                                     fontFamily: fontFamily.font,
//                                                 }}
//                                             >
//                                                 {partnerType}
//                                             </h2>
//                                             <div 
//                                                 className="w-16 h-1 mx-auto rounded-full"
//                                                 style={{ backgroundColor: colors.primaryColor || '#deeppink' }}
//                                             />
//                                         </div>

//                                         {/* Partner Logos Grid */}
//                                         <div className="space-y-8">
//                                             {partnersData.data[partnerType] &&
//                                                 partnersData.data[partnerType].map((partner, index) =>
//                                                     partner.image && index % (partnerIndex + 2) === 0 ? (
//                                                         <div
//                                                             key={index}
//                                                             className="flex flex-wrap justify-center items-center gap-8 lg:gap-12"
//                                                         >
//                                                             {[...Array(partnerIndex + 2)].map((_, subIndex) =>
//                                                                 partnersData.data[partnerType][index + subIndex] &&
//                                                                 partnersData.data[partnerType][index + subIndex].image ? (
//                                                                     <div
//                                                                         key={index + subIndex}
//                                                                         className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
//                                                                     >
//                                                                         {/* Decorative corner */}
//                                                                         <div 
//                                                                             className="absolute top-0 right-0 w-8 h-8 rounded-full opacity-20 transform translate-x-4 -translate-y-4"
//                                                                             style={{ backgroundColor: colors.primaryColor || '#deeppink' }}
//                                                                         />

//                                                                         {partnersData.data[partnerType][index + subIndex].link ? (
//                                                                             <a
//                                                                                 href={
//                                                                                     partnersData.data[partnerType][index + subIndex].link.startsWith('http://') ||
//                                                                                     partnersData.data[partnerType][index + subIndex].link.startsWith('https://')
//                                                                                         ? partnersData.data[partnerType][index + subIndex].link
//                                                                                         : `http://${partnersData.data[partnerType][index + subIndex].link}`
//                                                                                 }
//                                                                                 target="_blank"
//                                                                                 rel="noopener noreferrer"
//                                                                                 className="block"
//                                                                             >
//                                                                                 <div className="relative overflow-hidden ">
//                                                                                     <Image
//                                                                                         className="cursor-pointer transition-transform duration-300 group-hover:scale-110 object-fit"
//                                                                                         src={partnersData.data[partnerType][index + subIndex].image}
//                                                                                         alt={partnersData.data[partnerType][index + subIndex].partnerType}
//                                                                                         width={(15 * partnersData.data[partnerType][index + subIndex].imageSize) / (partnerIndex + 5)}
//                                                                                         height={(15 * partnersData.data[partnerType][index + subIndex].imageSize) / (partnerIndex + 5)}
//                                                                                     />
//                                                                                     {/* Hover overlay */}
//                                                                                     <div 
//                                                                                         className="absolute inset-0 bg-gradient-to-t from-transparent to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300"
//                                                                                         style={{ background: `linear-gradient(45deg, ${colors.primaryColor}20, transparent)` }}
//                                                                                     />
//                                                                                 </div>
//                                                                             </a>
//                                                                         ) : (
//                                                                             <div className="relative overflow-hidden rounded-xl">
//                                                                                 <Image
//                                                                                     className="transition-transform duration-300 group-hover:scale-100 object-contain"
//                                                                                     src={partnersData.data[partnerType][index + subIndex].image}
//                                                                                     alt={partnersData.data[partnerType][index + subIndex].partnerType}
//                                                                                     width={(15 * partnersData.data[partnerType][index + subIndex].imageSize) / (partnerIndex + 5)}
//                                                                                     height={(15 * partnersData.data[partnerType][index + subIndex].imageSize) / (partnerIndex + 5)}
//                                                                                 />
//                                                                             </div>
//                                                                         )}

//                                                                         {/* Subtle glow effect on hover */}
//                                                                         {/* <div 
//                                                                             className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none"
//                                                                             style={{ boxShadow: `0 0 20px ${colors.primaryColor || '#deeppink'}30` }}
//                                                                         /> */}
//                                                                     </div>
//                                                                 ) : null,
//                                                             )}
//                                                         </div>
//                                                     ) : null,
//                                                 )}
//                                         </div>
//                                     </>
//                                 )}
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default Partners;