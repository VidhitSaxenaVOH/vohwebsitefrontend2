import React, { useState } from 'react';
import Image from 'next/image';
// import CustomEditor from '@/components/events/CkEditor_5';
import Overview1 from './Overview1';
import { IoIosCloseCircle } from 'react-icons/io';

const Overview = ({ overViewData, colors, fontFamily }) => {
    const [showModal, setShowModal] = useState(false);
    const handleScroll = (sectionId, offset) => {
        const section = document.getElementById(sectionId);
        const scrollPosition = section.offsetTop - offset; // Adjust the offset value

        window.scrollTo({
            top: scrollPosition,
            behavior: 'smooth',
        });
    };

    const registerHandleScroll = () => handleScroll('registration', 70);
    // const overviewHandleScroll = () => handleScroll('overview', 50);

    const toggleModal = () => {
        setShowModal(!showModal);
    };
    return (
        <>
            <section
                id="overview"
                className=" flex flex-row items-center justify-center  box-border max-w-full text-17xl font-noto-sans  lg:box-border "
            >
                <div
                    className="w-[100%] flex flex-col items-center justify-center gap-[44px] max-w-full"
                    onClick={() => showModal && toggleModal()}
                >
                    <div className="self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full">
                        <div className="w-[100%] lg:flex md:flex justify-center items-center lg:h-[500px]  overflow-hidden">
                            <div className="lg:w-[50%] md:w-[50%]  sm:w-[100%]">
                                <Image
                                    width={1000}
                                    height={1000}
                                    className="w-[100%] h-[500px]"
                                    loading="lazy"
                                    alt=""
                                    src={overViewData.data[0]?.image}
                                />
                            </div>
                            <div
                                className="lg:w-[50%] md:w-[50%]  sm:w-[100%] lg:h-[500px] md:h-[500px]"
                                style={{
                                    // color: `${colors.primaryColor}`,
                                    background: `${colors.tertiaryColor}`,
                                }}
                            >
                                <div className="p-8">
                                    <div className="px-2">
                                        <div className="w-auto max-w-[700px] py-6 text-left h-[100px]">
                                            <h3
                                                className="self-stretch relative m-auto w-auto"
                                                dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
                                            />
                                        </div>
                                        <div className="min-h-[250px] overflow-hidden">
                                            {/* <CustomEditor bgColor={colors.tertiaryColor} value={overViewData?.subHeading} /> */}
                                            <p dangerouslySetInnerHTML={{ __html: overViewData.subHeading }} />

                                            {/* </p> */}
                                        </div>
                                    </div>

                                    <div className="bottom-8 flex lg:gap-20 md:gap-10 gap-8 items-center justify-center mt-6">
                                        <button
                                            onClick={toggleModal}
                                            className={`ml-4 text-lg font-normal py-2 px-4 hover:shadow-md rounded-3xl  text-white transition duration-300 border-2 border-solid border-white`}
                                            style={{
                                                background: `linear-gradient(${colors.tertiaryColor},${colors.primaryColor})`,
                                                width: 'fit-content',
                                                height: 'fit-content',
                                                fontFamily: `${fontFamily.font}`,
                                            }}
                                            onMouseEnter={(e) =>
                                                (e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`)
                                            }
                                            onMouseLeave={(e) =>
                                                (e.target.style.background = `linear-gradient(${colors.tertiaryColor},${colors.primaryColor})`)
                                            }
                                        >
                                            View Details
                                        </button>
                                        <button
                                            onClick={registerHandleScroll}
                                            className={` lg:text-lg md:text-md sm:text-sm font-normal py-2 px-4 hover:shadow-md rounded-3xl  text-white transition duration-300  border-2 border-solid border-white`}
                                            style={{
                                                background: `linear-gradient(180deg,${colors.secondaryColor}, black)`,
                                                width: 'fit-content',
                                                height: 'fit-content',
                                                fontFamily: `${fontFamily.font}`,
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.background = `linear-gradient(${colors.primaryColor}, ${colors.tertiaryColor})`;
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`;
                                            }}
                                            dangerouslySetInnerHTML={{ __html: overViewData.overviewBtn }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {showModal && (
                <div
                    className=" overflow-auto bg-white fixed inset-0 z-50 flex items-center justify-center mx-auto my-auto h-[80vh] w-[90vw] top-24 border-black  border-[1px] border-solid rounded-md hover:shadow-[0px_0px_20px_#222e4c] transition duration-700"
                    style={{ borderColor: `${colors.primaryColor}` }}
                >
                    <div className="rounded-lg max-w-6xl mx-auto h-full w-full px-10">
                        <button
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                            onClick={toggleModal}
                        >
                            <IoIosCloseCircle size={24} />
                        </button>
                        <Overview1 overViewData={overViewData} colors={colors} />
                    </div>
                </div>
            )}
        </>
    );
};
export default Overview;


// import React, { useState } from 'react';
// import Image from 'next/image';
// // import CustomEditor from '@/components/events/CkEditor_5';
// import Overview1 from './Overview1';
// import { IoIosCloseCircle } from 'react-icons/io';

// const Overview = ({ overViewData, colors, fontFamily }) => {
//     const [showModal, setShowModal] = useState(false);
//     const handleScroll = (sectionId, offset) => {
//         const section = document.getElementById(sectionId);
//         const scrollPosition = section.offsetTop - offset; // Adjust the offset value

//         window.scrollTo({
//             top: scrollPosition,
//             behavior: 'smooth',
//         });
//     };

//     const registerHandleScroll = () => handleScroll('registration', 70);
//     // const overviewHandleScroll = () => handleScroll('overview', 50);

//     const toggleModal = () => {
//         setShowModal(!showModal);
//     };
//     return (
//         <>
//             <section
//                 id="overview"
//                 className="relative overflow-hidden flex flex-row items-center justify-center box-border max-w-full text-17xl font-noto-sans lg:box-border pt-10"
//                 style={{ backgroundColor: `${colors.tertiaryColor}` }}
//                 onClick={() => showModal && toggleModal()}
//             >
//                 {/* Background overlay image - responsive positioning */}
//                 <div className="absolute inset-0 z-0 pointer-events-none">
//                     {/* Mobile/Tablet: Smaller, centered background */}
//                     <div className="lg:hidden absolute top-0 right-0 w-full h-full flex justify-center items-start pt-8">
//                         {overViewData.data[0]?.backgroundImage && (
//                             <Image
//                                 src={overViewData.data[0]?.backgroundImage}
//                                 alt="Background overlay"
//                                 width={400}
//                                 height={400}
//                                 className="opacity-30 object-contain"
//                             />
//                         )}
//                     </div>
                    
//                     {/* Desktop/Laptop: Original positioning */}
//                     <div className="hidden lg:block">
//                         {overViewData.data[0]?.backgroundImage && (
//                             <Image
//                                 src={overViewData.data[0]?.backgroundImage}
//                                 alt="Background overlay"
//                                 width={900}
//                                 height={900}
//                                 className="absolute top-[-240px] right-6 object-fill"
//                             />
//                         )}
//                     </div>
//                 </div>

//                 <div className="w-[100%] flex flex-col items-center justify-center gap-[44px] max-w-full">
//                     <div className="self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full">
                        
//                         {/* Header Section - Responsive */}
//                         <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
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
//                                     dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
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

//                         {/* Content Container - Responsive Layout */}
//                         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            
//                             {/* Mobile Layout - Stacked */}
//                             <div className="sm:hidden flex flex-col items-center gap-6 py-6">
//                                 <div className="w-full flex justify-center">
//                                     <Image
//                                         width={300}
//                                         height={300}
//                                         className="w-[70%] max-w-[300px]"
//                                         loading="lazy"
//                                         alt=""
//                                         src={overViewData.data[0]?.image}
//                                     />
//                                 </div>
                                
//                                 <div className="w-full">
//                                     <div 
//                                         className="leading-relaxed text-base text-justify px-2"
//                                         style={{ color: `${colors.secondaryColor || '#666'}` }}
//                                         dangerouslySetInnerHTML={{ __html: overViewData.subHeading }}
//                                     />
//                                 </div>

//                                 {/* <div className="flex lg:gap-20 md:gap-10 gap-4 items-center justify-center mt-6 flex-wrap">
//                                     <button
//                                         onClick={toggleModal}
//                                         className={`text-sm font-normal py-2 px-4 hover:shadow-md rounded-xl text-white transition duration-300 border-2 border-solid border-white`}
//                                         style={{
//                                             background: `linear-gradient(${colors.tertiaryColor},${colors.primaryColor})`,
//                                             width: 'fit-content',
//                                             height: 'fit-content',
//                                             fontFamily: `${fontFamily.font}`,
//                                         }}
//                                         onMouseEnter={(e) =>
//                                             (e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`)
//                                         }
//                                         onMouseLeave={(e) =>
//                                             (e.target.style.background = `linear-gradient(${colors.tertiaryColor},${colors.primaryColor})`)
//                                         }
//                                     >
//                                         View Details
//                                     </button>
//                                     <button
//                                         onClick={registerHandleScroll}
//                                         className={`text-sm font-normal py-2 px-4 hover:shadow-md rounded-xl text-white transition duration-300 border-2 border-solid border-white`}
//                                         style={{
//                                             background: `linear-gradient(180deg,${colors.secondaryColor}, black)`,
//                                             width: 'fit-content',
//                                             height: 'fit-content',
//                                             fontFamily: `${fontFamily.font}`,
//                                         }}
//                                         onMouseEnter={(e) => {
//                                             e.target.style.background = `linear-gradient(${colors.primaryColor}, ${colors.tertiaryColor})`;
//                                         }}
//                                         onMouseLeave={(e) => {
//                                             e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`;
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: overViewData.overviewBtn }}
//                                     />
//                                 </div> */}
//                             </div>

//                             {/* Tablet Layout - Stacked with more space */}
//                             <div className="hidden sm:flex lg:hidden flex-col items-center gap-8 py-8">
//                                 <div className="w-full flex justify-center">
//                                     <Image
//                                         width={320}
//                                         height={320}
//                                         className="w-[50%] max-w-[320px]"
//                                         loading="lazy"
//                                         alt=""
//                                         src={overViewData.data[0]?.image}
//                                     />
//                                 </div>
                                
//                                 <div className="w-full max-w-4xl">
//                                     <div 
//                                         className="leading-relaxed text-lg text-justify px-4"
//                                         style={{ color: `#000000` }}
//                                         dangerouslySetInnerHTML={{ __html: overViewData.subHeading }}
//                                     />
//                                 </div>

//                                 {/* <div className="flex lg:gap-20 md:gap-10 gap-6 items-center justify-center mt-6">
//                                     <button
//                                         onClick={toggleModal}
//                                         className={`text-base font-normal py-2 px-4 hover:shadow-md rounded-xl text-white transition duration-300 border-2 border-solid border-white`}
//                                         style={{
//                                             background: `linear-gradient(${colors.tertiaryColor},${colors.primaryColor})`,
//                                             width: 'fit-content',
//                                             height: 'fit-content',
//                                             fontFamily: `${fontFamily.font}`,
//                                         }}
//                                         onMouseEnter={(e) =>
//                                             (e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`)
//                                         }
//                                         onMouseLeave={(e) =>
//                                             (e.target.style.background = `linear-gradient(${colors.tertiaryColor},${colors.primaryColor})`)
//                                         }
//                                     >
//                                         View Details
//                                     </button>
//                                     <button
//                                         onClick={registerHandleScroll}
//                                         className={`text-base font-normal py-2 px-4 hover:shadow-md rounded-xl text-white transition duration-300 border-2 border-solid border-white`}
//                                         style={{
//                                             background: `linear-gradient(180deg,${colors.secondaryColor}, black)`,
//                                             width: 'fit-content',
//                                             height: 'fit-content',
//                                             fontFamily: `${fontFamily.font}`,
//                                         }}
//                                         onMouseEnter={(e) => {
//                                             e.target.style.background = `linear-gradient(${colors.primaryColor}, ${colors.tertiaryColor})`;
//                                         }}
//                                         onMouseLeave={(e) => {
//                                             e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`;
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: overViewData.overviewBtn }}
//                                     />
//                                 </div> */}
//                             </div>

//                             {/* Desktop/Laptop Layout - Original Design Preserved */}
//                             <div className="hidden lg:flex flex-col lg:flex-row items-center gap-2 mt-0">
//                                 {/* Left image - Original sizing and positioning */}
//                                 <div className="flex-shrink-0 w-full lg:w-2/5 flex justify-center">
//                                     <Image
//                                         width={350}
//                                         height={350}
//                                         className="w-[60%] max-w-lg"
//                                         loading="lazy"
//                                         alt=""
//                                         src={overViewData.data[0]?.image}
//                                     />
//                                 </div>
                                
//                                 {/* Right text and buttons - Original layout preserved */}
//                                 <div className="w-full lg:w-3/5 text-center lg:text-justify">
//                                     <div 
//                                         className="leading-tight text-lg mr-20 mb-6"
//                                         style={{ color: `grey-800` }}
//                                         dangerouslySetInnerHTML={{ __html: overViewData.subHeading }}
//                                     />

//                                     {/* <div className="flex lg:gap-8 md:gap-10 gap-8 items-center justify-center lg:justify-start mr-24">
//                                         <button
//                                             onClick={toggleModal}
//                                             className={`text-base font-normal py-2 px-4 hover:shadow-md rounded-xl text-white transition duration-300 border-2 border-solid border-white`}
//                                             style={{
//                                                 background: `linear-gradient(${colors.tertiaryColor},${colors.primaryColor})`,
//                                                 width: 'fit-content',
//                                                 height: 'fit-content',
//                                                 fontFamily: `${fontFamily.font}`,
//                                             }}
//                                             onMouseEnter={(e) =>
//                                                 (e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`)
//                                             }
//                                             onMouseLeave={(e) =>
//                                                 (e.target.style.background = `linear-gradient(${colors.tertiaryColor},${colors.primaryColor})`)
//                                             }
//                                         >
//                                             View Details
//                                         </button>
//                                         <button
//                                             onClick={registerHandleScroll}
//                                             className={`lg:text-base md:text-md sm:text-sm font-normal py-2 px-4 hover:shadow-md rounded-xl text-white transition duration-300 border-2 border-solid border-white`}
//                                             style={{
//                                                 background: `linear-gradient(180deg,${colors.secondaryColor}, black)`,
//                                                 width: 'fit-content',
//                                                 height: 'fit-content',
//                                                 fontFamily: `${fontFamily.font}`,
//                                             }}
//                                             onMouseEnter={(e) => {
//                                                 e.target.style.background = `linear-gradient(${colors.primaryColor}, ${colors.tertiaryColor})`;
//                                             }}
//                                             onMouseLeave={(e) => {
//                                                 e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`;
//                                             }}
//                                             dangerouslySetInnerHTML={{ __html: overViewData.overviewBtn }}
//                                         />
//                                     </div> */}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>
//             {showModal && (
//                 <div
//                     className="overflow-auto bg-white fixed inset-0 z-50 flex items-center justify-center mx-auto my-auto h-[80vh] w-[90vw] top-24 border-black border-[1px] border-solid rounded-md hover:shadow-[0px_0px_20px_#222e4c] transition duration-700"
//                     style={{ borderColor: `${colors.primaryColor}` }}
//                 >
//                     <div className="rounded-lg max-w-6xl mx-auto h-full w-full px-10">
//                         <button
//                             className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
//                             onClick={toggleModal}
//                         >
//                             <IoIosCloseCircle size={24} />
//                         </button>
//                         <Overview1 overViewData={overViewData} colors={colors} />
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// };
// export default Overview;





// import React, { useState } from 'react';
// import Image from 'next/image';
// import Overview1 from './Overview1';
// import { IoIosCloseCircle } from 'react-icons/io';

// const Overview = ({ overViewData, colors, fontFamily }) => {
//     const [showModal, setShowModal] = useState(false);
    
//     const handleScroll = (sectionId, offset) => {
//         const section = document.getElementById(sectionId);
//         const scrollPosition = section.offsetTop - offset;
        
//         window.scrollTo({
//             top: scrollPosition,
//             behavior: 'smooth',
//         });
//     };

//     const registerHandleScroll = () => handleScroll('registration', 70);

//     const toggleModal = () => {
//         setShowModal(!showModal);
//     };

//     return (
//         <>
//             <section id="overview" className="relative min-h-screen">
//                 {/* Background with subtle pattern */}
//                 <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white">
//                     <div className="absolute inset-0 opacity-5">
//                         <div className="absolute top-20 left-10 w-48 h-48 rounded-full bg-blue-300 blur-3xl animate-pulse"></div>
//                         <div className="absolute bottom-32 right-16 w-32 h-32 rounded-full bg-purple-300 blur-2xl animate-pulse delay-1000"></div>
//                     </div>
//                 </div>

//                 <div className="relative z-10 max-w-7xl mx-auto" onClick={() => showModal && toggleModal()}>
//                     {/* Main Content Container */}
//                     <div className="bg-white rounded-xl shadow-xl overflow-hidden">
//                         <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
//                             {/* Image Section */}
//                             <div className="relative overflow-hidden group">
//                                 <Image
//                                     width={1000}
//                                     height={1000}
//                                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//                                     loading="lazy"
//                                     alt="Event Overview"
//                                     src={overViewData.data[0]?.image}
//                                 />
//                                 {/* Gradient overlay */}
//                                 <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                             </div>

//                             {/* Content Section */}
//                             <div 
//                                 className="relative flex flex-col justify-center text-white overflow-hidden"
//                                 style={{ background: `linear-gradient(150deg, ${colors.tertiaryColor}, ${colors.primaryColor}90)` }}
//                             >
//                                 {/* Decorative elements */}
//                                 <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 transform translate-x-16 -translate-y-16 bg-white"></div>
//                                 <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full opacity-10 transform -translate-x-12 translate-y-12 bg-white"></div>
                                
//                                 <div className="relative z-10 p-8 lg:p-12">
//                                     {/* Header */}
//                                     <div className="mb-8">
//                                         <h3
//                                             className="text-3xl lg:text-5xl font-bold text-black mb-4 leading-tight"
//                                             dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
//                                         />
//                                         {/* <div className="w-16 h-1 bg-black rounded-full"></div> */}
//                                     </div>

//                                     {/* Description */}
//                                     <div className="mb-8 flex-1">
//                                         <div 
//                                             className="text-black/90 leading-tight text-base max-h-64 overflow-hidden"
//                                             dangerouslySetInnerHTML={{ __html: overViewData.subHeading }}
//                                         />
//                                     </div>

//                                     {/* Action Buttons */}
//                                     <div className="flex flex-col sm:flex-row gap-4">
//                                         <button
//                                             onClick={toggleModal}
//                                             className="group relative bg-white/20 backdrop-blur-sm border-2 border-white/30 px-6 py-3 rounded-2xl font-semibold text-white transition-all duration-300 hover:bg-white hover:text-gray-800 hover:scale-105 overflow-hidden"
//                                             style={{ fontFamily: fontFamily.font }}
//                                         >
//                                             {/* Button shine effect */}
//                                             <div className="absolute inset-0 -top-2 -left-2 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 group-hover:animate-shine"></div>
//                                             <span className="relative z-10">View Details</span>
//                                         </button>

//                                         <button
//                                             onClick={registerHandleScroll}
//                                             className="group relative bg-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl overflow-hidden"
//                                             style={{ 
//                                                 color: colors.primaryColor,
//                                                 fontFamily: fontFamily.font 
//                                             }}
//                                             onMouseEnter={(e) => {
//                                                 e.target.style.background = `linear-gradient(135deg, ${colors.primaryColor}, ${colors.tertiaryColor})`;
//                                                 e.target.style.color = 'white';
//                                             }}
//                                             onMouseLeave={(e) => {
//                                                 e.target.style.background = 'white';
//                                                 e.target.style.color = colors.primaryColor;
//                                             }}
//                                         >
//                                             {/* Button shine effect */}
//                                             <div className="absolute inset-0 -top-2 -left-2 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 group-hover:animate-shine"></div>
//                                             <span 
//                                                 className="relative z-10"
//                                                 dangerouslySetInnerHTML={{ __html: overViewData.overviewBtn }}
//                                             />
//                                         </button>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* Enhanced Modal */}
//             {showModal && (
//                 <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
//                     <div 
//                         className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden border-2"
//                         style={{ borderColor: colors.primaryColor }}
//                     >
//                         <div className="relative h-full">
//                             {/* Close Button */}
//                             <button
//                                 className="absolute top-4 right-4 z-10 w-10 h-10 bg-red-500/90 hover:bg-red-500 text-white rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-lg"
//                                 onClick={toggleModal}
//                             >
//                                 <IoIosCloseCircle className="w-6 h-6" />
//                             </button>

//                             {/* Modal Content */}
//                             <div className="h-full overflow-auto p-8">
//                                 <Overview1 overViewData={overViewData} colors={colors} />
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             )}

//
//         </>
//     );
// };

// export default Overview;