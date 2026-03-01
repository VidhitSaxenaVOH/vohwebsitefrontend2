import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { htmlToText } from 'html-to-text';
import { IoIosCloseCircle } from 'react-icons/io';

const KeyDiscussionPoints = ({ discussionData, colors }) => {
    const data = discussionData.data;
    const [selectedItem, setSelectedItem] = useState(null);
    const [showReadMore, setShowReadMore] = useState([]);

    const headingRefs = useRef([]);
    const descriptionRefs = useRef([]);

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
        updateRefsHeight(descriptionRefs);

        const checkDescriptionLength = () => {
            const readMoreState = data.map((item, index) => {
                const descriptionElement = descriptionRefs.current[index];
                return descriptionElement && descriptionElement.scrollHeight > descriptionElement.clientHeight; // Check if the content is overflowing
            });
            setShowReadMore(readMoreState);
        };

        checkDescriptionLength();
    }, [data]);

    const openModal = (item) => {
        setSelectedItem(item);
    };

    const closeModal = () => {
        setSelectedItem(null);
    };

    return (
        <div>
            <section className=" self-stretch flex flex-row items-center justify-center pt-0 pb-[72px] box-border max-w-full text-justify font-noto-sans">
                <div className="w-full flex flex-col items-end justify-start gap-[21px] max-w-full mt-12">
                    {/* Group Heading */}
                    {discussionData.groupHeading && (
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
                                        dangerouslySetInnerHTML={{ __html: `${discussionData.groupHeading}` }}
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
                    {/* Description */}
                    <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-center justify-center py-0 px-4 box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{ __html: `${discussionData.description}` }}
                        />
                    </div>
                    {/* Key Discussion Points */}
                    <div className="w-[100%] m-auto flex justify-center items-center max-w-full flex-wrap px-2">
                        {data.map((item, index) => (
                            <div
                                key={index}
                                className="w-[400px] lg:m-6 sm:m-4 flex flex-col items-center justify-center box-border"
                            >
                                <div className="w-full">
                                    <div
                                        className="w-full flex items-start mb-4 shadow-lg rounded-lg transform transition duration-500 hover:scale-105 border-2 border-solid border-white p-2 h-auto py-2"
                                        style={{
                                            background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                                        }}
                                    >
                                        <div className="mt-1 flex-shrink-0">
                                            <Image
                                                src={item.icon}
                                                alt="Icon"
                                                width={32}
                                                height={32}
                                                quality={100}
                                                className="text-2xl mr-2 w-8 h-8"
                                            />
                                        </div>
                                        <div className="flex-grow flex items-center justify-center">
                                            <p
                                                className="text-white px-4 py-2 rounded text-left h-auto relative leading-7 inline-block z-1"
                                                ref={(el) => (headingRefs.current[index] = el)}
                                                dangerouslySetInnerHTML={{ __html: item.heading }}
                                            />
                                        </div>
                                    </div>
                                    <div className="relative">
                                        <div
                                            className="px-2 self-stretch z-1 text-justify h-auto line-clamp-4 overflow-hidden"
                                            ref={(el) => (descriptionRefs.current[index] = el)}
                                            dangerouslySetInnerHTML={{ __html: item.description }}
                                        />
                                        {showReadMore[index] && (
                                            <button
                                                onClick={() => openModal(item)}
                                                className="absolute bottom-0 right-0 text-md px-6 text-blue-600 transition duration-700 rounded-md box-border hover:text-xl bg-white bg-transparent underline"
                                            >
                                                Read More
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {selectedItem === item && (
                                    <div
                                        className="rounded-lg fixed inset-0 z-50 flex flex-col items-center justify-center m-auto md:flex-row lg:w-[22%] sm:w-[80%] lg:h-[55%] md:h-[350px] md:w-[60%] gap-4 p-4"
                                        style={{ background: `${colors.tertiaryColor || '#deeppink'}` }}
                                    >
                                        <div className="m-auto">
                                            <div>
                                                <div
                                                    className="w-full flex items-start mb-4 shadow-lg rounded-lg transform transition duration-500 hover:scale-105 border-2 border-solid border-white p-2 h-auto py-2"
                                                    style={{
                                                        background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                                                    }}
                                                >
                                                    <div className="mt-1 flex-shrink-0">
                                                        <Image
                                                            src={item.icon}
                                                            alt="Icon"
                                                            width={32}
                                                            height={32}
                                                            quality={100}
                                                            className="text-2xl mr-2 w-8 h-8"
                                                        />
                                                    </div>
                                                    <div className="flex-grow flex items-center justify-center">
                                                        <p className="text-xl font-semibold text-white px-4 py-2 rounded text-justify h-auto relative leading-7 inline-block z-1">
                                                            {htmlToText(item.heading)}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div
                                                    className="self-stretch relative text-base z-1 text-justify h-auto"
                                                    dangerouslySetInnerHTML={{ __html: item.description }}
                                                />
                                            </div>
                                        </div>
                                        <button className="absolute top-1 right-1 text-red-500" onClick={closeModal}>
                                            <IoIosCloseCircle className="absolute top-0 right-0 sm:m-2 text-red-500 w-5 h-5 flex items-center justify-center mt-16" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default KeyDiscussionPoints;



// import React, { useEffect, useRef, useState } from 'react';
// import Image from 'next/image';
// import { htmlToText } from 'html-to-text';
// import { IoIosCloseCircle } from 'react-icons/io';

// const KeyDiscussionPoints = ({ discussionData, colors }) => {
//     const data = discussionData.data;
//     const [selectedItem, setSelectedItem] = useState(null);
//     const [showReadMore, setShowReadMore] = useState([]);

//     const headingRefs = useRef([]);
//     const descriptionRefs = useRef([]);

//     console.log("dataaaa: ", discussionData)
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
//         updateRefsHeight(descriptionRefs);

//         const checkDescriptionLength = () => {
//             const readMoreState = data.map((item, index) => {
//                 const descriptionElement = descriptionRefs.current[index];
//                 return descriptionElement && descriptionElement.scrollHeight > descriptionElement.clientHeight;
//             });
//             setShowReadMore(readMoreState);
//         };

//         checkDescriptionLength();
//     }, [data]);

//     const openModal = (item) => {
//         setSelectedItem(item);
//     };

//     const closeModal = () => {
//         setSelectedItem(null);
//     };

//     return (
//         <div className="py-16">
//             <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="w-full">
//                     {/* Group Heading */}
//                     {discussionData.groupHeading && (
//                         <div className="w-full flex items-center justify-center gap-2 sm:gap-4 md:gap-6 lg:gap-8 px-2 md:px-6 md:mb-10">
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
//                                     dangerouslySetInnerHTML={{ __html: `${discussionData.groupHeading}` }}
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

//                     )}

//                     {/* Description */}
//                     <div className="max-w-4xl mx-auto text-center mb-8">
//                         <p
//                             className="text-lg text-gray-600 leading-relaxed font-medium"
//                             dangerouslySetInnerHTML={{ __html: discussionData.description }}
//                         />
//                     </div>

//                     {/* Key Discussion Points Grid */}
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                         {data.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="group bg-transparent rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200"
//                             >
//                                 {/* Header Card */}
//                                 <div
//                                     className="p-6  text-white relative overflow-hidden"
//                                     style={{
//                                         background: `linear-gradient(135deg, ${colors.primaryColor || '#64748b'}, ${colors.secondaryColor || '#475569'})`,
//                                     }}
//                                 >
//                                     <div className="flex items-start space-x-2">
//                                         <div className="flex-shrink-0 p-3 bg-white/20 rounded-lg backdrop-blur-sm">
//                                             <Image
//                                                 src={item.icon}
//                                                 alt="Icon"
//                                                 width={32}
//                                                 height={32}
//                                                 quality={100}
//                                                 className="w-6 h-6"
//                                             />
//                                         </div>
//                                         <div className="flex-1">
//                                             <h4
//                                                 className="font-semibold text-base leading-tight"
//                                                 ref={(el) => (headingRefs.current[index] = el)}
//                                                 dangerouslySetInnerHTML={{ __html: item.heading }}
//                                             />
//                                         </div>
//                                     </div>
//                                     {/* Decorative elements */}
//                                     <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/10 rounded-full" />
//                                     <div className="absolute -bottom-2 -left-2 w-12 h-12 bg-white/10 rounded-full" />
//                                 </div>

//                                 {/* Content Card */}
//                                 <div className="p-6 relative">
//                                     <div className="relative">
//                                         <div
//                                             className="text-gray-600 text-sm leading-relaxed line-clamp-4 overflow-hidden"
//                                             ref={(el) => (descriptionRefs.current[index] = el)}
//                                             dangerouslySetInnerHTML={{ __html: item.description }}
//                                         />
//                                         {showReadMore[index] && (
//                                             <div className="absolute bottom-0 right-0 bg-gradient-to-l from-white via-white to-transparent pl-8">
//                                                 <button
//                                                     onClick={() => openModal(item)}
//                                                     className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors duration-200 underline"
//                                                     style={{ color: colors.primaryColor || '#2563eb' }}
//                                                 >
//                                                     Read More
//                                                 </button>
//                                             </div>
//                                         )}
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//                 {/* Enhanced Modal */}
//                 {selectedItem && (
//                     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
//                         <div
//                             className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
//                         >
//                             {/* Modal Header */}
//                             <div
//                                 className="p-6 text-white relative overflow-hidden"
//                                 style={{
//                                     background: `linear-gradient(135deg, ${colors.primaryColor || '#64748b'}, ${colors.secondaryColor || '#475569'})`,
//                                 }}
//                             >
//                                 <div className="flex items-center justify-between">
//                                     <div className="flex items-center space-x-4 flex-1 mr-4">
//                                         <div className="flex-shrink-0 p-3 bg-white/20 rounded-lg backdrop-blur-sm">
//                                             <Image
//                                                 src={selectedItem.icon}
//                                                 alt="Icon"
//                                                 width={32}
//                                                 height={32}
//                                                 quality={100}
//                                                 className="w-8 h-8"
//                                             />
//                                         </div>
//                                         <div className="flex-1">
//                                             <h3 className="font-semibold text-xl leading-tight">
//                                                 {htmlToText(selectedItem.heading)}
//                                             </h3>
//                                         </div>
//                                     </div>
//                                     <button
//                                         onClick={closeModal}
//                                         className="flex-shrink-0 p-1 hover:bg-white/20 rounded-full transition-colors duration-200"
//                                     >
//                                         <IoIosCloseCircle className="w-8 h-8 text-white" />
//                                     </button>
//                                 </div>
//                                 {/* Decorative elements */}
//                                 <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/10 rounded-full" />
//                                 <div className="absolute -bottom-2 -left-2 w-12 h-12 bg-white/10 rounded-full" />
//                             </div>

//                             {/* Modal Content */}
//                             <div className="p-6 max-h-96 overflow-y-auto">
//                                 <div
//                                     className="text-gray-700 text-base leading-relaxed prose prose-sm max-w-none"
//                                     dangerouslySetInnerHTML={{ __html: selectedItem.description }}
//                                 />
//                             </div>
//                         </div>
//                     </div>
//                 )}
//             </section>
//         </div>
//     );
// };

// export default KeyDiscussionPoints;


// import React from 'react';
// import Image from 'next/image';

// const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
//     const data = discussionData.data;

//     console.log("dataaaa: ", discussionData)

//     return (
//         <div className="py-16" style={{backgroundColor: `${colors.tertiaryColor}`}}>
//             <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="w-full">
//                     {/* Group Heading */}
//                     {discussionData.groupHeading && (
//                         <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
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
//                                     dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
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
//                                 __html: `${discussionData.description}`,
//                             }}
//                         />
//                     </div>

//                     {/* Full Screen Icons Display */}
//                     <div className="w-full flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
//                         {data.map((item, index) => (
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

// export default KeyDiscussionPoints;