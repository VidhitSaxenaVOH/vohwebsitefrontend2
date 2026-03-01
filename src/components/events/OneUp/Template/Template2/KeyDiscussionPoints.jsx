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
