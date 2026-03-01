// import React from 'react';

// const FAQ = ({ faq, colors, fontFamily }) => {
//     const faqData = faq.data;
//     const removeFontFamily = (htmlString) => {
//         return htmlString.replace(/font-family:[^;"]*;?/gi, "");
//     };

//     return (
//         <div>
//             <section className="pb-6 w-[100%] flex flex-row items-start justify-center box-border max-w-full text-center text-17xl text-deeppink-100 font-noto-sans m-auto mt-4" style={{ backgroundColor: `${colors.tertiaryColor}` }}>
//                 <div className="w-full flex flex-col items-start justify-start gap-[10px] max-w-full mt-0">
//                     {/* Header Section */}
//                     {faq.groupHeading && (
//                         <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-10 bg-transparent overflow-hidden">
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
//                                     className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-medium text-center whitespace-nowrap"
//                                     style={{ fontFamily: "Abril Fatface", color: `${colors.primaryColor}` }}
//                                     dangerouslySetInnerHTML={{ __html: faq.groupHeading }}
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
//                     <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center px-2 box-border max-w-full m-auto">
//                         <p
//                             className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${faq.description}`,
//                             }}
//                         />
//                     </div>

//                     {/* FAQ Items with Capsule Design */}
//                     <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-2">

//                         {faqData.map((discussionItem, index) => (
//                             <div
//                                 key={index}
//                                 className="
//         w-full 
//         flex 
//         flex-row lg:flex-row 
//         items-stretch 
//         justify-between 
//         gap-1
//     "
//                             >
//                                 {/* LEFT CAPSULE (Question) */}
//                                 <div
//                                     className="
//             flex-1 
//             flex 
//             items-center 
//             justify-center 
//             px-4 py-4
//             rounded-l-full rounded-r-none
//         "
//                                     style={{
//                                         backgroundColor: colors.primaryColor,
//                                         minHeight: "100px",
//                                         boxShadow: "0 4px 20px rgba(0,0,0,0.25)"
//                                     }}
//                                 >
//                                     <p
//                                         className="text-white text-sm sm:text-base font-semibold text-center lg:text-left"
//                                         style={{ fontFamily: fontFamily.font }}
//                                         dangerouslySetInnerHTML={{ __html: removeFontFamily(discussionItem.question) }}
//                                     />
//                                 </div>

//                                 {/* RIGHT CAPSULE (Answer) */}
//                                 <div
//                                     className="
//             flex-1
//             flex 
//             items-center 
//             justify-center 
//             px-4 py-4
//             rounded-r-full rounded-l-none
//             bg-white
//         "
//                                     style={{
//                                         minHeight: "100px",
//                                         boxShadow: "0 4px 20px rgba(0,0,0,0.25)"
//                                     }}
//                                 >
//                                     <p
//                                         className="text-sm sm:text-base leading-tight text-left lg:text-left font-medium"
//                                         style={{ color: colors.primaryColor, fontFamily: fontFamily.font }}
//                                         dangerouslySetInnerHTML={{ __html: removeFontFamily(discussionItem.answer) }}
//                                     />
//                                 </div>
//                             </div>

//                         ))}
//                     </div>


//                 </div>
//             </section>
//         </div>
//     );
// };

// export default FAQ;



import React from 'react';

const FAQ = ({ faq, colors, fontFamily }) => {
    const faqData = faq.data;
    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    return (
        <div>
            <section className="pb-6 w-[100%] flex flex-row items-start justify-center box-border max-w-full text-center text-17xl text-deeppink-100 font-noto-sans m-auto py- sm:py-10" style={{ backgroundColor: `${colors.sixthColor}` }}>
                <div className="w-full flex flex-col items-start justify-start gap-[10px] max-w-full mt-0">
                    {/* Header Section */}
                    {faq.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-10 bg-transparent overflow-hidden">
                            <div className="flex items-center z-10 px-4">
                                {/* Left line */}
                                <div className="relative mr-2 sm:mr-3">
                                    <div
                                        className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                        style={{
                                            height: "4px",
                                            clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
                                            backgroundColor: `${colors.secondaryColor}`
                                        }}
                                    ></div>
                                </div>

                                <h2
                                    className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold text-center whitespace-nowrap"
                                    style={{ fontFamily: "Abril Fatface", color: `${colors.primaryColor}` }}
                                    dangerouslySetInnerHTML={{ __html: faq.groupHeading }}
                                />

                                {/* Right line */}
                                <div className="relative ml-2 sm:ml-3">
                                    <div
                                        className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                        style={{
                                            height: "4px",
                                            clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
                                            backgroundColor: `${colors.secondaryColor}`
                                        }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center px-2 box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${faq.description}`,
                            }}
                        />
                    </div>

                    {/* FAQ Items with Capsule Design - Using flexbox for center alignment */}
                    <div className="w-full flex flex-wrap justify-center gap-8 max-w-6xl mx-auto px-2">
                        {faqData.map((discussionItem, index) => (
                            <div
                                key={index}
                                className="w-full md:w-[calc(50%-16px)] flex flex-row lg:flex-row items-stretch justify-between gap-1"
                            >
                                {/* LEFT CAPSULE (Question) */}
                                <div
                                    className="flex-1 flex items-center justify-center px-4 py-4 rounded-l-full rounded-r-none"
                                    style={{
                                        backgroundColor: colors.primaryColor,
                                        minHeight: "100px",
                                        boxShadow: "0 4px 20px rgba(0,0,0,0.25)"
                                    }}
                                >
                                    <p
                                        className="text-white text-sm sm:text-base font-semibold text-center lg:text-left"
                                        style={{ fontFamily: fontFamily.font }}
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(discussionItem.question) }}
                                    />
                                </div>

                                {/* RIGHT CAPSULE (Answer) */}
                                <div 
                                    className="flex-1 flex items-center justify-center px-4 py-4 rounded-r-full rounded-l-none "
                                    style={{
                                        backgroundColor: colors.fourthColor,
                                        minHeight: "100px",
                                        boxShadow: "0 4px 20px rgba(0,0,0,0.25)"
                                    }}
                                >
                                    <p
                                        className="text-sm sm:text-base leading-tight text-left lg:text-left font-medium"
                                        style={{ color: colors.primaryColor, fontFamily: fontFamily.font }}
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(discussionItem.answer) }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FAQ;