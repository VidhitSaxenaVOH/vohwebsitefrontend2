import React from 'react';
// import { LiaNotesMedicalSolid } from 'react-icons/lia';
import Image from 'next/image';

const Participate = ({ participate, colors }) => {
    return (
        <>
            <section className=" px-4 pt-8 pb-16 md:px-24 md:py-11 relative flex flex-col items-center justify-center md:max-w-full font-noto-sans">
                <div
                    className="w-full h-full absolute !m-[0] top-[0px] right-[0px] bottom-[0px] left-[0px] z-[1] "
                    style={{ background: `${colors.tertiaryColor}` }}
                />
                <div className="w-auto max-w-[700px] relative inline-block z-[2] shrink-0 ">
                    <h3
                        className="self-stretch  m-auto text-center w-auto"
                        // style={{ color: `${colors.primaryColor}` }}
                        dangerouslySetInnerHTML={{ __html: `${participate.groupHeading}` }}
                    />
                </div>
                {/* ******************* */}
                <div className="self-stretch flex flex-col items-start justify-start gap-[55px] max-w-full text-darkslategray-100 m-auto lg:w-[100%] sm:w-full mt-4 text-justify">
                    <h2
                        className="self-stretch relative z-[2] text-2xl font-semibold"
                        dangerouslySetInnerHTML={{ __html: participate.description }}
                    />

                    <div className="lg:ml-10 self-stretch flex flex-wrap sm:flex-row items-center justify-center gap-10 w-[100%] m-auto text-black z-[2] ">
                        {participate.data.map((item, index) => (
                            <div key={index} className={`h-full m-auto ${index % 2 !== 0 ? 'sm:mx-auto' : ''}`}>
                                {/* <div className="flex gap-2 items-center lg:w-[500px] md:w-[600px] border-2 border-solid"> */}
                                <div className="flex gap-2 items-center lg:w-[500px] md:w-[600px] w-[350px]">
                                    <div className="rounded-md p-2 flex items-center justify-center">
                                        <Image
                                            src={item.icon}
                                            alt="Icon"
                                            width={1000}
                                            height={1000}
                                            quality={100}
                                            className="text-2xl w-6 h-6"
                                        />
                                    </div>
                                    <div className="w-full text-start">
                                        <p
                                            className="relative"
                                            dangerouslySetInnerHTML={{ __html: `${item.points}` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                {/* </div>
                </div> */}
            </section>
        </>
    );
};

export default Participate;



// import React from 'react';
// import Image from 'next/image';

// const Participate = ({ participate, colors }) => {
//     return (
//         <section className="relative min-h-screen flex items-center justify-center px-6 py-10 overflow-hidden">
//             {/* Background with subtle gradient overlay */}
//             <div
//                 className="absolute inset-0 z-0"
//                 style={{
//                     background: `linear-gradient(135deg, ${colors.tertiaryColor}f0, ${colors.tertiaryColor})`
//                 }}
//             />

//             {/* Decorative background elements */}
//             <div className="absolute inset-0 z-0 opacity-5">
//                 <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-white/10 blur-xl animate-pulse"></div>
//                 <div className="absolute bottom-32 right-16 w-24 h-24 rounded-full bg-white/10 blur-xl animate-pulse delay-1000"></div>
//                 <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full bg-white/10 blur-lg animate-pulse delay-500"></div>
//             </div>

//             <div className="relative z-10 w-full max-w-6xl mx-auto">
//                 {/* Header Section */}
//                 {/* <div className="text-center mb-16">
//                     <div className="max-w-4xl mx-auto">
//                         <h3
//                             className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-gray-800 mb-6"
//                             dangerouslySetInnerHTML={{ __html: `${participate.groupHeading}` }}
//                         />
//                         <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"></div>
//                     </div>
//                 </div> */}
//                 <div className="w-full flex items-center justify-center gap-2 sm:gap-4 md:gap-6 lg:gap-8 px-2 md:px-6 md:mb-10">
//                             {/* Left element */}
//                             <div className="flex-shrink-0">
//                                 <div
//                                     className="w-6 sm:w-12 md:w-20 lg:w-56 rounded-full"
//                                     style={{
//                                         height: "4px",
//                                         clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
//                                         backgroundColor: `${colors.primaryColor || "#deeppink"}`,
//                                     }}
//                                 />
//                             </div>

//                             {/* Heading */}
//                             <div className="text-center max-w-[700px]">
//                                 <h3
//                                     className="m-0 text-sm sm:text-base md:text-xl lg:text-2xl font-semibold"
//                                     style={{ color: `${colors.primaryColor || "#deeppink"}` }}
//                                     dangerouslySetInnerHTML={{ __html: `${participate.groupHeading}` }}
//                                 />
//                             </div>

//                             {/* Right element */}
//                             <div className="flex-shrink-0">
//                                 <div
//                                     className="w-6 sm:w-12 md:w-20 lg:w-56 rounded-full"
//                                     style={{
//                                         height: "4px",
//                                         clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
//                                         backgroundColor: `${colors.primaryColor || "#deeppink"}`,
//                                     }}
//                                 />
//                             </div>
//                         </div>

//                 {/* Description */}
//                 <div className="text-center mb-10">
//                     <div className="max-w-3xl mx-auto">
//                         <h2
//                             className="text-lg md:text-xl text-gray-600 font-normal leading-relaxed"
//                             dangerouslySetInnerHTML={{ __html: participate.description }}
//                         />
//                     </div>
//                 </div>

//                 {/* Features Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 max-w-5xl mx-auto">
//                     {participate.data.map((item, index) => (
//                         <div
//                             key={index}
//                             className="group relative"
//                         >
//                             {/* Card */}
//                             <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 border border-white/20">
//                                 {/* Subtle gradient overlay on hover */}
//                                 <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

//                                 <div className="relative z-10 flex items-start gap-6">
//                                     {/* Icon Container */}
//                                     <div className="flex-shrink-0">
//                                         <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm">
//                                             <Image
//                                                 src={item.icon}
//                                                 alt="Feature icon"
//                                                 width={28}
//                                                 height={28}
//                                                 quality={100}
//                                                 className="w-7 h-7 object-contain"
//                                             />
//                                         </div>
//                                     </div>

//                                     {/* Content */}
//                                     <div className="flex-1">
//                                         <div
//                                             className="text-gray-700 leading-relaxed text-base group-hover:text-gray-800 transition-colors duration-300"
//                                             dangerouslySetInnerHTML={{ __html: `${item.points}` }}
//                                         />
//                                     </div>
//                                 </div>

//                                 {/* Decorative corner accent */}
//                                 <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-gray-100/60 to-transparent rounded-2xl transform rotate-45 translate-x-10 -translate-y-10 opacity-50"></div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Participate;


// import React from 'react';
// import Image from 'next/image';

// const Participate = ({ participate, colors, fontFamily }) => {
//     return (
//         <div className="py-16" style={{backgroundColor: `${colors.tertiaryColor}`}}>
//             <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="w-full">
//                     {/* Group Heading */}
//                     {participate.groupHeading && (
//                         <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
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