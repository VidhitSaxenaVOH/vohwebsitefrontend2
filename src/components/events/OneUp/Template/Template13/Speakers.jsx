// import React, { useEffect, useRef, useState } from 'react';
// import { IoIosCloseCircle } from 'react-icons/io';
// import Image from 'next/image';

// const Speakers = ({ speakersData, colors }) => {
//     const speakers = speakersData.data;
//     const [selectedSpeaker, setSelectedSpeaker] = useState(null);

//     const modalRef = useRef(null);

//     useEffect(() => {
//         const handleOutsideClick = (event) => {
//             if (modalRef.current && !modalRef.current.contains(event.target)) {
//                 // Clicked outside the modal, so close it
//                 closeModal();
//             }
//         };

//         // Attach event listener to detect clicks outside the modal
//         document.addEventListener('mousedown', handleOutsideClick);

//         return () => {
//             // Cleanup: remove event listener on component unmount
//             document.removeEventListener('mousedown', handleOutsideClick);
//         };
//     }, []); // Empty dependency array ensures this effect runs only once

//     const handleViewDetails = (speaker) => {
//         setSelectedSpeaker(speaker);
//     };

//     const closeModal = () => {
//         setSelectedSpeaker(null);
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
//     return (
//         <>
//             <section className="w-[90%] m-auto self-stretch flex flex-row items-center justify-center box-border text-justify  font-noto-sans pt-12">
//                 <div className="w-[100%]">
//                     <div className="flex flex-col items-center justify-center gap-[28px]">
//                         {/* ******************* */}
//                         <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px]  md:px-6">
//                             {/* <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto"> */}

//                             <div className="w-auto max-w-[700px]">
//                                 <h3
//                                     className="self-stretch relative m-auto text-center w-auto"
//                                     style={{ color: `${colors.primaryColor}` }}
//                                     dangerouslySetInnerHTML={{ __html: `${speakersData.groupHeading}` }}
//                                 />
//                             </div>
//                         </div>
//                         <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto">
//                             <p
//                                 className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                                 dangerouslySetInnerHTML={{
//                                     __html: `${speakersData.description}`,
//                                 }}
//                             />
//                         </div>
//                     </div>
//                     {/* ******************* */}
//                     <div className="min-w-[90%] flex flex-wrap justify-center p-2">
//                         {speakers.map((speaker, idx) => (
//                             <div
//                                 key={idx}
//                                 onClick={() => handleViewDetails(speaker)}
//                                 className="w-full sm:w-full md:w-1/3 lg:w-1/4 px-4 mb-8 cursor-pointer"
//                             >
//                                 <div className="relative w-40 h-40 mx-auto mb-4 p-4 hover:p-1 transition-all duration-500 ease-in-out rounded-full">
//                                     <Image
//                                         className="w-full h-full object-cover rounded-full shadow-[rgba(50,50,93,0.25)_0px_2px_5px_-1px,rgba(0,0,0,0.3)_0px_1px_3px_-1px]"
//                                         src={speaker.image}
//                                         alt={speaker.alt}
//                                         width={1000}
//                                         height={1000}
//                                     />
//                                     <div className="absolute inset-0 rounded-full border-2 border-solid border-yellow-500 hover:shadow-2xl"></div>
//                                 </div>
//                                 <h3
//                                     className="text-center"
//                                     dangerouslySetInnerHTML={{
//                                         __html: `${speaker.name}`,
//                                     }}
//                                 />
//                                 <p
//                                     className="line-clamp-3"
//                                     dangerouslySetInnerHTML={{
//                                         __html: `${speaker.designation}`,
//                                     }}
//                                 />
//                             </div>
//                         ))}
//                     </div>

//                     {selectedSpeaker && (
//                         <div
//                             ref={modalRef}
//                             className="rounded-lg fixed inset-0 z-50 flex flex-col items-center justify-center m-auto md:flex-row lg:w-[45%] lg:h-[350px] md:h-[600px] md:w-[80%] gap-4 p-4"
//                             style={{ background: `${colors.tertiaryColor || '#deeppink'}` }}
//                         >
//                             {/* Close button */}
//                             <IoIosCloseCircle
//                                 onClick={closeModal}
//                                 className={`absolute top-0 right-0 m-2 text-lg text-red-500 w-10 h-10 flex items-center justify-center mt-16 ${
//                                     // Show the button only on small screens (sm) and hide on larger screens (md and up)
//                                     ('lg:hidden', 'md:hidden')
//                                 }`}
//                             />

//                             {/* Image section (top on small screens, left on larger screens) */}
//                             <div className="mt-4 md:mt-0 md:mr-4 lg:mr-4">
//                                 <Image
//                                     width={1000}
//                                     height={1000}
//                                     src={selectedSpeaker.image}
//                                     alt={selectedSpeaker.alt}
//                                     className="w-40 h-40 md:h-40 lg:h-40 object-cover shadow-lg p-1 rounded-full"
//                                 />
//                             </div>

//                             {/* Text section (below image on small screens, right on larger screens) */}
//                             <div
//                                 ref={descriptionRef}
//                                 className={`mt-16 md:mt-0 w-full md:w-[60%] lg:w-[70%] bg-white p-4 rounded-md hover:shadow-lg transition duration-500 ease-in-out text-center overflow-auto max-h-80 ${
//                                     showScrollbar ? '' : 'scrollbar-hidden'
//                                 }`}
//                             >
//                                 <p
//                                     dangerouslySetInnerHTML={{
//                                         __html: selectedSpeaker.name,
//                                     }}
//                                 />

//                                 <p
//                                     className="mt-2 text-justify"
//                                     dangerouslySetInnerHTML={{
//                                         __html: selectedSpeaker.designation,
//                                     }}
//                                 />
//                             </div>
//                         </div>
//                     )}
//                 </div>
//             </section>
//         </>
//     );
// };

// export default Speakers;


import React, { useEffect, useRef, useState } from 'react';
import { IoIosCloseCircle } from 'react-icons/io';
import Image from 'next/image';

const Speakers = ({ speakersData, colors }) => {
    const speakers = speakersData.data;
    const [selectedSpeaker, setSelectedSpeaker] = useState(null);

    const modalRef = useRef(null);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (modalRef.current && !modalRef.current.contains(event.target)) {
                // Clicked outside the modal, so close it
                closeModal();
            }
        };

        // Attach event listener to detect clicks outside the modal
        document.addEventListener('mousedown', handleOutsideClick);

        return () => {
            // Cleanup: remove event listener on component unmount
            document.removeEventListener('mousedown', handleOutsideClick);
        };
    }, []); // Empty dependency array ensures this effect runs only once

    const handleViewDetails = (speaker) => {
        setSelectedSpeaker(speaker);
    };

    const closeModal = () => {
        setSelectedSpeaker(null);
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
    return (
        <>
            <section className="w-[90%] m-auto self-stretch flex flex-row items-center justify-center box-border text-justify  font-noto-sans pt-12">
                <div className="w-[100%]">
                    <div className="flex flex-col items-center justify-center gap-[28px]">
                        {/* ******************* */}
                        <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px]  md:px-6">
                            {/* <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto"> */}

                            <div className="relative w-full flex justify-center items-center py-6 sm:py-8 lg:py-4 bg-transparent overflow-hidden mb-8 sm:mb-12">
                                {/* Background oversized text */}
                                <h1
                                    className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.15em] whitespace-nowrap text-white py-2 hidden sm:block"
                                    style={{
                                        fontFamily: "Dancing Script",
                                        WebkitTextStroke: "1px #ffffff",
                                        color: "transparent",
                                    }}
                                    dangerouslySetInnerHTML={{ __html: speakersData.groupHeading }}
                                />

                                {/* Center bold title */}
                                <h2
                                    className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-2 tracking-wider"
                                    style={{
                                        fontFamily: "Dancing Script",
                                        backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                    }}
                                    dangerouslySetInnerHTML={{ __html: speakersData.groupHeading }}
                                />
                            </div>
                        </div>
                        <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto">
                            <p
                                className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                                dangerouslySetInnerHTML={{
                                    __html: `${speakersData.description}`,
                                }}
                            />
                        </div>
                    </div>
                    {/* ******************* */}
                    <div className="min-w-[90%] flex flex-wrap justify-center p-2">
                        {speakers.map((speaker, idx) => (
                            <div
                                key={idx}
                                onClick={() => handleViewDetails(speaker)}
                                className="w-full sm:w-full md:w-1/3 lg:w-1/4 px-4 mb-8 cursor-pointer"
                            >
                                <div className="relative w-40 h-40 mx-auto mb-4 p-4 hover:p-1 transition-all duration-500 ease-in-out rounded-full">
                                    <Image
                                        className="w-full h-full object-cover rounded-full shadow-[rgba(50,50,93,0.25)_0px_2px_5px_-1px,rgba(0,0,0,0.3)_0px_1px_3px_-1px]"
                                        src={speaker.image}
                                        alt={speaker.alt}
                                        width={1000}
                                        height={1000}
                                    />
                                    <div className="absolute inset-0 rounded-full border-2 border-solid border-yellow-500 hover:shadow-2xl"></div>
                                </div>
                                <h3
                                    className="text-center"
                                    dangerouslySetInnerHTML={{
                                        __html: `${speaker.name}`,
                                    }}
                                />
                                <p
                                    className="line-clamp-3"
                                    dangerouslySetInnerHTML={{
                                        __html: `${speaker.designation}`,
                                    }}
                                />
                            </div>
                        ))}
                    </div>

                    {selectedSpeaker && (
                        <div
                            ref={modalRef}
                            className="rounded-lg fixed inset-0 z-50 flex flex-col items-center justify-center m-auto md:flex-row lg:w-[45%] lg:h-[350px] md:h-[600px] md:w-[80%] gap-4 p-4"
                            style={{ background: `${colors.tertiaryColor || '#deeppink'}` }}
                        >
                            {/* Close button */}
                            <IoIosCloseCircle
                                onClick={closeModal}
                                className={`absolute top-0 right-0 m-2 text-lg text-red-500 w-10 h-10 flex items-center justify-center mt-16 ${
                                    // Show the button only on small screens (sm) and hide on larger screens (md and up)
                                    ('lg:hidden', 'md:hidden')
                                }`}
                            />

                            {/* Image section (top on small screens, left on larger screens) */}
                            <div className="mt-4 md:mt-0 md:mr-4 lg:mr-4">
                                <Image
                                    width={1000}
                                    height={1000}
                                    src={selectedSpeaker.image}
                                    alt={selectedSpeaker.alt}
                                    className="w-40 h-40 md:h-40 lg:h-40 object-cover shadow-lg p-1 rounded-full"
                                />
                            </div>

                            {/* Text section (below image on small screens, right on larger screens) */}
                            <div
                                ref={descriptionRef}
                                className={`mt-16 md:mt-0 w-full md:w-[60%] lg:w-[70%] bg-white p-4 rounded-md hover:shadow-lg transition duration-500 ease-in-out text-center overflow-auto max-h-80 ${
                                    showScrollbar ? '' : 'scrollbar-hidden'
                                }`}
                            >
                                <p
                                    dangerouslySetInnerHTML={{
                                        __html: selectedSpeaker.name,
                                    }}
                                />

                                <p
                                    className="mt-2 text-justify"
                                    dangerouslySetInnerHTML={{
                                        __html: selectedSpeaker.designation,
                                    }}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

export default Speakers;
