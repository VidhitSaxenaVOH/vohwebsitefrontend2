import React, { useRef, useState, useLayoutEffect, useEffect } from 'react';
import Image from 'next/image';
import { IoIosCloseCircle } from 'react-icons/io';
// import { FaLinkedin } from 'react-icons/fa6';

const Speakers = ({ speakersData, colors }) => {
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

    console.log("Speakers data: ", speakersData)
    return (
        <>
            <section className="  self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[82.6px] box-border max-w-full text-justify text-17xl text-deeppink-100 font-noto-sans lg:pb-[54px] lg:box-border">
                <div className="w-full flex flex-col items-start justify-start gap-[82px] max-w-full shrink-0 lg:gap-[41px] mt-12">
                    <div className="flex flex-col items-start justify-start gap-[10px] max-w-full  m-auto">
                        {/* ******************* */}
                        {speakersData.groupHeading && (
                            <div className="self-stretch flex flex-col items-center justify-center box-border gap-[8px] max-w-full md:px-6">
                                <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto">
                                    <div className="flex flex-col items-center justify-center box-border min-w-[175px] max-w-[300px] md:flex-1">
                                        <div className="relative mr-2 sm:mr-3">
                                            <div
                                                className="w-8 sm:w-16 md:w-20 lg:w-56 rounded-full"
                                                style={{
                                                    height: '4px',
                                                    clipPath: 'polygon(0 50%, 100% 0, 100% 100%, 0 50%)',
                                                    backgroundColor: `${colors.secondaryColor || '#deeppink'}`
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div className="w-auto max-w-[700px]">
                                        <h3
                                            className="self-stretch relative m-auto mx-0 text-center w-auto mt-0 mb-0"
                                            style={{ color: `${colors.primaryColor || '#deeppink'}` }}
                                            dangerouslySetInnerHTML={{ __html: `${speakersData.groupHeading}` }}
                                        />
                                    </div>
                                    <div className="flex flex-col items-center justify-center px-0 pb-0 box-border min-w-[170px] max-w-[300px] md:flex-1">
                                        <div className="relative ml-2 sm:ml-3">
                                            <div
                                                className="w-8 sm:w-16 md:w-20 lg:w-56 rounded-full"
                                                style={{
                                                    height: '4px',
                                                    clipPath: 'polygon(0 0, 100% 50%, 0 100%, 0 0)',
                                                    backgroundColor: `${colors.secondaryColor || '#deeppink'}`
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                        {/* ******************* */}
                        <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-2 box-border max-w-full m-auto">
                            <p
                                className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                                dangerouslySetInnerHTML={{
                                    __html: `${speakersData.description}`,
                                }}
                            />
                        </div>
                        <div className="w-[95%] flex flex-wrap items-center justify-center gap-10 text-center text-xl m-auto mt-4">
                            {speakers.map((speaker, idx) => (
                                <div
                                    key={idx}
                                    className="w-[260px] flex flex-col items-start justify-end pt-0 px-0 pb-[3px] box-border cursor-pointer m-auto "
                                    onClick={() => handleViewDetails(speaker)}
                                >
                                    <div className="w-[260px] flex flex-col items-start justify-start py-0  pl-0 box-border text-center text-xl text-white font-noto-sans hover:shadow-[0_20px_30px_-10px_rgba(38,57,77,1),0_2px_5px_-1px_rgba(50,50,93,0.25),0_1px_3px_-1px_rgba(0,0,0,0.3)] transition duration-300">
                                        <div className="w-[100%] self-stretch h-[250px] relative">
                                            <Image
                                                width={1000}
                                                height={1000}
                                                quality={100}
                                                className="absolute top-[0px] left-[0px] w-full h-full object-cover z-[1]"
                                                loading="lazy"
                                                src={speaker.image}
                                                alt={speaker.alt}
                                                style={{ filter: 'brightness(100%)' }}
                                            />
                                            <div
                                                className="absolute top-[0px] left-[0px] box-border w-full h-full opacity-[0.3] z-[2] border-t-[4px] border-solid border-r-[4px] border-l-[4px]"
                                                style={{
                                                    borderColor: `${colors.tertiaryColor || '#deeppink'}`,
                                                }}
                                            />
                                        </div>
                                        <div
                                            className="w-[100%] self-stretch flex flex-col items-center justify-center pt-[11px] pb-[37px] pr-[9px] pl-2.5 gap-[10.5px]"
                                            style={{
                                                background: `linear-gradient(180deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                                            }}
                                        >
                                            <div
                                                className="w-[260px] h-[174px] relative hidden border-2"
                                                style={{
                                                    background: `linear-gradient(180deg, ${colors.primaryColor})`,
                                                }}
                                            />
                                            <div className="self-stretch flex flex-row items-center justify-center py-0 h-28 bg-transparent">
                                                <div className="m-auto">
                                                    <h2
                                                        className="flex-1 relative z-[1] line-clamp-2"
                                                        dangerouslySetInnerHTML={{
                                                            __html: `${speaker.name}`,
                                                        }}
                                                    />
                                                    <p
                                                        className="flex-1 relative z-[1]  line-clamp-3 mb-4"
                                                        dangerouslySetInnerHTML={{
                                                            __html: `${speaker.designation}`,
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {/* Modal */}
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
                                        quality={100}
                                        src={selectedSpeaker.image}
                                        alt={selectedSpeaker.alt}
                                        className="w-auto h-48 md:h-64 lg:h-[200px] object-cover rounded-lg"
                                    />
                                </div>

                                {/* Text section (below image on small screens, right on larger screens) */}
                                <div
                                    ref={descriptionRef}
                                    className={`mt-16 md:mt-0 w-full md:w-[60%] lg:w-[70%] bg-white p-4 rounded-md hover:shadow-lg transition duration-500 ease-in-out text-center overflow-auto max-h-80 ${showScrollbar ? '' : 'scrollbar-hidden'
                                        }`}
                                >
                                    <p
                                        dangerouslySetInnerHTML={{
                                            __html: selectedSpeaker.name,
                                        }}
                                    />
                                    {/* {selectedSpeaker.name}
                                    </h2> */}
                                    <p
                                        className="mt-2 text-justify"
                                        dangerouslySetInnerHTML={{
                                            __html: selectedSpeaker.designation,
                                        }}
                                    />
                                    <p
                                        className="mt-2 text-justify"
                                        dangerouslySetInnerHTML={{
                                            __html: `<a href="${selectedSpeaker.linkdinUrl}" target="_blank" rel="noopener noreferrer" class="text-blue-600 underline">${selectedSpeaker.linkdinUrl}</a>`
                                        }}
                                    />

                                    {/* <a href={selectedSpeaker.linkdinUrl.replace(/^.*?:\/\//g, '')} target="_blank" rel="noopener noreferrer" onClick={(e) => {
                                        e.preventDefault()
                                        window.open(selectedSpeaker.linkdinUrl.replace(/^.*?:\/\//g, ''), '_blank')
                                    }}>
                                        <FaLinkedin />
                                    </a> */}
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
