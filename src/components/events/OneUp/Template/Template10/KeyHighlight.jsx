import RichTextEditor from '@/components/events/CkEditor_5';
import React from 'react';
const KeyHighlights = ({ highlightsData, colors }) => {
    const { data } = highlightsData;

    return (
        <>
            <section className="self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[66px] box-border max-w-full text-justify text-17xl text-deeppink-100 font-noto-sans mq450:pb-[43px] mq450:box-border m-auto">
                <div className="flex flex-col items-end justify-start gap-[24px] max-w-full m-auto border-2 border-solid">
                    {/* ******************* */}
                    {highlightsData.groupHeading && (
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
                                        dangerouslySetInnerHTML={{ __html: `${highlightsData.groupHeading}` }}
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
                    <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${highlightsData.description}`,
                            }}
                        />
                    </div>
                    <div className="self-stretch grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-1 items-center justify-center gap-[34px] text-center text-xl text-gray-100 mq450:gap-[17px] mq1050:flex-wrap mt-6 mb-[-20px] m-auto">
                        {data.map((image, index) => (
                            <div
                                key={index}
                                className="flex-[0.9613] flex flex-col items-center justify-center py-0 pr-2 pl-0 box-border gap-[26.1px] min-w-[168px] max-w-[207px] mq450:flex-1"
                            >
                                {/* Circular Image Container */}
                                <div
                                    className="w-[163.9px] h-[163.9px] relative rounded-[50%] overflow-hidden"
                                    style={{
                                        background: `${colors.tertiaryColor || '#deeppink'}`,
                                    }}
                                >
                                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xl font-bold text-gray-800">
                                        <RichTextEditor value={image.heading} />
                                    </div>
                                </div>
                                <div key={index} className="min-w-[120px] max-w-[207px] mq450:flex-1 m-auto text-black">
                                    <RichTextEditor value={image.description} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default KeyHighlights;



// import RichTextEditor from '@/components/events/CkEditor_5';
// import React from 'react';
// const KeyHighlights = ({ highlightsData, colors, fontFamily }) => {
//     const { data } = highlightsData;

//     return (
//         <>
//             <section className="self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[66px] box-border max-w-full text-justify text-17xl text-deeppink-100 font-noto-sans mq450:pb-[43px] mq450:box-border m-auto" style={{backgroundColor: `${colors.tertiaryColor}`}}>
//                 <div className="flex flex-col items-end justify-start gap-[24px] max-w-full m-auto border-2 border-solid">
//                     {/* ******************* */}
//                     {highlightsData.groupHeading && (
//                        <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: highlightsData.groupHeading }}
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
//                                     dangerouslySetInnerHTML={{ __html: highlightsData.groupHeading }}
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
//                     <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto">
//                         <p
//                             className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${highlightsData.description}`,
//                             }}
//                         />
//                     </div>
//                     <div className="self-stretch grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-1 items-center justify-center gap-[34px] text-center text-xl text-gray-100 mq450:gap-[17px] mq1050:flex-wrap mt-6 mb-[-20px] m-auto">
//                         {data.map((image, index) => (
//                             <div
//                                 key={index}
//                                 className="flex-[0.9613] flex flex-col items-center justify-center py-0 pr-2 pl-0 box-border gap-[26.1px] min-w-[168px] max-w-[207px] mq450:flex-1"
//                             >
//                                 {/* Circular Image Container */}
//                                 <div
//                                     className="w-[163.9px] h-[163.9px] relative rounded-[50%] overflow-hidden"
//                                     style={{
//                                         background: `${colors.tertiaryColor || '#deeppink'}`,
//                                     }}
//                                 >
//                                     <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xl font-bold text-gray-800">
//                                         <RichTextEditor value={image.heading} />
//                                     </div>
//                                 </div>
//                                 <div key={index} className="min-w-[120px] max-w-[207px] mq450:flex-1 m-auto text-black">
//                                     <RichTextEditor value={image.description} />
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>
//         </>
//     );
// };

// export default KeyHighlights;
