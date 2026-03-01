const Awards = ({ awardsData, colors, fontFamily }) => {
    const awards = awardsData.data;

    return (
        <>
            <section className="flex flex-col items-center justify-center max-w-full text-black font-noto-sans">
                <div className="w-full flex flex-col items-center justify-start gap-5 border">
                    {/* ******************* */}
                    <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6 mt-16 mb-6">
                        <div className="w-auto max-w-[700px] ">
                            <h3
                                className="self-stretch relative m-auto w-auto"
                                dangerouslySetInnerHTML={{ __html: `${awardsData.groupHeading}` }}
                            />
                        </div>
                    </div>
                    <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${awardsData.description}`,
                            }}
                        />
                    </div>
                    {/* ******************* */}
                    <div className="w-[100%] flex justify-center items-center flex-wrap m-auto">
                        {awards.map((discussionItem, index) => (
                            <div key={index} className="w-full md:w-[85%] flex flex-col md:flex-row items-center md:items-center justify-center box-border p-4 gap-4 md:gap-20 mb-10 ml-4">
                                <div
                                    className="w-full md:w-[55%] shadow-2xl self-stretch rounded-full flex flex-col items-center justify-center relative h-[115px]"
                                >
                                    <div className="absolute top-[-10px] left-[-20px]">
                                        <div className="rounded-bl-3xl rounded-tl-3xl absolute border-2 border-solid w-[150px] z-[2] border-transparent  border-r-[75px] border-r-transparent border-b-[130px] border-b-black"
                                            style={{
                                                borderBottomColor: index % 2 === 0 ? colors.secondaryColor : colors.primaryColor,
                                            }}>
                                            <p className="font-poppins absolute top-[65px] left-2/3 transform -translate-x-1/2 -translate-y-1/2 text-white text-5xl z-10" style={{
                                                fontFamily: `${fontFamily}`,
                                            }}>
                                                {String(index + 1).padStart(2, '0')}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="relative flex justify-center items-center px-1 z-[1] w-[60%] h-[100px] ml-2">
                                        <p dangerouslySetInnerHTML={{ __html: discussionItem.organization }} />
                                    </div>

                                    <div className="absolute right-5 h-[85px] w-[12%] rounded-r-full hidden sm:block"
                                        style={{
                                            background: index % 2 === 0 ? colors.secondaryColor : colors.primaryColor,
                                        }}
                                    >
                                        <div className="relative right-[-6px] mt-3 h-[60px] w-[70%] rounded-r-full shadow-2xl"
                                            style={{
                                                background: index % 2 === 0 ? colors.secondaryColor : colors.primaryColor,
                                            }}
                                        >
                                        </div>
                                    </div>


                                </div>
                                <div className="h-auto md:h-[115px] w-full md:w-[50%] flex justify-center items-center mt-4 md:mt-0">
                                    <p className="line-clamp-4" dangerouslySetInnerHTML={{ __html: discussionItem.categorie }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </>
    );
};

export default Awards;



// const Awards = ({ awardsData, colors, fontFamily }) => {
//     const awards = awardsData.data;

//     return (
//         <>
//             <section className="flex flex-col items-center justify-center max-w-full text-black font-noto-sans"
//                 style={{backgroundColor: `${colors.tertiaryColor}`}}>
//                 <div className="w-full flex flex-col items-center justify-start gap-5 border">
//                     {/* ******************* */}
//                     {/* <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6 mt-16 mb-6">
//                         <div className="w-auto max-w-[700px] ">
//                             <h3
//                                 className="self-stretch relative m-auto w-auto"
//                                 dangerouslySetInnerHTML={{ __html: `${awardsData.groupHeading}` }}
//                             />
//                         </div>
//                     </div> */}
//                     <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: awardsData.groupHeading }}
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
//                                     dangerouslySetInnerHTML={{ __html: awardsData.groupHeading }}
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
//                     <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto">
//                         <p
//                             className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${awardsData.description}`,
//                             }}
//                         />
//                     </div>
//                     {/* ******************* */}
//                     <div className="w-[100%] flex justify-center items-center flex-wrap m-auto">
//                         {awards.map((discussionItem, index) => (
//                             <div key={index} className="w-full md:w-[85%] flex flex-col md:flex-row items-center md:items-center justify-center box-border p-4 gap-4 md:gap-20 mb-10 ml-4">
//                                 <div
//                                     className="w-full md:w-[55%] shadow-2xl self-stretch rounded-full flex flex-col items-center justify-center relative h-[115px]"
//                                 >
//                                     <div className="absolute top-[-10px] left-[-20px]">
//                                         <div className="rounded-bl-3xl rounded-tl-3xl absolute border-2 border-solid w-[150px] z-[2] border-transparent  border-r-[75px] border-r-transparent border-b-[130px] border-b-black"
//                                             style={{
//                                                 borderBottomColor: index % 2 === 0 ? colors.secondaryColor : colors.primaryColor,
//                                             }}>
//                                             <p className="font-poppins absolute top-[65px] left-2/3 transform -translate-x-1/2 -translate-y-1/2 text-white text-5xl z-10" style={{
//                                                 fontFamily: `${fontFamily}`,
//                                             }}>
//                                                 {String(index + 1).padStart(2, '0')}
//                                             </p>
//                                         </div>
//                                     </div>

//                                     <div className="relative flex justify-center items-center px-1 z-[1] w-[60%] h-[100px] ml-2">
//                                         <p dangerouslySetInnerHTML={{ __html: discussionItem.organization }} />
//                                     </div>

//                                     <div className="absolute right-5 h-[85px] w-[12%] rounded-r-full hidden sm:block"
//                                         style={{
//                                             background: index % 2 === 0 ? colors.secondaryColor : colors.primaryColor,
//                                         }}
//                                     >
//                                         <div className="relative right-[-6px] mt-3 h-[60px] w-[70%] rounded-r-full shadow-2xl"
//                                             style={{
//                                                 background: index % 2 === 0 ? colors.secondaryColor : colors.primaryColor,
//                                             }}
//                                         >
//                                         </div>
//                                     </div>


//                                 </div>
//                                 <div className="h-auto md:h-[115px] w-full md:w-[50%] flex justify-center items-center mt-4 md:mt-0">
//                                     <p className="line-clamp-4" dangerouslySetInnerHTML={{ __html: discussionItem.categorie }} />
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