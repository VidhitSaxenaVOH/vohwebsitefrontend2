// import React from 'react';
// import Image from 'next/image';

// const Awards = ({ awardsData, colors, fontFamily }) => {
//     const awards = awardsData.data;

//     return (
//         <>
//             <section className="">
//                 <div className="w-full py-8 sm:py-10 lg:py-12" style={{ backgroundColor: `${colors.sixthColor}` }}>
//                     {/* Header Section */}
//                     <div className="text-center mb-6 lg:mb-6">
//                                         <h2
//                                             className="
//                                                 text-3xl
//                                                 sm:text-3xl
//                                                 md:text-4xl
//                                                 lg:text-[50px]
//                                                 font-bold
//                                                 mb-3
//                                             "
//                                             style={{
//                                                 fontFamily: "Alumni Sans SC",
//                                                 color: colors.primaryColor,
//                                             }}
//                                             dangerouslySetInnerHTML={{ __html: awardsData.groupHeading }}
//                                         />
                    
//                                         {/* Divider */}
//                                         <div className="flex justify-center">
//                                             <Image
//                                                 src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1770703752444%3A0.013417219728037999.png"
//                                                 alt="Title Divider"
//                                                 width={330}
//                                                 height={12}
//                                                 className="object-contain w-[200px] lg:w-[330px]"
//                                             />
//                                         </div>
//                                     </div>

//                     {/* Awards Cards Grid - Responsive */}
//                     <div className="w-full max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-6 px-4 sm:px-8 lg:px-8 py-0 pb-10 mt-2">
//                         {awards.map((award, index) => (
//                             <div
//                                 key={index}
//                                 className="transition-all duration-300 ease-in-out hover:scale-100"
//                             >
//                                 {/* Card with curved borders - setting a fixed aspect ratio for consistency */}
//                                 <div
//                                     className="rounded-[40px] overflow-hidden shadow-lg h-full flex flex-col"
//                                     style={{
//                                         border: `4px solid ${colors.fourthColor || '#ffffff'}`
//                                     }}
//                                 >
//                                     {/* Top Section - Award Title with gold/brown text - Using exact 50% height */}
//                                     {/* <div
//                                         className="px-3 flex items-center justify-center text-center rounded-t-[30px]"
//                                         style={{
//                                             backgroundColor: 'white',
//                                             height: '110px' // Fixed height for top section
//                                         }}
//                                     >
//                                         <p
//                                             className="font-bold text-[10px] md:text-sm leading-tight tracking-wide"
//                                             style={{
//                                                 backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor},${colors.tertiaryColor})`,
//                                                 WebkitBackgroundClip: "text",
//                                                 WebkitTextFillColor: "transparent",
//                                             }}
//                                             dangerouslySetInnerHTML={{ __html: award.organization }}
//                                         />
//                                     </div> */}
//                                     {/* Top Section - Award Title with gold/brown text - Responsive height */}
//                                     <div
//                                         className="px-3 flex items-center justify-center text-center rounded-t-[30px] bg-white 
//              h-[80px] sm:h-[100px] md:h-[100px]"
//                                     >
//                                         <p
//                                             className="font-bold text-[10px] md:text-sm leading-tight tracking-wide"
//                                             style={{
//                                                 backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.tertiaryColor})`,
//                                                 WebkitBackgroundClip: "text",
//                                                 WebkitTextFillColor: "transparent",
//                                             }}
//                                             dangerouslySetInnerHTML={{ __html: award.organization }}
//                                         />
//                                     </div>


//                                     {/* Bottom Section - Awardee Name - Using exact 50% height */}
//                                     {/* <div
//                                         className="px-3 flex items-center justify-center rounded-b-[40px]"
//                                         style={{
//                                             backgroundColor: 'transparent',
//                                             height: '110px' // Fixed height for bottom section - matching top
//                                         }}
//                                     >
//                                         <p
//                                             className="text-white font-bold text-xs sm:text-sm text-center leading-tight tracking-wide"
//                                             dangerouslySetInnerHTML={{ __html: award.categorie }}
//                                         />
//                                     </div> */}
//                                     <div
//                                         className="px-3 flex items-center justify-center rounded-b-[40px] bg-transparent 
//              h-[80px] sm:h-[100px] md:h-[100px]"
//                                     >
//                                         <p
//                                             className="text-white font-bold text-xs sm:text-sm text-center leading-tight tracking-wide"
//                                             dangerouslySetInnerHTML={{ __html: award.categorie }}
//                                         />
//                                     </div>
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



import React from 'react';
import Image from 'next/image';

const Awards = ({ awardsData, colors, fontFamily }) => {
    const awards = awardsData.data;

    return (
        <>
            <section className="">
                <div className="w-full py-8 sm:py-10 lg:py-12" style={{ backgroundColor: `${colors.sixthColor}` }}>
                    {/* Header Section */}
                    <div className="text-center mb-6 lg:mb-10">
                        <h2
                            className="text-3xl sm:text-3xl md:text-4xl lg:text-[50px] font-bold mb-3"
                            style={{
                                fontFamily: "Alumni Sans SC",
                                color: colors.primaryColor,
                            }}
                            dangerouslySetInnerHTML={{ __html: awardsData.groupHeading }}
                        />

                        {/* Divider */}
                        <div className="flex justify-center">
                            <Image
                                src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1770703752444%3A0.013417219728037999.png"
                                alt="Title Divider"
                                width={330}
                                height={12}
                                className="object-contain w-[200px] lg:w-[330px]"
                            />
                        </div>
                    </div>

                    {/* Awards Cards Grid - Responsive */}
                    <div className="w-full max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 px-4 sm:px-8 lg:px-8">
                        {awards.map((award, index) => {
                            const hasOrganization = award.organization && award.organization.trim() !== '';
                            const hasCategory = award.categorie && award.categorie.trim() !== '';
                            
                            // Don't render card if both sections are empty
                            if (!hasOrganization && !hasCategory) return null;
                            
                            return (
                                <div
                                    key={index}
                                    className="transition-all duration-300 ease-in-out hover:scale-[1.02]"
                                >
                                    {/* Card Container */}
                                    <div
                                        className="overflow-hidden shadow-md h-full flex flex-col"
                                        style={{
                                            border: `3px solid ${colors.primaryColor}E6`,
                                            borderRadius: '4px'
                                        }}
                                    >
                                        {/* Top Section - Organization (only render if data exists) */}
                                        {hasOrganization && (
                                            <div
                                                className="px-3 py-4 sm:py-5 flex items-center justify-center text-center"
                                                style={{
                                                    backgroundColor: `${colors.primaryColor}E6`,
                                                    minHeight: '60px'
                                                }}
                                            >
                                                <p
                                                    className="font-semibold text-base sm:text-lg leading-tight tracking-wide"
                                                    style={{
                                                        color: colors.tertiaryColor,
                                                        fontFamily: fontFamily?.font || 'inherit'
                                                    }}
                                                    dangerouslySetInnerHTML={{ __html: award.organization }}
                                                />
                                            </div>
                                        )}

                                        {/* Bottom Section - Category (only render if data exists) */}
                                        {hasCategory && (
                                            <div
                                                className="px-3 py-4 sm:py-5 flex items-center justify-center text-center flex-1"
                                                style={{
                                                    backgroundColor: colors.tertiaryColor,
                                                    minHeight: '70px'
                                                }}
                                            >
                                                <p
                                                    className="font-semibold text-sm sm:text-base leading-tight tracking-wide"
                                                    style={{
                                                        color: colors.primaryColor,
                                                        fontFamily: fontFamily?.font || 'inherit'
                                                    }}
                                                    dangerouslySetInnerHTML={{ __html: award.categorie }}
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Awards;