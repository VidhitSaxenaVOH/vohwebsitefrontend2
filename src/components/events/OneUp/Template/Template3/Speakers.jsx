import React, { useEffect, useRef, useState } from 'react';
import { FaEye } from 'react-icons/fa';
import Image from 'next/image'

import { FaLinkedin } from 'react-icons/fa6';
import { IoIosCloseCircle } from 'react-icons/io';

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
    return (
        <>
            <section className="self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[82.6px] box-border max-w-full text-justify text-17xl text-deeppink-100 font-noto-sans lg:pb-[54px] lg:box-border mq750:pb-[35px] mq750:box-border">
                <div className="w-[1124px] flex flex-col items-start justify-start gap-[82px] max-w-full shrink-0 lg:gap-[41px] mq750:gap-[20px]">
                    <div className="flex flex-col items-start justify-start gap-[10px] max-w-full  m-auto">
                        <div className="mb-16 self-stretch flex flex-row items-start justify-center py-0 pr-[22px] pl-5 box-border max-w-full">
                            <div className="w-[800px] flex flex-row items-start justify-start gap-[15px] max-w-full mq750:flex-wrap">
                                <h2
                                    className="mt-1 relative text-inherit font-semibold font-inherit text-4xl uppercase m-auto"
                                    dangerouslySetInnerHTML={{ __html: speakersData.groupHeading }}
                                />
                            </div>
                        </div>
                        <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 items-end justify-center gap-20 m-auto">
                            {speakers.map((speaker, idx) => (
                                <div
                                    key={idx}
                                    className="rounded-md h-[280px] w-[260px] flex justify-center items-center mt-16 m-auto"
                                    style={{
                                        background: `linear-gradient(180deg, ${colors.primaryColor},  ${colors.secondaryColor})`,
                                    }}
                                >
                                    <div className="flex ">
                                        <div className="w-[200px] h-60 mb-64">
                                            {/* Image area */}
                                            <Image
                                                width={1000}
                                                height={1000}
                                                src={speaker.image}
                                                alt={speaker.alt}
                                                className="w-full h-full object-cover rounded-md "
                                            />
                                            <div>
                                                <h1
                                                    className="text-xl font-bold text-center mt-4 text-white"
                                                    dangerouslySetInnerHTML={{ __html: `${speaker.name}` }}
                                                />

                                                {/* <p className="text-gray-600 text-center mt-6">Lorem ipsum dolor sit amet.</p> */}
                                                <div className="flex items-center justify-center gap-10 mt-6">
                                                    <FaLinkedin className="text-2xl text-white" />
                                                    <FaEye
                                                        className="text-2xl text-white"
                                                        onClick={() => handleViewDetails(speaker)}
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
                                        src={selectedSpeaker.image}
                                        alt={selectedSpeaker.alt}
                                        className="w-full h-48 md:h-64 lg:h-full object-cover rounded-lg"
                                    />
                                </div>

                                {/* Text section (below image on small screens, right on larger screens) */}
                                <div className="mt-4 md:mt-0 w-full md:w-[60%] lg:w-[70%] bg-white p-4 rounded-md hover:shadow-lg transition duration-500 ease-in-out text-center">
                                    <h2 className="text-2xl font-bold">{selectedSpeaker.name}</h2>
                                    <p
                                        className="mt-2 text-justify"
                                        dangerouslySetInnerHTML={{ __html: selectedSpeaker.description }}
                                    />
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
