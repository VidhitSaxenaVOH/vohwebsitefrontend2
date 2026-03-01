import { React, useEffect, useRef } from 'react';
import Link from 'next/link';

const Registration = ({ registerData, colors, fontFamily }) => {
    const registration = registerData.data;

    const headingRefs = useRef([]);
    useEffect(() => {
        const updateRefsHeight = (refs) => {
            if (refs.current.length > 0) {
                const maxHeight = Math.max(...refs.current.map((ref) => ref.clientHeight));
                refs.current.forEach((ref) => {
                    if (ref) ref.style.height = `${maxHeight}px`;
                });
            }
        };

        updateRefsHeight(headingRefs);
    }, [registration]);

    return (
        <div id="registration">
            <section className=" pb-6 self-stretch flex flex-row items-start justify-center px-5 box-border max-w-full text-left">
                <div className="w-[100%] flex flex-col items-start justify-start gap-[23.1px] max-w-full mt-16 ">
                    {/* ******************* */}
                    <div className="w-auto m-auto max-w-[700px] ">
                        <h3
                            className="self-stretch relative text-center w-auto"
                            // style={{ color: `${colors.primaryColor}` }}
                            dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
                        />
                    </div>
                    {/* ******************* */}
                    <div className="self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${registerData.description}`,
                            }}
                        />
                    </div>
                    {/* <div className="grid grid-cols-1 sm:grid-cols-3 lg:w-[70%] justify-center align-center gap-5 mt-5 m-auto"> */}
                    <div className="flex flex-wrap justify-center items-center lg:w-[90%]  align-center gap-10 mt-5 m-auto">

                        {registration.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white lg:w-[25%] md:w-[45%] w-[90%] rounded-lg p-4 shadow-[rgba(50,50,93,0.25)_0px_2px_5px_-1px,rgba(0,0,0,0.3)_0px_1px_3px_-1px] text-center hover:shadow-2xl transition duration-300 "
                            >   
                                <div
                                    className=" flex flex-col justify-between"
                                    ref={(el) => (headingRefs.current[index] = el)}
                                >
                                    <div className="min-h-[70px] line-clamp-2">
                                        <h2
                                            className="mb-8"
                                            dangerouslySetInnerHTML={{
                                                __html: `${item.registrationType}`,
                                            }}
                                        />
                                    </div>
                                    {item.registrationFee && (
                                        <p
                                            className="mt-4 min-h-[2rem] text-2xl" style={{ fontFamily: `${fontFamily.font}` }}
                                            dangerouslySetInnerHTML={{
                                                __html: `${item.registrationFee}`,
                                            }}
                                        />
                                    )}

                                    <p
                                        className="mt-4 min-h-[2rem]"
                                        dangerouslySetInnerHTML={{ __html: `${item.comments}` }}
                                    />
                                    <p
                                        className="mt-4 min-h-[2rem]"
                                        dangerouslySetInnerHTML={{
                                            __html: `${item.description}`,
                                        }}
                                    />
                                </div>
                                {item.saveMySeat && (
                                    <Link href={item.registrationLink} target="_blank">
                                        <button
                                            className="text-md w-[80%] mt-16 mb-6 px-4 py-2 text-white hover:text-black transition duration-700 bg-[transparent] self-stretch hover:shadow-[0px_4px_4px_rgba(0,_0,_0,_0.25)] rounded-md  box-border font-text-3 hover:bg-white"
                                            style={{
                                                background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                                                width: 'fit-content',
                                                height: 'fit-content',
                                            }}
                                            onMouseEnter={(e) =>
                                                (e.target.style.background = `linear-gradient(180deg,${colors.primaryColor},${colors.tertiaryColor})`)
                                            }
                                            onMouseLeave={(e) =>
                                                (e.target.style.background = `linear-gradient(${colors.primaryColor}, ${colors.secondaryColor})`)
                                            }
                                            dangerouslySetInnerHTML={{
                                                __html: `${item.saveMySeat}`,
                                            }}
                                        />
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Registration;


// import { React, useEffect, useRef } from 'react';
// import Link from 'next/link';

// const Registration = ({ registerData, colors, fontFamily }) => {
//     const registration = registerData.data;

//     const headingRefs = useRef([]);
//     useEffect(() => {
//         const updateRefsHeight = (refs) => {
//             if (refs.current.length > 0) {
//                 const maxHeight = Math.max(...refs.current.map((ref) => ref.clientHeight));
//                 refs.current.forEach((ref) => {
//                     if (ref) ref.style.height = `${maxHeight}px`;
//                 });
//             }
//         };

//         updateRefsHeight(headingRefs);
//     }, [registration]);

//     return (
//         <div id="registration" className="relative">
//             {/* Background with subtle pattern */}
//             <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white opacity-80">
//                 <div className="absolute inset-0 opacity-5">
//                     <div className="absolute top-20 right-10 w-40 h-40 rounded-full bg-blue-200 blur-3xl animate-pulse"></div>
//                     <div className="absolute bottom-32 left-16 w-32 h-32 rounded-full bg-purple-200 blur-2xl animate-pulse delay-1000"></div>
//                 </div>
//             </div>

//             <section className="relative z-10 py-10 px-6">
//                 <div className="max-w-7xl mx-auto">
//                     {/* Header Section */}
//                     <div className="text-center mb-16">
//                         <div className="max-w-4xl mx-auto">
//                             <h3
//                                 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-800 mb-6"
//                                 dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
//                             />
//                             <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto mb-8"></div>
//                         </div>

//                         <div className="max-w-3xl mx-auto">
//                             <p
//                                 className="text-lg text-gray-600 leading-relaxed font-medium"
//                                 dangerouslySetInnerHTML={{ __html: registerData.description }}
//                             />
//                         </div>
//                     </div>

//                     {/* Registration Cards Grid */}
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
//                         {registration.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="group relative bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-white/20"
//                             >
//                                 {/* Decorative top border */}
//                                 <div 
//                                     className="h-1 w-full"
//                                     style={{ 
//                                         background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})` 
//                                     }}
//                                 />

//                                 {/* Card Content */}
//                                 <div className="p-8">
//                                     <div
//                                         className="flex flex-col justify-between h-full"
//                                         ref={(el) => (headingRefs.current[index] = el)}
//                                     >
//                                         {/* Registration Type */}
//                                         <div className="mb-6">
//                                             <h2
//                                                 className="text-2xl font-bold text-gray-800 text-center leading-tight mb-4 min-h-[70px] line-clamp-2 flex items-center justify-center"
//                                                 dangerouslySetInnerHTML={{ __html: item.registrationType }}
//                                             />
//                                         </div>

//                                         {/* Registration Fee */}
//                                         {item.registrationFee && (
//                                             <div className="text-center mb-6">
//                                                 <div 
//                                                     className="inline-block px-6 py-3 rounded-lg shadow-sm"
//                                                     style={{ 
//                                                         background: `linear-gradient(135deg, ${colors.primaryColor}15, ${colors.secondaryColor}15)`,
//                                                         border: `2px solid ${colors.primaryColor}30`
//                                                     }}
//                                                 >
//                                                     <p
//                                                         className="text-3xl font-bold text-gray-800 min-h-[2rem]"
//                                                         style={{ fontFamily: fontFamily.font }}
//                                                         dangerouslySetInnerHTML={{ __html: item.registrationFee }}
//                                                     />
//                                                 </div>
//                                             </div>
//                                         )}

//                                         {/* Comments and Description */}
//                                         <div className="space-y-4 flex-1">
//                                             <p
//                                                 className="text-gray-600 text-center leading-relaxed min-h-[2rem]"
//                                                 dangerouslySetInnerHTML={{ __html: item.comments }}
//                                             />
//                                             <p
//                                                 className="text-gray-500 text-center text-sm leading-relaxed min-h-[2rem]"
//                                                 dangerouslySetInnerHTML={{ __html: item.description }}
//                                             />
//                                         </div>

//                                         {/* Registration Button */}
//                                         {item.saveMySeat && (
//                                             <div className="mt-8 text-center">
//                                                 <Link href={item.registrationLink} target="_blank">
//                                                     <button
//                                                         className="relative overflow-hidden px-8 py-4 text-white font-semibold rounded-lg transition-all duration-500 transform hover:scale-105 hover:shadow-xl group-hover:shadow-lg min-w-[200px]"
//                                                         style={{
//                                                             background: `linear-gradient(135deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
//                                                         }}
//                                                         onMouseEnter={(e) => {
//                                                             e.target.style.background = `linear-gradient(135deg, ${colors.primaryColor}, ${colors.tertiaryColor})`;
//                                                             e.target.style.transform = 'scale(1.05) translateY(-2px)';
//                                                         }}
//                                                         onMouseLeave={(e) => {
//                                                             e.target.style.background = `linear-gradient(135deg, ${colors.primaryColor}, ${colors.secondaryColor})`;
//                                                             e.target.style.transform = 'scale(1)';
//                                                         }}
//                                                     >
//                                                         {/* Button shine effect */}
//                                                         <div className="absolute inset-0 -top-2 -left-2 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 group-hover:animate-shine"></div>

//                                                         <span
//                                                             dangerouslySetInnerHTML={{ __html: item.saveMySeat }}
//                                                         />
//                                                     </button>
//                                                 </Link>
//                                             </div>
//                                         )}
//                                     </div>
//                                 </div>

//                                 {/* Decorative corner element */}
//                                 <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/10 to-transparent rounded-full transform translate-x-10 -translate-y-10 opacity-60"></div>

//                                 {/* Subtle glow effect on hover */}
//                                 <div 
//                                     className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
//                                     style={{ 
//                                         background: `radial-gradient(circle at center, ${colors.primaryColor}40, transparent 70%)` 
//                                     }}
//                                 />
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//
//         </div>
//     );
// };

// export default Registration;



// import { React, useEffect, useRef } from 'react';
// import Link from 'next/link';

// const Registration = ({ registerData, colors, fontFamily }) => {
//     const registration = registerData.data;

//     const headingRefs = useRef([]);
//     useEffect(() => {
//         const updateRefsHeight = (refs) => {
//             if (refs.current.length > 0) {
//                 const maxHeight = Math.max(...refs.current.map((ref) => ref.clientHeight));
//                 refs.current.forEach((ref) => {
//                     if (ref) ref.style.height = `${maxHeight}px`;
//                 });
//             }
//         };

//         updateRefsHeight(headingRefs);
//     }, [registration]);

//     // Determine the grid layout based on number of cards
//     const getGridLayout = () => {
//         if (registration.length === 1) {
//             return "flex justify-center"; // Single card - center it
//         } else if (registration.length === 2) {
//             return "flex flex-wrap justify-center"; // Two cards - side by side
//         } else {
//             return "flex flex-wrap justify-center"; // Three or more cards
//         }
//     };

//     // Determine card width based on number of cards
//     const getCardWidth = () => {
//         if (registration.length === 1) {
//             return "w-[90%] md:w-[60%] lg:w-[30%]"; // Wider for single card
//         } else if (registration.length === 2) {
//             return "w-[90%] md:w-[45%]"; // Two cards side by side
//         } else {
//             return "w-[90%] md:w-[45%] lg:w-[25%]"; // Default for three or more
//         }
//     };

//     return (
//         <div id="registration" className="relative">
//             {/* Background with subtle pattern */}
//             <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white opacity-80">
//                 <div className="absolute inset-0 opacity-5">
//                     <div className="absolute top-20 right-10 w-40 h-40 rounded-full bg-blue-200 blur-3xl animate-pulse"></div>
//                     <div className="absolute bottom-32 left-16 w-32 h-32 rounded-full bg-purple-200 blur-2xl animate-pulse delay-1000"></div>
//                 </div>
//             </div>

//             <section className="relative z-10 py-10 px-6">
//                 <div className="max-w-7xl mx-auto">
//                     {/* Header Section */}
//                     <div className="text-center mb-16">
//                         {/* <div className="max-w-4xl mx-auto">
//                             <h3
//                                 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-800 mb-6"
//                                 dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
//                             />
//                             <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto mb-8"></div>
//                         </div> */}
//                         {registerData.groupHeading && (
//                             // reduced gap from 22px → 8px
//                             <div className="self-stretch flex flex-col items-center justify-center box-border gap-[8px] max-w-full md:px-6">
//                                 <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto">
//                                     <div className="flex flex-col items-center justify-center box-border min-w-[175px] max-w-[300px] md:flex-1">
//                                         <div className="relative mr-2 sm:mr-3">
//                                             <div
//                                                 className="w-8 sm:w-16 md:w-20 lg:w-56 rounded-full"
//                                                 style={{
//                                                     height: '4px',
//                                                     clipPath: 'polygon(0 50%, 100% 0, 100% 100%, 0 50%)',
//                                                     backgroundColor: `${colors.secondaryColor || '#deeppink'}`
//                                                 }}
//                                             />
//                                         </div>
//                                     </div>
//                                     <div className="w-auto max-w-[700px]">
//                                         <h3
//                                             className="self-stretch relative m-auto mx-0 text-center w-auto mt-0 mb-0"
//                                             style={{ color: `${colors.primaryColor || '#deeppink'}` }}
//                                             dangerouslySetInnerHTML={{ __html: `${registerData.groupHeading}` }}
//                                         />
//                                     </div>
//                                     <div className="flex flex-col items-center justify-center px-0 pb-0 box-border min-w-[170px] max-w-[300px] md:flex-1">
//                                         <div className="relative ml-2 sm:ml-3">
//                                             <div
//                                                 className="w-8 sm:w-16 md:w-20 lg:w-56 rounded-full"
//                                                 style={{
//                                                     height: '4px',
//                                                     clipPath: 'polygon(0 0, 100% 50%, 0 100%, 0 0)',
//                                                     backgroundColor: `${colors.secondaryColor || '#deeppink'}`
//                                                 }}
//                                             />
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         )}
//                         <div className="max-w-3xl mx-auto">
//                             <p
//                                 className="text-lg text-gray-600 leading-relaxed font-medium"
//                                 dangerouslySetInnerHTML={{ __html: registerData.description }}
//                             />
//                         </div>
//                     </div>

//                     {/* Registration Cards Container */}
//                     <div className={`${getGridLayout()} gap-8 mt-5 mx-auto`}>
//                         {registration.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className={`group relative bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-white/20 ${getCardWidth()}`}
//                             >
//                                 {/* Decorative top border */}
//                                 <div 
//                                     className="h-1 w-full"
//                                     style={{ 
//                                         background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})` 
//                                     }}
//                                 />

//                                 {/* Card Content */}
//                                 <div className="p-8">
//                                     <div
//                                         className="flex flex-col justify-between h-full"
//                                         ref={(el) => (headingRefs.current[index] = el)}
//                                     >
//                                         {/* Registration Type */}
//                                         <div className="mb-6">
//                                             <h2
//                                                 className="text-2xl font-bold text-gray-800 text-center leading-tight mb-4 min-h-[70px] line-clamp-2 flex items-center justify-center"
//                                                 dangerouslySetInnerHTML={{ __html: item.registrationType }}
//                                             />
//                                         </div>

//                                         {/* Registration Fee */}
//                                         {item.registrationFee && (
//                                             <div className="text-center mb-6">
//                                                 <div 
//                                                     className="inline-block px-6 py-3 rounded-lg shadow-sm"
//                                                     style={{ 
//                                                         background: `linear-gradient(135deg, ${colors.primaryColor}15, ${colors.secondaryColor}15)`,
//                                                         border: `2px solid ${colors.primaryColor}30`
//                                                     }}
//                                                 >
//                                                     <p
//                                                         className="text-3xl font-bold text-gray-800 min-h-[2rem]"
//                                                         style={{ fontFamily: fontFamily.font }}
//                                                         dangerouslySetInnerHTML={{ __html: item.registrationFee }}
//                                                     />
//                                                 </div>
//                                             </div>
//                                         )}

//                                         {/* Comments and Description */}
//                                         <div className="space-y-4 flex-1">
//                                             <p
//                                                 className="text-gray-600 text-center leading-relaxed min-h-[2rem]"
//                                                 dangerouslySetInnerHTML={{ __html: item.comments }}
//                                             />
//                                             <p
//                                                 className="text-gray-500 text-center text-sm leading-relaxed min-h-[2rem]"
//                                                 dangerouslySetInnerHTML={{ __html: item.description }}
//                                             />
//                                         </div>

//                                         {/* Registration Button */}
//                                         {item.saveMySeat && (
//                                             <div className="mt-8 text-center">
//                                                 <Link href={item.registrationLink} target="_blank">
//                                                     <button
//                                                         className="text-md w-[80%] px-4 py-2 text-white hover:text-black transition duration-700 bg-[transparent] self-stretch hover:shadow-[0px_4px_4px_rgba(0,_0,_0,_0.25)] rounded-md box-border hover:bg-white relative overflow-hidden transition-all duration-500 transform hover:scale-105"
//                                                         style={{
//                                                             background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
//                                                             width: 'fit-content',
//                                                             height: 'fit-content',
//                                                         }}
//                                                         onMouseEnter={(e) => {
//                                                             e.target.style.background = `linear-gradient(180deg, ${colors.primaryColor}, ${colors.tertiaryColor})`;
//                                                             e.target.style.transform = 'scale(1.05) translateY(-2px)';
//                                                         }}
//                                                         onMouseLeave={(e) => {
//                                                             e.target.style.background = `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`;
//                                                             e.target.style.transform = 'scale(1)';
//                                                         }}
//                                                         dangerouslySetInnerHTML={{
//                                                             __html: `${item.saveMySeat}`,
//                                                         }}
//                                                     />
//                                                 </Link>
//                                             </div>
//                                         )}
//                                     </div>
//                                 </div>

//                                 {/* Decorative corner element */}
//                                 <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/10 to-transparent rounded-full transform translate-x-10 -translate-y-10 opacity-60"></div>

//                                 {/* Subtle glow effect on hover */}
//                                 <div 
//                                     className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
//                                     style={{ 
//                                         background: `radial-gradient(circle at center, ${colors.primaryColor}40, transparent 70%)` 
//                                     }}
//                                 />
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default Registration;


// import { React, useEffect, useRef } from 'react';
// import Link from 'next/link';

// const Registration = ({ registerData, colors, fontFamily }) => {
//     const registration = registerData.data;

//     const headingRefs = useRef([]);
//     useEffect(() => {
//         const updateRefsHeight = (refs) => {
//             if (refs.current.length > 0) {
//                 const maxHeight = Math.max(...refs.current.map((ref) => ref.clientHeight));
//                 refs.current.forEach((ref) => {
//                     if (ref) ref.style.height = `${maxHeight}px`;
//                 });
//             }
//         };

//         updateRefsHeight(headingRefs);
//     }, [registration]);

//     // Determine the grid layout based on number of cards
//     const getGridLayout = () => {
//         if (registration.length === 1) {
//             return "grid-cols-1"; // Single card - center it
//         } else if (registration.length === 2) {
//             return "grid-cols-1 sm:grid-cols-2"; // Two cards - side by side
//         } else {
//             return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"; // Three or more cards
//         }
//     };

//     return (
//         <div id="registration" className="relative">
//             <section
//                 className="relative overflow-hidden pb-4 sm:pb-6 lg:pb-16 p-6"
//                 style={{ backgroundColor: `${colors.tertiaryColor || '#EDDEBA'}` }}
//             >
//                 <div className="max-w-7xl mx-auto">
//                     {/* Header Section */}
//                     <div className="text-center">
//                         {registerData.groupHeading && (
//                             <div className="self-stretch flex flex-col items-center justify-center box-border gap-[8px] max-w-full md:px-6 md:mb-12">
//                                 <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto">
//                                     <div className="flex flex-col items-center justify-center box-border min-w-[175px] max-w-[300px] md:flex-1">
//                                         <div className="relative">
//                                             <div
//                                                 className="w-8 sm:w-16 md:w-20 lg:w-56 rounded-full"
//                                                 style={{
//                                                     height: '4px',
//                                                     clipPath: 'polygon(0 50%, 100% 0, 100% 100%, 0 50%)',
//                                                     backgroundColor: `${colors.secondaryColor || '#deeppink'}`
//                                                 }}
//                                             />
//                                         </div>
//                                     </div>
//                                     <div className="w-auto max-w-[700px]">
//                                         <h3
//                                             className="self-stretch relative m-auto mx-0 text-center w-auto mt-0 mb-0"
//                                             style={{ color: `${colors.primaryColor || '#deeppink'}` }}
//                                             dangerouslySetInnerHTML={{ __html: `${registerData.groupHeading}` }}
//                                         />
//                                     </div>
//                                     <div className="flex flex-col items-center justify-center px-0 pb-0 box-border min-w-[170px] max-w-[300px] md:flex-1">
//                                         <div className="relative">
//                                             <div
//                                                 className="w-8 sm:w-16 md:w-20 lg:w-56 rounded-full"
//                                                 style={{
//                                                     height: '4px',
//                                                     clipPath: 'polygon(0 0, 100% 50%, 0 100%, 0 0)',
//                                                     backgroundColor: `${colors.secondaryColor || '#deeppink'}`
//                                                 }}
//                                             />
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         )}

//                         {/* Description */}
//                         <div className="text-center mb-6 sm:mb-8 lg:mb-12 px-4">
//                             <p
//                                 className="text-lg text-gray-600 leading-relaxed font-medium max-w-3xl mx-auto"
//                                 dangerouslySetInnerHTML={{ __html: registerData.description }}
//                             />
//                         </div>
//                     </div>

//                     {/* Registration Cards Container */}
//                     <div className={`mt-4 sm:mt-6 lg:mt-8 grid gap-6 sm:gap-8 lg:gap-10 ${getGridLayout()} max-w-5xl mx-auto px-8 sm:px-6 lg:px-0`}>
//                         {registration.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="group rounded-lg p-4 sm:p-6 lg:p-8 transition duration-300 transform hover:scale-105 bg-transparent text-gray-800 hover:text-white"
//                                 style={{
//                                     boxShadow: `0 6px 20px rgba(${colors.primaryColor ? colors.primaryColor.replace('#', '').match(/.{2}/g).map(x => parseInt(x, 16)).join(', ') : '162, 27, 67'}, 0.5)`
//                                 }}
//                                 onMouseEnter={(e) => {
//                                     e.currentTarget.style.backgroundColor = colors.secondaryColor || '#A45E5F';
//                                 }}
//                                 onMouseLeave={(e) => {
//                                     e.currentTarget.style.backgroundColor = 'transparent';
//                                 }}
//                             >
//                                 <div
//                                     className="flex flex-col justify-between h-full"
//                                     ref={(el) => (headingRefs.current[index] = el)}
//                                 >
//                                     {/* Registration Type */}
//                                     <h3
//                                         className="text-lg sm:text-xl lg:text-2xl font-bold text-center mb-2 sm:mb-3 min-h-[70px] line-clamp-2 flex items-center justify-center"
//                                         dangerouslySetInnerHTML={{ __html: item.registrationType }}
//                                     />

//                                     {/* Registration Fee */}
//                                     {item.registrationFee && (
//                                         <div className="text-center mb-4 sm:mb-6 lg:mb-8">
//                                             <div className="flex items-center justify-center mb-1">
//                                                 {/* Rupee Icon */}
//                                                 <span
//                                                     className="text-xl sm:text-2xl lg:text-3xl font-bold mr-1"
//                                                     style={{ fontFamily: fontFamily.font }}
//                                                 >
//                                                     ₹
//                                                 </span>

//                                                 {/* Registration Fee */}
//                                                 <p
//                                                     className="text-xl sm:text-2xl lg:text-3xl font-bold m-0"
//                                                     style={{ fontFamily: fontFamily.font }}
//                                                     dangerouslySetInnerHTML={{ __html: item.registrationFee }}
//                                                 />
//                                             </div>

//                                             {/* GST Info */}
//                                             {item.gstInfo && (
//                                                 <p
//                                                     className="text-xs sm:text-sm opacity-75"
//                                                     dangerouslySetInnerHTML={{ __html: item.gstInfo }}
//                                                 />
//                                             )}
//                                         </div>
//                                     )}


//                                     {/* Features/Benefits */}
//                                     {item.features && (
//                                         <div className="mb-4 sm:mb-5 lg:mb-6 space-y-1">
//                                             {item.features.map((feature, i) => (
//                                                 <div key={i} className={`flex items-start gap-2 sm:gap-3 ${!feature.available ? 'opacity-60' : ''}`}>
//                                                     <span className="mt-0.5 text-sm sm:text-base lg:text-lg">
//                                                         {feature.available ? "✓" : "✕"}
//                                                     </span>
//                                                     <span className={`text-[12px] sm:text-base lg:text-md leading-relaxed ${!feature.available ? 'line-through' : ''}`}>
//                                                         {feature.text}
//                                                     </span>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     )}

//                                     {/* Comments and Description */}
//                                     <div className="space-y-2 flex-1 mb-4">
//                                         {item.comments && (
//                                             <p
//                                                 className="text-gray-600 group-hover:text-gray-200 text-center leading-relaxed text-sm"
//                                                 dangerouslySetInnerHTML={{ __html: item.comments }}
//                                             />
//                                         )}
//                                         {item.description && (
//                                             <p
//                                                 className="text-gray-500 group-hover:text-gray-300 text-center text-xs leading-relaxed"
//                                                 dangerouslySetInnerHTML={{ __html: item.description }}
//                                             />
//                                         )}
//                                     </div>

//                                     {/* Registration Button */}
//                                     {item.saveMySeat && (
//                                         <div className="text-center">
//                                             <Link href={item.registrationLink} target="_blank">
//                                                 <button
//                                                     className="inline-block rounded-full px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 lg:py-3 text-xs sm:text-sm font-bold transition duration-300 hover:scale-105 hover:shadow-md text-white"
//                                                     style={{
//                                                         backgroundColor: `${colors.secondaryColor || '#A45E5F'}`,
//                                                         color: `${colors.tertiaryColor || '#EDDEBA'}`
//                                                     }}
//                                                     onMouseEnter={(e) => {
//                                                         e.target.style.backgroundColor = colors.tertiaryColor || '#EDDEBA';
//                                                         e.target.style.color = colors.secondaryColor || '#A45E5F';
//                                                     }}
//                                                     onMouseLeave={(e) => {
//                                                         e.target.style.backgroundColor = colors.secondaryColor || '#A45E5F';
//                                                         e.target.style.color = colors.tertiaryColor || '#EDDEBA';
//                                                     }}
//                                                     dangerouslySetInnerHTML={{
//                                                         __html: `${item.saveMySeat}`,
//                                                     }}
//                                                 />
//                                             </Link>
//                                         </div>
//                                     )}
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default Registration;


// import { React, useEffect, useRef } from "react";
// import Link from "next/link";

// const Registration = ({ registerData, colors, fontFamily }) => {
//     const registration = registerData.data;
//     console.log("registration font: ", fontFamily)
//     const headingRefs = useRef([]);
//     useEffect(() => {
//         const updateRefsHeight = (refs) => {
//             if (refs.current.length > 0) {
//                 const maxHeight = Math.max(
//                     ...refs.current.map((ref) => ref.clientHeight)
//                 );
//                 refs.current.forEach((ref) => {
//                     if (ref) ref.style.height = `${maxHeight}px`;
//                 });
//             }
//         };

//         updateRefsHeight(headingRefs);
//     }, [registration]);

//     // Determine the grid layout based on number of cards
//     const getGridLayout = () => {
//         if (registration.length === 1) {
//             return "grid-cols-1";
//         } else if (registration.length === 2) {
//             return "grid-cols-1 sm:grid-cols-2";
//         } else {
//             return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
//         }
//     };

//     // Determine max width based on number of cards
//     const getMaxWidth = () => {
//         if (registration.length === 1) {
//             return "max-w-lg";
//         } else if (registration.length === 2) {
//             return "max-w-4xl";
//         } else {
//             return "max-w-5xl";
//         }
//     };

//     return (
//         <div id="registration" className="relative">
//             <section
//                 className="relative overflow-hidden pb-4 sm:pb-6 lg:pb-16 p-6"
//                 style={{ backgroundColor: `${colors.tertiaryColor || "#EDDEBA"}` }}
//             >
//                 <div className="max-w-7xl mx-auto">
//                     {/* Header Section */}
//                     <div className="text-center">
//                         {registerData.groupHeading && (
//                             <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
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
//                                     dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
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
//                         )}

//                         {/* Description */}
//                         <div className="text-center mb-6 sm:mb-8 lg:mb-12 px-4">
//                             <p
//                                 className="text-lg text-gray-600 leading-relaxed font-medium max-w-3xl mx-auto"
//                                 dangerouslySetInnerHTML={{ __html: registerData.description }}
//                             />
//                         </div>
//                     </div>

//                     {/* Registration Cards Container */}
//                     <div
//                         className={`mt-4 sm:mt-6 lg:mt-8 grid gap-6 sm:gap-8 lg:gap-10 ${getGridLayout()} ${getMaxWidth()} mx-auto px-8 sm:px-6 lg:px-0 justify-center`}
//                     >
//                         {registration.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="group rounded-lg p-4 sm:p-6 lg:p-8 transition duration-300 transform hover:scale-105 bg-transparent text-gray-800 hover:text-white"
//                                 style={{
//                                     boxShadow: `0 6px 20px rgba(${colors.primaryColor
//                                             ? colors.primaryColor
//                                                 .replace("#", "")
//                                                 .match(/.{2}/g)
//                                                 .map((x) => parseInt(x, 16))
//                                                 .join(", ")
//                                             : "162, 27, 67"
//                                         }, 0.5)`,
//                                 }}
//                                 onMouseEnter={(e) => {
//                                     e.currentTarget.style.backgroundColor =
//                                         colors.fourthColor || "#A45E5F";
//                                 }}
//                                 onMouseLeave={(e) => {
//                                     e.currentTarget.style.backgroundColor = "transparent";
//                                 }}
//                             >
//                                 <div
//                                     className="flex flex-col justify-between h-full"
//                                     ref={(el) => (headingRefs.current[index] = el)}
//                                 >
//                                     {/* Registration Type */}
//                                     <h3
//                                         className="text-lg sm:text-xl lg:text-2xl font-bold text-center mb-2 sm:mb-3 min-h-[70px] line-clamp-2 flex items-center justify-center"
//                                         dangerouslySetInnerHTML={{
//                                             __html: item.registrationType,
//                                         }}
//                                     />

//                                     {/* Registration Fee */}
//                                     {item.registrationFee && (
//                                         <div className="text-center mb-4 sm:mb-6 lg:mb-8">
//                                             <div className="flex items-center justify-center mb-1">
//                                                 <span
//                                                     className="text-xl sm:text-2xl lg:text-3xl font-bold mr-1"
//                                                     style={{ fontFamily: fontFamily.font }}
//                                                 >
//                                                     ₹
//                                                 </span>
//                                                 <p
//                                                     className="text-xl sm:text-2xl lg:text-3xl font-bold m-0"
//                                                     style={{ fontFamily: fontFamily.font }}
//                                                     dangerouslySetInnerHTML={{
//                                                         __html: item.registrationFee,
//                                                     }}
//                                                 />
//                                             </div>

//                                             {item.gstInfo && (
//                                                 <p
//                                                     className="text-xs sm:text-sm opacity-75"
//                                                     dangerouslySetInnerHTML={{
//                                                         __html: item.gstInfo,
//                                                     }}
//                                                 />
//                                             )}
//                                         </div>
//                                     )}

//                                     {/* Features */}
//                                     {item.features && (
//                                         <div className="mb-4 sm:mb-5 lg:mb-6 space-y-1">
//                                             {item.features.map((feature, i) => (
//                                                 <div
//                                                     key={i}
//                                                     className={`flex items-start gap-2 sm:gap-3 ${!feature.available ? "opacity-60" : ""
//                                                         }`}
//                                                 >
//                                                     <span className="mt-0.5 text-sm sm:text-base lg:text-lg">
//                                                         {feature.available ? "✓" : "✕"}
//                                                     </span>
//                                                     <span
//                                                         className={`text-[12px] sm:text-base lg:text-md leading-relaxed ${!feature.available ? "line-through" : ""
//                                                             }`}
//                                                     >
//                                                         {feature.text}
//                                                     </span>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     )}

//                                     {/* Comments and Description */}
//                                     <div className="space-y-2 flex-1 mb-4">
//                                         {item.comments && (
//                                             <p
//                                                 className="text-gray-600 group-hover:text-gray-200 text-center leading-relaxed text-sm"
//                                                 dangerouslySetInnerHTML={{ __html: item.comments }}
//                                             />
//                                         )}
//                                         {item.description && (
//                                             <p
//                                                 className="text-gray-500 group-hover:text-gray-300 text-center text-xs leading-relaxed"
//                                                 dangerouslySetInnerHTML={{
//                                                     __html: item.description,
//                                                 }}
//                                             />
//                                         )}
//                                     </div>

//                                     {/* Button */}
//                                     {item.saveMySeat && (
//                                         <div className="text-center">
//                                             <Link href={item.registrationLink} target="_blank">
//                                                 <button
//                                                     className="inline-block rounded-full px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 lg:py-3 text-xs sm:text-sm font-bold transition duration-300 hover:scale-105 hover:shadow-md text-white"
//                                                     style={{
//                                                         backgroundColor: `${colors.fourthColor || "#A45E5F"
//                                                             }`,
//                                                         color: `${colors.tertiaryColor || "#EDDEBA"}`,
//                                                     }}
//                                                     onMouseEnter={(e) => {
//                                                         e.target.style.backgroundColor =
//                                                             colors.tertiaryColor || "#EDDEBA";
//                                                         e.target.style.color =
//                                                             colors.fourthColor || "#A45E5F";
//                                                     }}
//                                                     onMouseLeave={(e) => {
//                                                         e.target.style.backgroundColor =
//                                                             colors.fourthColor || "#A45E5F";
//                                                         e.target.style.color =
//                                                             colors.tertiaryColor || "#EDDEBA";
//                                                     }}
//                                                     dangerouslySetInnerHTML={{
//                                                         __html: `${item.saveMySeat}`,
//                                                     }}
//                                                 />
//                                             </Link>
//                                         </div>
//                                     )}
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default Registration;
