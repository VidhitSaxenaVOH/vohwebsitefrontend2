// import React from 'react';

// const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
//     const items = keyTracksData.data;
//     return (
//         <>
//             <section
//                 className="self-stretch  overflow-hidden flex flex-col items-center justify-start pt-[38px] px-5 pb-[50px] box-border gap-[51px] max-w-full text-left text-17xl text-white font-poppins w-full"
//                 style={{
//                     background: `linear-gradient(90deg, ${colors.primaryColor},  ${colors.secondaryColor})`,
//                 }}
//             >
//                 {/* ******************* */}
//                 <div className="w-auto max-w-[700px] ">
//                     <h3
//                         className="self-stretch relative m-auto text-center w-auto"
//                         // style={{ color: `${colors.primaryColor}` }}
//                         dangerouslySetInnerHTML={{ __html: `${keyTracksData.groupHeading}` }}
//                     />
//                 </div>
//                 {/* ******************* */}

//                 {keyTracksData.description && ( // Check if description data is not null
//                     <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
//                         <p
//                             dangerouslySetInnerHTML={{
//                                 __html: `${keyTracksData.description}`,
//                             }}
//                         />
//                     </div>
//                 )}
//                 {/* <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 place-items-center gap-[60px] max-w-full text-5xl font-noto-sans p-8 mr-4"> */}
//                 <div className="flex flex-wrap justify-center gap-6 w-[80%] mx-auto">
//                     {items &&
//                         items.map((item, index) => (
//                             <div key={index} className="flex flex-col items-center justify-center w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] transition-transform duration-300 ease-in-out hover:-translate-y-2">
//                                 <div className="w-full shadow-lg flex flex-wrap justify-center h-[40vh]" style={{
//                                     background: index % 2 !== 0 ? `linear-gradient(90deg, ${colors.sixthColor}, ${colors.fourthColor})` : `linear-gradient(180deg, ${colors.sixthColor}, ${colors.fourthColor})`,
//                                 }}>
//                                     <div className="p-6">
//                                         {/* <div className="text-white text-5xl font-bold mt-4">{(index + 1).toString().padStart(2, '0')}</div> */}
//                                         <div
//                                             className="text-white text-5xl mt-4" style={{ fontFamily: `${fontFamily.font}` }}
//                                             dangerouslySetInnerHTML={{ __html: item.number }}
//                                         />
//                                         <div className="text-2xl mt-10" dangerouslySetInnerHTML={{ __html: item.notes }} />
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                 </div>
//             </section>
//         </>
//     );
// };

// export default KeyTracks;




// import React from 'react';

// const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
//     const items = keyTracksData.data;
//     return (
//         <>
//             <section
//                 className="self-stretch  overflow-hidden flex flex-col items-center justify-start pt-[0px] px-5 pb-[50px] box-border gap-[51px] max-w-full text-left text-17xl text-white font-poppins w-full"
//                 style={{
//                     background: `linear-gradient(90deg, ${colors.primaryColor},  ${colors.secondaryColor})`,
//                 }}
//             >
//                 {/* ******************* */}
//                 <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-0 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-[64px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-white"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
//                             />

//                             {/* Center bold blue title */}
//                             <div className="flex items-center z-10 px-4">

//                                 <h2
//                                     className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold text-center whitespace-nowrap"
//                                     style={{ fontFamily: "Playfair Display", color: `${colors.tertiaryColor}` }}
//                                     dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
//                                 />


//                             </div>
//                         </div>
//                 {/* ******************* */}

//                 {keyTracksData.description && ( // Check if description data is not null
//                     <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
//                         <p
//                             dangerouslySetInnerHTML={{
//                                 __html: `${keyTracksData.description}`,
//                             }}
//                         />
//                     </div>
//                 )}
//                 {/* <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 place-items-center gap-[60px] max-w-full text-5xl font-noto-sans p-8 mr-4"> */}
//                 <div className="flex flex-wrap justify-center gap-6 w-[80%] mx-auto">
//                     {items &&
//                         items.map((item, index) => (
//                             <div key={index} className="flex flex-col items-center justify-center w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] transition-transform duration-300 ease-in-out hover:-translate-y-2">
//                                 <div className="w-full shadow-lg flex flex-wrap justify-center h-[40vh]" style={{
//                                     background: index % 2 !== 0 ? `linear-gradient(90deg, ${colors.sixthColor}, ${colors.fourthColor})` : `linear-gradient(180deg, ${colors.sixthColor}, ${colors.fourthColor})`,
//                                 }}>
//                                     <div className="p-6">
//                                         {/* <div className="text-white text-5xl font-bold mt-4">{(index + 1).toString().padStart(2, '0')}</div> */}
//                                         <div
//                                             className="text-white text-5xl mt-4" style={{ fontFamily: `${fontFamily.font}` }}
//                                             dangerouslySetInnerHTML={{ __html: item.number }}
//                                         />
//                                         <div className="text-2xl mt-10" dangerouslySetInnerHTML={{ __html: item.notes }} />
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                 </div>
//             </section>
//         </>
//     );
// };

// export default KeyTracks;


// import React from 'react';

// const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
//     const items = keyTracksData.data;
    
//     return (
//         <>
//             <section
//                 className="self-stretch overflow-hidden flex flex-col items-center justify-start pt-[0px] px-5 pb-[50px] box-border gap-[51px] max-w-full text-left text-17xl text-white font-poppins w-full relative"
//                 style={{
//                     backgroundColor: `${colors.sixthColor}`
//                 }}
//             >
               

//                 {/* Header Section */}
//                 <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-8 bg-transparent overflow-hidden z-10">
//                     {/* Background oversized text */}
//                     <h1
//                         className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-[64px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-white"
//                         style={{
//                             fontFamily: "Playfair Display",
//                             WebkitTextStroke: "2px #ffffff",
//                             color: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
//                     />

//                     {/* Center bold title */}
//                     <h2
//                                 className="text-xl sm:text-2xl md:text-3xl lg:text-[42px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-2"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                                     WebkitBackgroundClip: "text",
//                                     WebkitTextFillColor: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
//                             />
//                 </div>

//                 {/* Description */}
//                 {keyTracksData.description && (
//                     <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2 z-10">
//                         <p
//                             className="text-center text-white"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${keyTracksData.description}`,
//                             }}
//                         />
//                     </div>
//                 )}

//                 {/* Pyramid Layout Cards */}
//                 <div className="flex flex-col items-center gap-8 w-full max-w-5xl mx-auto z-10 px-4">
//                     {/* Row 1 - Single card at top */}
//                     {items && items[0] && (
//                         <div className="flex justify-center">
//                             <div className="w-full max-w-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
//                                 <div 
//                                     className="rounded-2xl px-6 py-4 text-center shadow-2xl border border-yellow-600/30"
//                                     style={{
//                                         background: `linear-gradient(135deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
//                                         boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
//                                     }}
//                                 >
//                                     {items[0].number && (
//                                         <div
//                                             className="text-black text-3xl font-bold mb-2"
//                                             style={{ fontFamily: `${fontFamily.font}` }}
//                                             dangerouslySetInnerHTML={{ __html: items[0].number }}
//                                         />
//                                     )}
//                                     <div 
//                                         className="text-black text-lg font-semibold leading-tight"
//                                         style={{ fontFamily: `${fontFamily.font}` }}
//                                         dangerouslySetInnerHTML={{ __html: items[0].notes || items[0].title || items[0].name || items[0].text }}
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     )}

//                     {/* Row 2 - Two cards */}
//                     {items && items.length > 1 && (
//                         <div className="flex justify-center gap-4 flex-wrap sm:flex-nowrap">
//                             {items.slice(1, 3).map((item, index) => (
//                                 <div key={index + 1} className="w-full max-w-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
//                                     <div 
//                                         className="rounded-2xl px-6 py-4 text-center shadow-2xl border border-yellow-600/30"
//                                         style={{
//                                             background: `linear-gradient(135deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
//                                             boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
//                                         }}
//                                     >
//                                         {item.number && (
//                                             <div
//                                                 className="text-black text-3xl font-bold mb-2"
//                                                 style={{ fontFamily: `${fontFamily.font}` }}
//                                                 dangerouslySetInnerHTML={{ __html: item.number }}
//                                             />
//                                         )}
//                                         <div 
//                                             className="text-black text-lg font-semibold leading-tight"
//                                             style={{ fontFamily: `${fontFamily.font}` }}
//                                             dangerouslySetInnerHTML={{ __html: item.notes || item.title || item.name || item.text }}
//                                         />
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     )}

//                     {/* Row 3 - Three cards */}
//                     {items && items.length > 3 && (
//                         <div className="flex justify-center gap-4 flex-wrap lg:flex-nowrap">
//                             {items.slice(3, 6).map((item, index) => (
//                                 <div key={index + 3} className="w-full max-w-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
//                                     <div 
//                                         className="rounded-2xl px-6 py-4 text-center shadow-2xl border border-yellow-600/30"
//                                         style={{
//                                             background: `linear-gradient(135deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
//                                             boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
//                                         }}
//                                     >
//                                         {item.number && (
//                                             <div
//                                                 className="text-black text-3xl font-bold mb-2"
//                                                 style={{ fontFamily: `${fontFamily.font}` }}
//                                                 dangerouslySetInnerHTML={{ __html: item.number }}
//                                             />
//                                         )}
//                                         <div 
//                                             className="text-black text-lg font-semibold leading-tight"
//                                             style={{ fontFamily: `${fontFamily.font}` }}
//                                             dangerouslySetInnerHTML={{ __html: item.notes || item.title || item.name || item.text }}
//                                         />
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     )}

//                     {/* Row 4 - Two cards */}
//                     {items && items.length > 6 && (
//                         <div className="flex justify-center gap-4 flex-wrap sm:flex-nowrap">
//                             {items.slice(6, 8).map((item, index) => (
//                                 <div key={index + 6} className="w-full max-w-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
//                                     <div 
//                                         className="rounded-2xl px-6 py-4 text-center shadow-2xl border border-yellow-600/30"
//                                         style={{
//                                             background: `linear-gradient(135deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
//                                             boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
//                                         }}
//                                     >
//                                         {item.number && (
//                                             <div
//                                                 className="text-black text-3xl font-bold mb-2"
//                                                 style={{ fontFamily: `${fontFamily.font}` }}
//                                                 dangerouslySetInnerHTML={{ __html: item.number }}
//                                             />
//                                         )}
//                                         <div 
//                                             className="text-black text-lg font-semibold leading-tight"
//                                             style={{ fontFamily: `${fontFamily.font}` }}
//                                             dangerouslySetInnerHTML={{ __html: item.notes || item.title || item.name || item.text }}
//                                         />
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     )}

//                     {/* Row 5 - Single card at bottom */}
//                     {items && items.length > 8 && items[8] && (
//                         <div className="flex justify-center">
//                             <div className="w-full max-w-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
//                                 <div 
//                                     className="rounded-2xl px-6 py-4 text-center shadow-2xl border border-yellow-600/30"
//                                     style={{
//                                         background: `linear-gradient(135deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
//                                         boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
//                                     }}
//                                 >
//                                     {items[8].number && (
//                                         <div
//                                             className="text-black text-3xl font-bold mb-2"
//                                             style={{ fontFamily: `${fontFamily.font}` }}
//                                             dangerouslySetInnerHTML={{ __html: items[8].number }}
//                                         />
//                                     )}
//                                     <div 
//                                         className="text-black text-lg font-semibold leading-tight"
//                                         style={{ fontFamily: `${fontFamily.font}` }}
//                                         dangerouslySetInnerHTML={{ __html: items[8].notes || items[8].title || items[8].name || items[8].text }}
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     )}
                    
//                 </div>

//                  <div className="text-center mb-4">
//                     <button 
//                         className="bg-white px-8 py-2 rounded-full font-semibold text-base hover:bg-gray-100 transition-all duration-300 hover:scale-105"
//                         style={{
//                             boxShadow: '0 15px 35px rgba(255, 255, 255, 0.3)',
//                             color: colors.tertiaryColor
//                         }}
//                     >
//                         NOMINATE NOW
//                     </button>
//                 </div>

//                 {/* Golden Section Divider - Now inside the section */}
//                 <div className="flex justify-center w-full">
//                     <div className="w-full max-w-lg">
//                         {/* Single tapered line */}
//                         <div className="relative flex items-center">
//                             <div className="w-full relative">
//                                 {/* SVG for smooth tapered line */}
//                                 <svg
//                                     width="100%"
//                                     height="3"
//                                     viewBox="0 0 400 8"
//                                     className="w-full"
//                                     preserveAspectRatio="none"
//                                 >
//                                     <defs>
//                                         <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
//                                             <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.1" />
//                                             <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.6" />
//                                             <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
//                                             <stop offset="80%" stopColor="#f59e0b" stopOpacity="0.6" />
//                                             <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
//                                         </linearGradient>
//                                     </defs>
//                                     <ellipse
//                                         cx="200"
//                                         cy="4"
//                                         rx="200"
//                                         ry="4"
//                                         fill="url(#goldGradient)"
//                                     />
//                                 </svg>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
                
//             </section>
//         </>
//     );
// };

// export default KeyTracks;

// import React from 'react';

// const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
//     const items = keyTracksData.data;
//     const handleScroll = (sectionId, offset) => {
//         const section = document.getElementById(sectionId);
//         const scrollPosition = section.offsetTop - offset;

//         window.scrollTo({
//             top: scrollPosition,
//             behavior: 'smooth',
//         });
//     };

//     const registerHandleScroll = () => handleScroll('registration', 70);

//     return (
//         <>
//             <section
//                 className="self-stretch overflow-hidden flex flex-col items-center justify-start pt-[0px] px-5 pb-[50px] box-border gap-[51px] max-w-full text-left text-17xl text-white font-poppins w-full relative"
//                 style={{
//                     backgroundColor: `${colors.sixthColor}`
//                 }}
//             >
               

//                 {/* Header Section */}
//                 <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-8 bg-transparent overflow-hidden z-10">
//                     {/* Background oversized text */}
//                     <h1
//                         className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-[64px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-white"
//                         style={{
//                             fontFamily: "Playfair Display",
//                             WebkitTextStroke: "2px #ffffff",
//                             color: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
//                     />

//                     {/* Center bold title */}
//                     <h2
//                                 className="text-xl sm:text-2xl md:text-3xl lg:text-[42px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-2"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                                     WebkitBackgroundClip: "text",
//                                     WebkitTextFillColor: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
//                             />
//                 </div>

//                 {/* Description */}
//                 {keyTracksData.description && (
//                     <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2 z-10">
//                         <p
//                             className="text-center text-white"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${keyTracksData.description}`,
//                             }}
//                         />
//                     </div>
//                 )}

//                 {/* Pyramid Layout Cards */}
//                 <div className="flex flex-col items-center gap-8 w-full max-w-5xl mx-auto z-10 px-4">
//                     {/* Row 1 - Single card at top */}
//                     {items && items[0] && (
//                         <div className="flex justify-center">
//                             <div className="w-80 h-24 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
//                                 <div 
//                                     className="rounded-2xl px-6 py-4 text-center shadow-2xl border border-yellow-600/30 w-full h-full flex flex-col justify-center items-center"
//                                     style={{
//                                         background: `linear-gradient(135deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
//                                         boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
//                                     }}
//                                 >
//                                     {items[0].number && (
//                                         <div
//                                             className="text-black text-3xl font-bold mb-2"
//                                             style={{ fontFamily: `${fontFamily.font}` }}
//                                             dangerouslySetInnerHTML={{ __html: items[0].number }}
//                                         />
//                                     )}
//                                     <div 
//                                         className="text-black text-lg font-semibold leading-tight text-center overflow-hidden"
//                                         style={{ fontFamily: `${fontFamily.font}` }}
//                                         dangerouslySetInnerHTML={{ __html: items[0].notes || items[0].title || items[0].name || items[0].text }}
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     )}

//                     {/* Row 2 - Two cards */}
//                     {items && items.length > 1 && (
//                         <div className="flex justify-center gap-4 flex-wrap sm:flex-nowrap">
//                             {items.slice(1, 3).map((item, index) => (
//                                 <div key={index + 1} className="w-80 h-24 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
//                                     <div 
//                                         className="rounded-2xl px-6 py-4 text-center shadow-2xl border border-yellow-600/30 w-full h-full flex flex-col justify-center items-center"
//                                         style={{
//                                             background: `linear-gradient(135deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
//                                             boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
//                                         }}
//                                     >
//                                         {item.number && (
//                                             <div
//                                                 className="text-black text-3xl font-bold mb-2"
//                                                 style={{ fontFamily: `${fontFamily.font}` }}
//                                                 dangerouslySetInnerHTML={{ __html: item.number }}
//                                             />
//                                         )}
//                                         <div 
//                                             className="text-black text-lg font-semibold leading-tight text-center overflow-hidden"
//                                             style={{ fontFamily: `${fontFamily.font}` }}
//                                             dangerouslySetInnerHTML={{ __html: item.notes || item.title || item.name || item.text }}
//                                         />
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     )}

//                     {/* Row 3 - Three cards */}
//                     {items && items.length > 3 && (
//                         <div className="flex justify-center gap-4 flex-wrap lg:flex-nowrap">
//                             {items.slice(3, 6).map((item, index) => (
//                                 <div key={index + 3} className="w-80 h-24 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
//                                     <div 
//                                         className="rounded-2xl px-6 py-4 text-center shadow-2xl border border-yellow-600/30 w-full h-full flex flex-col justify-center items-center"
//                                         style={{
//                                             background: `linear-gradient(135deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
//                                             boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
//                                         }}
//                                     >
//                                         {item.number && (
//                                             <div
//                                                 className="text-black text-3xl font-bold mb-2"
//                                                 style={{ fontFamily: `${fontFamily.font}` }}
//                                                 dangerouslySetInnerHTML={{ __html: item.number }}
//                                             />
//                                         )}
//                                         <div 
//                                             className="text-black text-lg font-semibold leading-tight text-center overflow-hidden"
//                                             style={{ fontFamily: `${fontFamily.font}` }}
//                                             dangerouslySetInnerHTML={{ __html: item.notes || item.title || item.name || item.text }}
//                                         />
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     )}

//                     {/* Row 4 - Two cards */}
//                     {items && items.length > 6 && (
//                         <div className="flex justify-center gap-4 flex-wrap sm:flex-nowrap">
//                             {items.slice(6, 8).map((item, index) => (
//                                 <div key={index + 6} className="w-80 h-24 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
//                                     <div 
//                                         className="rounded-2xl px-6 py-4 text-center shadow-2xl border border-yellow-600/30 w-full h-full flex flex-col justify-center items-center"
//                                         style={{
//                                             background: `linear-gradient(135deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
//                                             boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
//                                         }}
//                                     >
//                                         {item.number && (
//                                             <div
//                                                 className="text-black text-3xl font-bold mb-2"
//                                                 style={{ fontFamily: `${fontFamily.font}` }}
//                                                 dangerouslySetInnerHTML={{ __html: item.number }}
//                                             />
//                                         )}
//                                         <div 
//                                             className="text-black text-lg font-semibold leading-tight text-center overflow-hidden"
//                                             style={{ fontFamily: `${fontFamily.font}` }}
//                                             dangerouslySetInnerHTML={{ __html: item.notes || item.title || item.name || item.text }}
//                                         />
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     )}

//                     {/* Row 5 - Single card at bottom */}
//                     {items && items.length > 8 && items[8] && (
//                         <div className="flex justify-center">
//                             <div className="w-80 h-24 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
//                                 <div 
//                                     className="rounded-2xl px-6 py-4 text-center shadow-2xl border border-yellow-600/30 w-full h-full flex flex-col justify-center items-center"
//                                     style={{
//                                         background: `linear-gradient(135deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
//                                         boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
//                                     }}
//                                 >
//                                     {items[8].number && (
//                                         <div
//                                             className="text-black text-3xl font-bold mb-2"
//                                             style={{ fontFamily: `${fontFamily.font}` }}
//                                             dangerouslySetInnerHTML={{ __html: items[8].number }}
//                                         />
//                                     )}
//                                     <div 
//                                         className="text-black text-lg font-semibold leading-tight text-center overflow-hidden"
//                                         style={{ fontFamily: `${fontFamily.font}` }}
//                                         dangerouslySetInnerHTML={{ __html: items[8].notes || items[8].title || items[8].name || items[8].text }}
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     )}
                    
//                 </div>

//                  <div className="text-center mb-4">
//                     <button 
//                         className="bg-white px-8 py-2 rounded-full font-semibold text-base hover:bg-gray-100 transition-all duration-300 hover:scale-105"
//                         style={{
//                             boxShadow: '0 15px 35px rgba(255, 255, 255, 0.3)',
//                             color: colors.tertiaryColor
//                         }}
//                         onClick={registerHandleScroll}
//                     >
//                         NOMINATE NOW
//                     </button>
//                 </div>

//                 {/* Golden Section Divider - Now inside the section */}
//                 <div className="flex justify-center w-full">
//                     <div className="w-full max-w-lg">
//                         {/* Single tapered line */}
//                         <div className="relative flex items-center">
//                             <div className="w-full relative">
//                                 {/* SVG for smooth tapered line */}
//                                 <svg
//                                     width="100%"
//                                     height="3"
//                                     viewBox="0 0 400 8"
//                                     className="w-full"
//                                     preserveAspectRatio="none"
//                                 >
//                                     <defs>
//                                         <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
//                                             <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.1" />
//                                             <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.6" />
//                                             <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
//                                             <stop offset="80%" stopColor="#f59e0b" stopOpacity="0.6" />
//                                             <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
//                                         </linearGradient>
//                                     </defs>
//                                     <ellipse
//                                         cx="200"
//                                         cy="4"
//                                         rx="200"
//                                         ry="4"
//                                         fill="url(#goldGradient)"
//                                     />
//                                 </svg>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
                
//             </section>
//         </>
//     );
// };

// export default KeyTracks;


import React from 'react';

const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
    const items = keyTracksData.data;
    const handleScroll = (sectionId, offset) => {
        const section = document.getElementById(sectionId);
        const scrollPosition = section.offsetTop - offset;

        window.scrollTo({
            top: scrollPosition,
            behavior: 'smooth',
        });
    };

    const registerHandleScroll = () => handleScroll('registration', 70);

    return (
        <>
            <section
                className="self-stretch overflow-hidden flex flex-col items-center justify-start pt-[0px] px-5 pb-[10px] box-border gap-[51px] max-w-full text-left text-17xl text-white font-poppins w-full relative"
                style={{
                    backgroundColor: `${colors.sixthColor}`
                }}
            >
               

                {/* Header Section */}
                <div className="relative w-full flex justify-center items-center py-2 sm:py-4 lg:py-6 bg-transparent overflow-hidden z-10">
                    {/* Background oversized text */}
                    <h1
                        className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-white hidden sm:block"
                        style={{
                            fontFamily: "Dancing Script",
                            WebkitTextStroke: "1px #ffffff",
                            color: "transparent",
                        }}
                        dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
                    />

                    {/* Center bold title */}
                    <h2
                                className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4 tracking-wider"
                                style={{
                                    fontFamily: "Dancing Script",
                                    backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                }}
                                dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
                            />
                </div>

                {/* Description */}
                {keyTracksData.description && (
                    <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2 z-10">
                        <p
                            className="text-center text-white"
                            dangerouslySetInnerHTML={{
                                __html: `${keyTracksData.description}`,
                            }}
                        />
                    </div>
                )}

                {/* Pyramid Layout Cards - 11 Cards Total (1-2-3-3-2 pattern) */}
                <div className="flex flex-col items-center gap-6 w-full max-w-6xl mx-auto z-10 px-4">
                    
                    {/* Row 1 - Single card at top */}
                    {items && items[0] && (
                        <div className="flex justify-center">
                            <div className="w-72 h-20 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
                                <div 
                                    className="rounded-2xl px-4 py-3 text-center shadow-2xl border border-yellow-600/30 w-full h-full flex flex-col justify-center items-center"
                                    style={{
                                        background: `linear-gradient(90deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
                                        boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
                                    }}
                                >
                                    {items[0].number && (
                                        <div
                                            className="text-black text-2xl font-bold mb-1"
                                            style={{ fontFamily: `${fontFamily.font}` }}
                                            dangerouslySetInnerHTML={{ __html: items[0].number }}
                                        />
                                    )}
                                    <div 
                                        className="text-black text-sm font-semibold leading-tight text-center overflow-hidden"
                                        style={{ fontFamily: `${fontFamily.font}` }}
                                        dangerouslySetInnerHTML={{ __html: items[0].notes || items[0].title || items[0].name || items[0].text }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Row 2 - Two cards */}
                    {items && items.length > 1 && (
                        <div className="flex justify-center gap-4 flex-wrap sm:flex-nowrap">
                            {items.slice(1, 3).map((item, index) => (
                                <div key={index + 1} className="w-72 h-20 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
                                    <div 
                                        className="rounded-2xl px-4 py-3 text-center shadow-2xl border border-yellow-600/30 w-full h-full flex flex-col justify-center items-center"
                                        style={{
                                            background: `linear-gradient(90deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
                                            boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
                                        }}
                                    >
                                        {item.number && (
                                            <div
                                                className="text-black text-2xl font-bold mb-1"
                                                style={{ fontFamily: `${fontFamily.font}` }}
                                                dangerouslySetInnerHTML={{ __html: item.number }}
                                            />
                                        )}
                                        <div 
                                            className="text-black text-sm font-semibold leading-tight text-center overflow-hidden"
                                            style={{ fontFamily: `${fontFamily.font}` }}
                                            dangerouslySetInnerHTML={{ __html: item.notes || item.title || item.name || item.text }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Row 3 - Three cards */}
                    {items && items.length > 3 && (
                        <div className="flex justify-center gap-4 flex-wrap lg:flex-nowrap">
                            {items.slice(3, 6).map((item, index) => (
                                <div key={index + 3} className="w-72 h-20 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
                                    <div 
                                        className="rounded-2xl px-4 py-3 text-center shadow-2xl border border-yellow-600/30 w-full h-full flex flex-col justify-center items-center"
                                        style={{
                                            background: `linear-gradient(90deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
                                            boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
                                        }}
                                    >
                                        {item.number && (
                                            <div
                                                className="text-black text-2xl font-bold mb-1"
                                                style={{ fontFamily: `${fontFamily.font}` }}
                                                dangerouslySetInnerHTML={{ __html: item.number }}
                                            />
                                        )}
                                        <div 
                                            className="text-black text-sm font-semibold leading-tight text-center overflow-hidden"
                                            style={{ fontFamily: `${fontFamily.font}` }}
                                            dangerouslySetInnerHTML={{ __html: item.notes || item.title || item.name || item.text }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Row 4 - Three cards (widest part of pyramid) */}
                    {items && items.length > 6 && (
                        <div className="flex justify-center gap-4 flex-wrap lg:flex-nowrap">
                            {items.slice(6, 9).map((item, index) => (
                                <div key={index + 6} className="w-72 h-20 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
                                    <div 
                                        className="rounded-2xl px-4 py-3 text-center shadow-2xl border border-yellow-600/30 w-full h-full flex flex-col justify-center items-center"
                                        style={{
                                            background: `linear-gradient(90deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
                                            boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
                                        }}
                                    >
                                        {item.number && (
                                            <div
                                                className="text-black text-2xl font-bold mb-1"
                                                style={{ fontFamily: `${fontFamily.font}` }}
                                                dangerouslySetInnerHTML={{ __html: item.number }}
                                            />
                                        )}
                                        <div 
                                            className="text-black text-sm font-semibold leading-tight text-center overflow-hidden"
                                            style={{ fontFamily: `${fontFamily.font}` }}
                                            dangerouslySetInnerHTML={{ __html: item.notes || item.title || item.name || item.text }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Row 5 - Two cards */}
                    {items && items.length > 9 && (
                        <div className="flex justify-center gap-4 flex-wrap sm:flex-nowrap">
                            {items.slice(9, 11).map((item, index) => (
                                <div key={index + 9} className="w-72 h-20 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
                                    <div 
                                        className="rounded-2xl px-4 py-3 text-center shadow-2xl border border-yellow-600/30 w-full h-full flex flex-col justify-center items-center"
                                        style={{
                                            background: `linear-gradient(90deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
                                            boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
                                        }}
                                    >
                                        {item.number && (
                                            <div
                                                className="text-black text-2xl font-bold mb-1"
                                                style={{ fontFamily: `${fontFamily.font}` }}
                                                dangerouslySetInnerHTML={{ __html: item.number }}
                                            />
                                        )}
                                        <div 
                                            className="text-black text-sm font-semibold leading-tight text-center overflow-hidden"
                                            style={{ fontFamily: `${fontFamily.font}` }}
                                            dangerouslySetInnerHTML={{ __html: item.notes || item.title || item.name || item.text }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {items && items[11] && (
                        <div className="flex justify-center">
                            <div className="w-72 h-20 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
                                <div 
                                    className="rounded-2xl px-4 py-3 text-center shadow-2xl border border-yellow-600/30 w-full h-full flex flex-col justify-center items-center"
                                    style={{
                                        background: `linear-gradient(90deg, #A76A21 0%, #E7C145 50%, #A76A21 100%)`,
                                        boxShadow: '0 10px 30px rgba(217, 119, 6, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.2)'
                                    }}
                                >
                                    {items[11].number && (
                                        <div
                                            className="text-black text-2xl font-bold mb-1"
                                            style={{ fontFamily: `${fontFamily.font}` }}
                                            dangerouslySetInnerHTML={{ __html: items[11].number }}
                                        />
                                    )}
                                    <div 
                                        className="text-black text-sm font-semibold leading-tight text-center overflow-hidden"
                                        style={{ fontFamily: `${fontFamily.font}` }}
                                        dangerouslySetInnerHTML={{ __html: items[11].notes || items[11].title || items[11].name || items[0].text }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                    
                </div>

                 <div className="text-center mb-4">
                    <button 
                        className="bg-white px-8 py-2 rounded-full font-semibold text-base hover:bg-gray-100 transition-all duration-300 hover:scale-105"
                        style={{
                            boxShadow: '0 15px 35px rgba(255, 255, 255, 0.3)',
                            color: colors.tertiaryColor
                        }}
                        onClick={registerHandleScroll}
                    >
                        NOMINATE NOW
                    </button>
                </div>

                {/* Golden Section Divider - Now inside the section */}
                <div className="flex justify-center w-full">
                    <div className="w-full max-w-lg">
                        {/* Single tapered line */}
                        <div className="relative flex items-center">
                            <div className="w-full relative">
                                {/* SVG for smooth tapered line */}
                                <svg
                                    width="100%"
                                    height="3"
                                    viewBox="0 0 400 8"
                                    className="w-full"
                                    preserveAspectRatio="none"
                                >
                                    <defs>
                                        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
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
                                        fill="url(#goldGradient)"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
                
            </section>
        </>
    );
};

export default KeyTracks;