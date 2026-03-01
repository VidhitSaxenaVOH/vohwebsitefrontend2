// import React, { useRef, useState, useLayoutEffect, useEffect } from 'react';
// import Image from 'next/image';
// import { IoIosCloseCircle } from 'react-icons/io';

// const Speakers = ({ speakersData, colors, fontFamily }) => {
//     // This code handles the speakers data and modal functionality
//     const speakers = speakersData.data;
//     const [selectedSpeaker, setSelectedSpeaker] = useState(null);

//     const modalRef = useRef(null);
//     const closeModal = () => {
//         setSelectedSpeaker(null);
//     };
//     useLayoutEffect(() => {
//         function handleClickOutside(event) {
//             if (modalRef.current && !modalRef.current.contains(event.target)) {
//                 closeModal();
//             }
//         }

//         document.addEventListener('mousedown', handleClickOutside);

//         return () => {
//             document.removeEventListener('mousedown', handleClickOutside);
//         };
//     }, [modalRef, closeModal]);

//     const handleViewDetails = (speaker) => {
//         setSelectedSpeaker(speaker);
//     };

//     // This code handles the visibility of the scrollbar for the description element
//     const [showScrollbar, setShowScrollbar] = useState(false);
//     const descriptionRef = useRef(null);
//     useEffect(() => {
//         const handleScroll = () => {
//             const descriptionElement = descriptionRef.current;
//             if (descriptionElement) {
//                 setShowScrollbar(descriptionElement.scrollHeight > descriptionElement.clientHeight);
//             }
//         };

//         const descriptionElement = descriptionRef.current;
//         if (descriptionElement) {
//             descriptionElement.addEventListener('scroll', handleScroll);
//             return () => {
//                 descriptionElement.removeEventListener('scroll', handleScroll);
//             };
//         }
//     }, []);

//     // Split speakers into rows of 4
//     const rows = [];
//     for (let i = 0; i < speakers.length; i += 4) {
//         rows.push(speakers.slice(i, i + 4));
//     }

//     return (
//         <>
//             <section
//                 className="relative py-8 overflow-hidden self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[82.6px] box-border max-w-full text-justify text-17xl text-deeppink-100 font-noto-sans lg:pb-[54px] lg:box-border"
//             style={{ backgroundColor: `${colors.tertiaryColor || '#deeppink'}` }}
//             >
//                 {/* Left-side decorative vector (optional - you can add your own vector here) */}
//                 {/* <div className="absolute left-0 top-0 h-full w-[180px] sm:w-[220px] lg:w-[270px] pointer-events-none">
//                     <Image
//                         src="/beat/SpeaherSectionVector.png"
//                         alt="Decorative vector"
//                         fill
//                         className="object-contain object-left"
//                     />
//                 </div> */}

//                 <div className="w-full flex flex-col items-start justify-start gap-[12px] max-w-full shrink-0 lg:gap-[41px] mt-0">
//                     <div className="flex flex-col items-start justify-start gap-[10px] max-w-full m-auto">
//                         {/* ******************* */}
//                         {speakersData.groupHeading && (
//                             <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">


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
//                                     className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-medium text-center whitespace-nowrap"
//                                     style={{ fontFamily: "Abril Fatface", color:colors.primaryColor }}
//                                     dangerouslySetInnerHTML={{ __html: speakersData.groupHeading }}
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
//                         {/* ******************* */}

//                         {/* Description */}
//                         <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-2 box-border max-w-full m-auto">
//                             <p
//                                 className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold text-white max-w-4xl text-base sm:text-lg mb-12 px-2"
//                                 dangerouslySetInnerHTML={{
//                                     __html: `${speakersData.description}`,
//                                 }}
//                             />
//                         </div>

//                         {/* Speakers Grid */}
//                         <div className="max-w-6xl mx-auto px-4 text-center relative z-10 lg:mb-2 w-full">
//                             {rows.map((row, rowIndex) => (
//                                 <div key={rowIndex} className={`grid gap-6 mb-8 ${row.length === 4 ? 'sm:grid-cols-2 md:grid-cols-4' :
//                                         row.length === 3 ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 max-w-4xl mx-auto' :
//                                             row.length === 2 ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto' :
//                                                 'grid-cols-1 max-w-xs mx-auto'
//                                     }`}>
//                                     {row.map((speaker, idx) => (
//                                         <div
//                                             key={idx}
//                                             className="text-center flex flex-col items-center cursor-pointer"
//                                             onClick={() => handleViewDetails(speaker)}
//                                         >
//                                             <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 mx-auto relative rounded-tl-[25px] rounded-tr-[25px] overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
//                                                 <Image
//                                                     width={1000}
//                                                     height={1000}
//                                                     quality={100}
//                                                     className="object-cover w-full h-full"
//                                                     loading="lazy"
//                                                     src={speaker.image}
//                                                     alt={speaker.alt || speaker.name}
//                                                 />
//                                             </div>
//                                             <div className="max-w-xs mx-auto">
//                                                 <h4
//                                                     className="mt-4 font- text-sm sm:text-base md:text-lg "
//                                                     style={{ color: `black` }}
//                                                     dangerouslySetInnerHTML={{ __html: `${speaker.name}` }}
//                                                 />
//                                                 <p
//                                                     className="text-xs sm:text-sm md:text-base  mb-2 line-clamp-3"

//                                                     dangerouslySetInnerHTML={{ __html: `${speaker.designation}` }}
//                                                 />
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             ))}
//                         </div>

//                         {/* Modal */}
//                         {selectedSpeaker && (
//                             <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
//                                 <div
//                                     ref={modalRef}
//                                     style={{ backgroundColor: `${colors.tertiaryColor || '#deeppink'}` }}
//                                     className="rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row relative"
//                                 >
//                                     {/* Close button */}
//                                     <IoIosCloseCircle
//                                         onClick={closeModal}
//                                         className="absolute top-4 right-4 text-gray-600 hover:text-red-500 w-8 h-8 cursor-pointer z-10 bg-white rounded-full"
//                                     />

//                                     {/* Image section */}
//                                     <div className="md:w-1/3 flex-shrink-0">
//                                         <div className="h-64 md:h-full relative">
//                                             <Image
//                                                 width={1000}
//                                                 height={1000}
//                                                 quality={100}
//                                                 src={selectedSpeaker.image}
//                                                 alt={selectedSpeaker.alt || selectedSpeaker.name}
//                                                 className="w-full h-full object-cover"
//                                             />
//                                         </div>
//                                     </div>

//                                     {/* Text section */}
//                                     <div className="md:w-2/3 p-6 overflow-auto">
//                                         <div className="mb-4">
//                                             <h2
//                                                 className="text-2xl font-bold mb-2"
//                                                 style={{ color: `black` }}
//                                                 dangerouslySetInnerHTML={{ __html: selectedSpeaker.name }}
//                                             />
//                                             <div
//                                                 className="text-gray-700 leading-relaxed"
//                                                 dangerouslySetInnerHTML={{ __html: selectedSpeaker.designation }}
//                                             />
//                                         </div>

//                                         {/* Additional content can be added here if available in speaker data */}
//                                         {selectedSpeaker.description && (
//                                             <div
//                                                 className="text-gray-600 text-sm mt-4"
//                                                 dangerouslySetInnerHTML={{ __html: selectedSpeaker.description }}
//                                             />
//                                         )}

//                                         {selectedSpeaker.bio && (
//                                             <div
//                                                 className="text-gray-600 text-sm mt-4"
//                                                 dangerouslySetInnerHTML={{ __html: selectedSpeaker.bio }}
//                                             />
//                                         )}
//                                     </div>
//                                 </div>
//                             </div>
//                         )}
//                     </div>
//                 </div>
//             </section>
//         </>
//     );
// };

// export default Speakers;



import React, { useRef, useState, useLayoutEffect, useEffect } from 'react';
import Image from 'next/image';
import { IoIosCloseCircle } from 'react-icons/io';

const Speakers = ({ speakersData, colors, fontFamily }) => {
    // This code handles the speakers data and modal functionality
    const speakers = speakersData.data;
    const [selectedSpeaker, setSelectedSpeaker] = useState(null);

    const modalRef = useRef(null);
    const closeModal = () => {
        setSelectedSpeaker(null);
    };
    useLayoutEffect(() => {
        function handleClickOutside(event) {
            if (modalRef.current && !modalRef.current.contains(event.target)) {
                closeModal();
            }
        }

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [modalRef, closeModal]);

    const handleViewDetails = (speaker) => {
        setSelectedSpeaker(speaker);
    };

    // This code handles the visibility of the scrollbar for the description element
    const [showScrollbar, setShowScrollbar] = useState(false);
    const descriptionRef = useRef(null);
    useEffect(() => {
        const handleScroll = () => {
            const descriptionElement = descriptionRef.current;
            if (descriptionElement) {
                setShowScrollbar(descriptionElement.scrollHeight > descriptionElement.clientHeight);
            }
        };

        const descriptionElement = descriptionRef.current;
        if (descriptionElement) {
            descriptionElement.addEventListener('scroll', handleScroll);
            return () => {
                descriptionElement.removeEventListener('scroll', handleScroll);
            };
        }
    }, []);

    // Split speakers into rows of 4
    const rows = [];
    for (let i = 0; i < speakers.length; i += 4) {
        rows.push(speakers.slice(i, i + 4));
    }

    return (
        <>
            <section
                className="relative py-0 overflow-hidden self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[0px] box-border max-w-full text-justify text-17xl text-deeppink-100 font-noto-sans lg:pb-[0px] lg:box-border"
                style={{ backgroundColor: `${colors.tertiaryColor || '#deeppink'}` }}
            >
                {/* Left-side decorative vector (optional - you can add your own vector here) */}
                {/* <div className="absolute left-0 top-0 h-full w-[180px] sm:w-[220px] lg:w-[270px] pointer-events-none">
                    <Image
                        src="/beat/SpeaherSectionVector.png"
                        alt="Decorative vector"
                        fill
                        className="object-contain object-left"
                    />
                </div> */}

                <div className="w-full flex flex-col items-start justify-start gap-[82px] max-w-full shrink-0 lg:gap-[41px] mt-8">
                    <div className="flex flex-col items-start justify-start gap-[10px] max-w-full m-auto">
                        {/* ******************* */}
                        {speakersData.groupHeading && (
                            <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-10 bg-transparent overflow-hidden">


                             {/* Center bold blue title */}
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
                                    className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-medium text-center whitespace-nowrap"
                                    style={{ fontFamily: "Abril Fatface", color:colors.primaryColor }}
                                    dangerouslySetInnerHTML={{ __html: speakersData.groupHeading }}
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
                        {/* ******************* */}

                        {/* Description */}
                        {/* <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-2 box-border max-w-full m-auto">
                            <p
                                className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold text-white max-w-4xl text-base sm:text-lg mb-12 px-2"
                                dangerouslySetInnerHTML={{
                                    __html: `${speakersData.description}`,
                                }}
                            />
                        </div> */}

                        {/* Speakers Grid */}
                        <div className="max-w-6xl mx-auto px-4 text-center relative z-10 lg:mb-0 w-full">
                            {rows.map((row, rowIndex) => (
                                <div key={rowIndex} className={`grid gap-6 mb-8 ${
                                    row.length === 4 ? 'grid-cols-2 md:grid-cols-4' :
                                    row.length === 3 ? 'grid-cols-2 md:grid-cols-3 max-w-4xl mx-auto' :
                                    row.length === 2 ? 'grid-cols-2 max-w-2xl mx-auto' :
                                    'grid-cols-1 max-w-xs mx-auto'
                                }`}>
                                    {row.map((speaker, idx) => (
                                        <div
                                            key={idx}
                                            className="text-center flex flex-col items-center cursor-pointer"
                                            onClick={() => handleViewDetails(speaker)}
                                        >
                                            <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 mx-auto relative rounded-tl-[25px] rounded-tr-[25px] overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                                                <Image
                                                    width={1000}
                                                    height={1000}
                                                    quality={100}
                                                    className="object-cover w-full h-full"
                                                    loading="lazy"
                                                    src={speaker.image}
                                                    alt={speaker.alt || speaker.name}
                                                />
                                            </div>
                                            <div className="max-w-xs mx-auto">
                                                <h4
                                                    className="mt-4 font- text-sm sm:text-base md:text-lg "
                                                    style={{ color: `black` }}
                                                    dangerouslySetInnerHTML={{ __html: `${speaker.name}` }}
                                                />
                                                <p
                                                    className="text-xs sm:text-sm md:text-base  mb-2 line-clamp-3"

                                                    dangerouslySetInnerHTML={{ __html: `${speaker.designation}` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>

                        {/* Modal */}
                        {selectedSpeaker && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
                                <div
                                    ref={modalRef}
                                    style={{ backgroundColor: `${colors.tertiaryColor || '#deeppink'}` }}
                                    className="rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row relative"
                                >
                                    {/* Close button */}
                                    <IoIosCloseCircle
                                        onClick={closeModal}
                                        className="absolute top-4 right-4 text-gray-600 hover:text-red-500 w-8 h-8 cursor-pointer z-10 bg-white rounded-full"
                                    />

                                    {/* Image section */}
                                    <div className="md:w-1/3 flex-shrink-0">
                                        <div className="h-64 md:h-full relative">
                                            <Image
                                                width={1000}
                                                height={1000}
                                                quality={100}
                                                src={selectedSpeaker.image}
                                                alt={selectedSpeaker.alt || selectedSpeaker.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>

                                    {/* Text section */}
                                    <div className="md:w-2/3 p-6 overflow-auto">
                                        <div className="mb-4">
                                            <h2
                                                className="text-2xl font-bold mb-2"
                                                style={{ color: `black` }}
                                                dangerouslySetInnerHTML={{ __html: selectedSpeaker.name }}
                                            />
                                            <div
                                                className="text-gray-700 leading-relaxed"
                                                dangerouslySetInnerHTML={{ __html: selectedSpeaker.designation }}
                                            />
                                        </div>

                                        {/* Additional content can be added here if available in speaker data */}
                                        {selectedSpeaker.description && (
                                            <div
                                                className="text-gray-600 text-sm mt-4"
                                                dangerouslySetInnerHTML={{ __html: selectedSpeaker.description }}
                                            />
                                        )}

                                        {selectedSpeaker.bio && (
                                            <div
                                                className="text-gray-600 text-sm mt-4"
                                                dangerouslySetInnerHTML={{ __html: selectedSpeaker.bio }}
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Speakers;