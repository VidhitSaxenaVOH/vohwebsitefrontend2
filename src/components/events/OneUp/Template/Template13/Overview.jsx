// import Image from 'next/image';

// function Overview({ overViewData, colors, fontFamily }) {
//     const handleScroll = (sectionId, offset) => {
//         const section = document.getElementById(sectionId);
//         const scrollPosition = section.offsetTop - offset;

//         window.scrollTo({
//             top: scrollPosition,
//             behavior: 'smooth',
//         });
//     };
//     // console.log("overViewData: ", overViewData)
//     const registerHandleScroll = () => handleScroll('registration', 70);

//     return (
//         <>
//             <div className="flex flex-col justify-center items-center pt-0 mt-0 pb-[20px] py-6" style={{ backgroundColor: `${colors.sixthColor}` }}>
//                 {/* Dark background with stars pattern */}
//                 <div
//                     className="w-full relative"
//                     style={{
//                         backgroundColor: `${colors.sixthColor}`
//                     }}
//                 >
//                     {/* Responsive container - Full width on mobile/tablet, 80% on desktop */}
//                     <div className="w-full px-4 sm:px-6 md:px-8 lg:w-[80%] lg:px-0 mx-auto py-0 relative z-10">
//                         {/* Heading */}
//                         <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-6 pb-0 bg-transparent overflow-hidden">
//                             {/* Background oversized text - Responsive sizing */}
//                             <h1
//                                 className="absolute text-3xl sm:text-[50px] md:text-[60px] lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.1em] sm:tracking-[0.15em] lg:tracking-[0.15em] whitespace-nowrap text-white hidden sm:block"
//                                 style={{
//                                     fontFamily: "Dancing Script",
//                                     WebkitTextStroke: "1px #ffffff",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
//                             />

//                             {/* Center bold title - Responsive sizing */}
//                             <h2
//                                 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent tracking-wide sm:tracking-wider lg:tracking-wider py-2"
//                                 style={{
//                                     fontFamily: "Dancing Script",
//                                     backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                                     WebkitBackgroundClip: "text",
//                                     WebkitTextFillColor: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
//                             />
//                         </div>

//                         {/* Trophy/Award Image - Responsive sizing and spacing */}
//                         <div className="flex justify-center mb-0">
//                             <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-none">
//                                 {/* Glowing effect behind image */}
//                                 <div className="absolute inset-0"></div>

//                                 {/* Image container - Responsive dimensions */}
//                                 <div className="relative">
//                                     <Image
//                                         width={1000}
//                                         height={1000}
//                                         className="w-full h-[100px] sm:h-[250px] md:h-[150px] lg:h-[350px] object-contain"
//                                         loading="lazy"
//                                         alt="Award Image"
//                                         src={overViewData.data[0]?.image}
//                                     />
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Description - Responsive text and spacing */}
//                         <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-10 max-w-full sm:max-w-2xl md:max-w-3xl lg:max-w-5xl mx-auto px-2 sm:px-4 lg:px-0 lg:mt-2">
//                             <div
//                                 className="text-sm sm:text-base md:text-lg lg:text-xl text-white leading-relaxed"
//                                 style={{ fontFamily: `${fontFamily.font}` }}
//                                 dangerouslySetInnerHTML={{ __html: overViewData.description }}
//                             />
//                         </div>

//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// }

// export default Overview;


import Image from "next/image";

function Overview({ overViewData, colors, fontFamily }) {
    return (
        <section
            className="w-full py-8 sm:py-10 lg:py-12"
            style={{ backgroundColor: colors.sixthColor }}
        >
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">

                {/* Heading Section */}
                <div className="text-center mb-6 lg:mb-6">
                    <h2
                        className="
                            text-3xl
                            sm:text-3xl
                            md:text-4xl
                            lg:text-[50px]
                            font-bold
                            mb-3
                        "
                        style={{
                            fontFamily: "Alumni Sans SC",
                            color: colors.primaryColor,
                        }}
                        dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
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

                {/* Content Section */}
                <div
                    className="
                        grid
                        grid-cols-1
                        lg:grid-cols-[30%_70%]
                        items-center
                        gap-8
                        lg:gap-4
                        max-w-6xl
                        mx-auto
                    "
                >
                    {/* Trophy Image */}
                    <div className="flex justify-center">
                        <Image
                            src={overViewData.data[0]?.image}
                            alt="Stroke Excellence Award Trophy"
                            width={800}
                            height={800}
                            priority
                            className="
                                w-[160px]
                                sm:w-[220px]
                                md:w-[260px]
                                lg:w-[300px]
                                object-contain
                            "
                        />
                    </div>

                    {/* Description */}
                    <div
                        className="
                            text-sm
                            sm:text-base
                            md:text-[17px]
                            lg:text-lg
                            leading-relaxed
                            max-w-3xl
                            mx-auto
                            lg:mx-auto
                            tracking-normal
                        "
                        style={{
                            fontFamily: fontFamily.font,
                            color: colors.secondaryColor,
                        }}
                        dangerouslySetInnerHTML={{
                            __html: overViewData.description,
                        }}
                    />
                </div>
            </div>
        </section>
    );
}

export default Overview;
