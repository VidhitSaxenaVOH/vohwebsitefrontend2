// import React from 'react';
// import Image from 'next/image';

// const Participate = ({ participate, colors, fontFamily }) => {
//     console.log("Participate: ", participate)
//     return (
//         <div className="py-16" style={{backgroundColor: `${colors.tertiaryColor}`}}>
//             <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="w-full">
//                     {/* Group Heading */}
//                     {participate.groupHeading && (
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
//                                         dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
//                                     />
//                                 </div>
//                             </div>
//                     )}

//                     {/* Description */}
//                     <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto lg:mb-10">
//                         <p
//                             className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${participate.description}`,
//                             }}
//                         />
//                     </div>

//                     {/* Full Screen Icons Display */}
//                     {/* <div className="w-full min-h-screen flex flex-wrap items-center justify-center gap-4 md:gap-6 lg:gap-8">
//                         {participate.data.map((item, index) => (
//                             <div key={index} className="relative w-full h-screen max-w-lg">
//                                 <Image
//                                     src={item.icon}
//                                     alt={`Icon ${index + 1}`}
//                                     fill
//                                     quality={100}
//                                     className="object-contain"
//                                     sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//                                 />
//                             </div>
//                         ))}
//                     </div> */}
//                     <div className="w-full flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
//                         {participate.data.map((item, index) => (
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

// export default Participate;

// import React from 'react';
// import Image from 'next/image';

// const Participate = ({ participate, colors, fontFamily }) => {
//     console.log("Participate: ", participate)
//     return (
//         <div className="py-16" style={{backgroundColor: `${colors.tertiaryColor}`}}>
//             <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="w-full">
//                     {/* Group Heading */}
//                     {participate.groupHeading && (
//                         <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent">
//                             <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//                                 {/* Left sidebar element */}
//                                 <div
//                                     className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-4 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
//                                     style={{ backgroundColor: colors.secondaryColor }}
//                                 />

//                                 <h1
//                                     className="text-xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
//                                     style={{
//                                         fontFamily: "Cinzel",
//                                         color: colors.fourthColor
//                                     }}
//                                     dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
//                                 />
//                             </div>
//                         </div>
//                     )}

//                     {/* Description */}
//                     {participate.description && (
//                         <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto lg:mb-10">
//                             <p
//                                 className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                                 dangerouslySetInnerHTML={{
//                                     __html: `${participate.description}`,
//                                 }}
//                             />
//                         </div>
//                     )}

//                     {/* Icons and Points Grid Display - Horizontal Layout */}
//                     <div className="w-full px-4 mt-8">
//                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
//                             {participate.data.map((item, index) => (
//                                 <div 
//                                     key={item._id || index} 
//                                     className="flex flex-row items-center gap-2 p-4"
//                                 >
//                                     {/* Icon */}
//                                     <div className="flex-shrink-0">
//                                         <Image
//                                             src={item.icon}
//                                             alt={`Icon ${index + 1}`}
//                                             loading="lazy"
//                                             width={100}
//                                             height={100}
//                                             quality={100}
//                                             className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 object-contain"
//                                         />
//                                     </div>

//                                     {/* Points Text */}
//                                     <div className="flex-1">
//                                         <div
//                                             className="text-sm sm:text-base md:text-lg font-semibold leading-snug text-center line-clamp-3"
//                                             style={{
//                                                 fontFamily: fontFamily,
//                                                 color: colors.fourthColor
//                                             }}
//                                             dangerouslySetInnerHTML={{
//                                                 __html: item.points,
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

// export default Participate;



// import React from 'react';
// import Image from 'next/image';

// const Participate = ({ participate, colors, fontFamily }) => {
//     // console.log("Participate: ", participate)
//     return (
//         <div className="py-0" style={{backgroundColor: `${colors.tertiaryColor}`}}>
//             <section className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
//                 <div className="w-full">
//                     {/* Group Heading */}
//                     {participate.groupHeading && (
//                         <div className="relative w-full flex justify-center items-center py-2 sm:py-4 lg:py-6 bg-transparent">
//                             <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//                                 {/* Left sidebar element */}
//                                 <div
//                                     className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-4 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
//                                     style={{ backgroundColor: colors.secondaryColor }}
//                                 />

//                                 <h1
//                                     className="text-xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
//                                     style={{
//                                         fontFamily: "Cinzel",
//                                         color: colors.fourthColor
//                                     }}
//                                     dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
//                                 />
//                             </div>
//                         </div>
//                     )}

//                     {/* Description */}
//                     {/* {participate.description && (
//                         <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto lg:mb-10">
//                             <p
//                                 className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                                 dangerouslySetInnerHTML={{
//                                     __html: `${participate.description}`,
//                                 }}
//                             />
//                         </div>
//                     )} */}

//                     {/* Icons and Points Grid Display - Horizontal Layout */}
//                     <div className="w-full mt-2 sm:mt-4 md:mt-6 lg:mt-8 max-w-7xl mx-auto">
//                         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 lg:gap-6">
//                             {participate.data.map((item, index) => (
//                                 <div 
//                                     key={item._id || index} 
//                                     className="flex flex-row items-center gap-2 p-2"
//                                 >
//                                     {/* Icon */}
//                                     <div className="flex-shrink-0">
//                                         <Image
//                                             src={item.icon}
//                                             alt={`Icon ${index + 1}`}
//                                             loading="lazy"
//                                             width={100}
//                                             height={100}
//                                             quality={100}
//                                             className="w-16 h-16 sm:w-20 sm:h-20 md:w-18 md:h-18 object-contain"
//                                         />
//                                     </div>

//                                     {/* Points Text */}
//                                     <div className="flex-1">
//                                         <div
//                                             className="text-sm sm:text-base md:text-[17px] font-semibold leading-normal text-center"
//                                             style={{
//                                                 fontFamily: fontFamily,
//                                                 color: colors.fourthColor
//                                             }}
//                                             dangerouslySetInnerHTML={{
//                                                 __html: item.points,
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

// export default Participate;



import React from 'react';
import Image from 'next/image';

const Participate = ({ participate, colors, fontFamily }) => {
    // console.log("Participate: ", participate)
    return (
        <div className="py-0" style={{backgroundColor: `${colors.tertiaryColor}`}}>
            <section className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
                <div className="w-full">
                    {/* Group Heading */}
                    {participate.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-2 sm:py-4 lg:py-6 bg-transparent">
                            <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                                {/* Left sidebar element */}
                                <div
                                    className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-4 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
                                    style={{ backgroundColor: colors.secondaryColor }}
                                />

                                <h1
                                    className="text-xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
                                    style={{
                                        fontFamily: "Cinzel",
                                        color: colors.fourthColor
                                    }}
                                    dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    {/* {participate.description && (
                        <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto lg:mb-10">
                            <p
                                className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                                dangerouslySetInnerHTML={{
                                    __html: `${participate.description}`,
                                }}
                            />
                        </div>
                    )} */}

                    {/* Icons and Points Grid Display - Vertical Layout */}
                    <div className="w-full mt-2 sm:mt-4 md:mt-6 lg:mt-8 max-w-6xl mx-auto">
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-4 lg:gap-0">
                            {participate.data.map((item, index) => (
                                <div 
                                    key={item._id || index} 
                                    className="flex flex-col items-center gap-0 p-0"
                                >
                                    {/* Icon */}
                                    <div className="flex-shrink-0">
                                        <Image
                                            src={item.icon}
                                            alt={`Icon ${index + 1}`}
                                            loading="lazy"
                                            width={100}
                                            height={100}
                                            quality={100}
                                            className="w-16 h-16 sm:w-20 sm:h-20 md:w-18 md:h-18 object-contain"
                                        />
                                    </div>

                                    {/* Points Text */}
                                    <div className="flex-1">
                                        <div
                                            className="text-sm sm:text-base md:text-[17px] font-semibold leading-normal text-center"
                                            style={{
                                                fontFamily: fontFamily,
                                                color: colors.fourthColor
                                            }}
                                            dangerouslySetInnerHTML={{
                                                __html: item.points,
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

export default Participate;