import React, { useState } from 'react';
import { IoAddOutline } from 'react-icons/io5';
import { IoRemoveOutline } from 'react-icons/io5';

const FAQ = ({ faq, colors }) => {
    const faqData = faq.data;

    const [openSectionId, setOpenSectionId] = useState(null);

    const toggleDescription = (sectionId) => {
        // Check if the clicked section is already open
        setOpenSectionId((prevOpenSectionId) => (prevOpenSectionId === sectionId ? null : sectionId));
    };
    return (
        <div>
            <section className=" pb-6 w-[100%] flex flex-row items-start justify-center box-border max-w-full text-center text-17xl text-deeppink-100 font-noto-sans m-auto ">
                <div className="w-full flex flex-col items-start justify-start gap-[27px] max-w-full mt-12">
                    {/* ******************* */}
                    {faq.groupHeading && (
                        <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6">
                            <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto">
                                <div className="flex flex-col items-center justify-center box-border min-w-[175px] max-w-[300px] md:flex-1">
                                    <div
                                        className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                        style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
                                    />
                                </div>
                                <div className="w-auto max-w-[700px] ">
                                    <h3
                                        className="self-stretch relative m-auto text-center w-auto"
                                        // style={{ color: `${colors.primaryColor}` }}
                                        dangerouslySetInnerHTML={{ __html: `${faq.groupHeading}` }}
                                    />
                                </div>
                                <div className="flex flex-col items-center justify-center box-border min-w-[170px] max-w-[300px] md:flex-1">
                                    <div
                                        className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                        style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                    {/* ******************* */}
                    <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center px-2 box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${faq.description}`,
                            }}
                        />
                    </div>
                    {faqData.map((discussionItem, index) => (
                        <div
                            key={index}
                            className="lg:w-[80%] sm:w-full px-6 self-stretch flex flex-col items-center justify-center gap-[12px] max-w-full text-left text-xl text-neutral-600 m-auto "
                        >
                            <div
                                onClick={() => toggleDescription(index)}
                                className="cursor-pointer self-stretch rounded-3xs flex flex-col items-start justify-start pt-[19px] pb-[29px] pr-[43.1px] pl-[66px] box-border gap-[7px] max-w-full rounded-md transition duration-700 hover:shadow-[0px_4px_4px_rgba(0,_0,_0,_0.25)]"
                                style={{ background: `${colors.tertiaryColor || '#deeppink'}` }}
                            >
                                <div
                                    className="w-[992px] h-[205px] relative rounded-3xs hidden max-w-full"
                                    style={{
                                        background: `${colors.tertiaryColor || '#deeppink'}`,
                                    }}
                                />
                                <div className="self-stretch flex flex-row items-start justify-start py-0 pr-0 pl-px box-border max-w-full mt-2">
                                    <div className="flex-1 flex flex-row items-start justify-between max-w-full gap-[20px]">
                                        <div>
                                            <p
                                                dangerouslySetInnerHTML={{
                                                    __html: discussionItem.question,
                                                }}
                                            />
                                        </div>

                                        <div className="flex flex-col items-center justify-center text-3xl">
                                            <button>
                                                {openSectionId === index ? <IoRemoveOutline /> : <IoAddOutline />}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                {openSectionId === index && (
                                    <div className="w-[802px] relative leading-[30px] inline-block max-w-full z-[1]">
                                        <p
                                            className="m-0"
                                            dangerouslySetInnerHTML={{
                                                __html: discussionItem.answer,
                                            }}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default FAQ;



// import React, { useState } from 'react';
// import { IoAddOutline } from 'react-icons/io5';
// import { IoRemoveOutline } from 'react-icons/io5';

// const FAQ = ({ faq, colors, fontFamily }) => {
//     const faqData = faq.data;

//     const [openSectionId, setOpenSectionId] = useState(null);

//     const toggleDescription = (sectionId) => {
//         // Check if the clicked section is already open
//         setOpenSectionId((prevOpenSectionId) => (prevOpenSectionId === sectionId ? null : sectionId));
//     };
//     return (
//         <div>
//             <section className=" pb-6 w-[100%] flex flex-row items-start justify-center box-border max-w-full text-center text-17xl text-deeppink-100 font-noto-sans m-auto " style={{backgroundColor: `${colors.tertiaryColor}`}}>
//                 <div className="w-full flex flex-col items-start justify-start gap-[27px] max-w-full mt-12">
//                     {/* ******************* */}
//                     {faq.groupHeading && (
//                        <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: faq.groupHeading }}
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
//                     {/* ******************* */}
//                     <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center px-2 box-border max-w-full m-auto">
//                         <p
//                             className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${faq.description}`,
//                             }}
//                         />
//                     </div>
//                     {faqData.map((discussionItem, index) => (
//                         <div
//                             key={index}
//                             className="lg:w-[80%] sm:w-full px-6 self-stretch flex flex-col items-center justify-center gap-[12px] max-w-full text-left text-xl text-neutral-600 m-auto "
//                         >
//                             <div
//                                 onClick={() => toggleDescription(index)}
//                                 className="cursor-pointer self-stretch rounded-3xs flex flex-col items-start justify-start pt-[19px] pb-[29px] pr-[43.1px] pl-[66px] box-border gap-[7px] max-w-full rounded-md transition duration-700 hover:shadow-[0px_4px_4px_rgba(0,_0,_0,_0.25)]"
//                                 style={{ background: `${colors.tertiaryColor || '#deeppink'}` }}
//                             >
//                                 <div
//                                     className="w-[992px] h-[205px] relative rounded-3xs hidden max-w-full"
//                                     style={{
//                                         background: `${colors.tertiaryColor || '#deeppink'}`,
//                                     }}
//                                 />
//                                 <div className="self-stretch flex flex-row items-start justify-start py-0 pr-0 pl-px box-border max-w-full mt-2">
//                                     <div className="flex-1 flex flex-row items-start justify-between max-w-full gap-[20px]">
//                                         <div>
//                                             <p
//                                                 dangerouslySetInnerHTML={{
//                                                     __html: discussionItem.question,
//                                                 }}
//                                             />
//                                         </div>

//                                         <div className="flex flex-col items-center justify-center text-3xl">
//                                             <button>
//                                                 {openSectionId === index ? <IoRemoveOutline /> : <IoAddOutline />}
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </div>
//                                 {openSectionId === index && (
//                                     <div className="w-[802px] relative leading-[30px] inline-block max-w-full z-[1]">
//                                         <p
//                                             className="m-0"
//                                             dangerouslySetInnerHTML={{
//                                                 __html: discussionItem.answer,
//                                             }}
//                                         />
//                                     </div>
//                                 )}
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default FAQ;
