import Image from 'next/image';
import React, { useState, useEffect, useRef } from 'react';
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
        <div className=" flex flex-col items-center justify-center pt-0 pb-20 px-5 md:pb-28 h-auto">
            <div className="w-full max-w-[1165px] flex flex-col items-center justify-center gap-12 h-auto mt-12">
                {/* Group Heading */}
                <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6">
                    <div className="w-auto max-w-[700px] ">
                        <h3
                            className="self-stretch relative m-auto text-center w-auto"
                            style={{ color: `${colors.primaryColor}` }}
                            dangerouslySetInnerHTML={{ __html: `${discussionData.groupHeading}` }}
                        />
                    </div>
                </div>
                <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-4 box-border max-w-full m-auto">
                    <p
                        className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                        dangerouslySetInnerHTML={{
                            __html: `${discussionData.description}`,
                        }}
                    />
                </div>
                <div
                    className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 self-stretch shadow-[0px_0px_20px_5px_rgba(171,171,171,0.25)] bg-gainsboro-200 border border-solid border-darkgray-200 bg-[#f8f8f8] pt-2.5 px-10 pb-16 gap-9 text-xl text-dimgray-300 h-auto"
                    style={{
                        borderColor: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                    }}
                >
                    {data.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center justify-center gap-5 min-w-[226px] mt-4 h-auto"
                        >
                            <div className="self-stretch flex items-center justify-center gap-6 h-auto">
                                <div className="flex flex-col items-center justify-center gap-1.5 min-w-[209px] h-auto">
                                    <div className="mt-1 flex-shrink-0">
                                        <Image
                                            src={item.icon}
                                            alt="Icon"
                                            width={1000}
                                            height={1000}
                                            quality={100}
                                            className="text-2xl mr-2 w-8 h-8"
                                        />
                                    </div>

                                    <div className="self-stretch flex items-center justify-center item-center border-2 ">
                                        <p
                                            className="h-auto flex-1 relative leading-7 inline-block z-1 "
                                            ref={(el) => (headingRefs.current[index] = el)}
                                            dangerouslySetInnerHTML={{ __html: item.heading }}

                                        />
                                    </div>
                                    <div className="relative">
                                        <div
                                            className="px-2 self-stretch z-1 h-auto line-clamp-4 overflow-hidden "
                                            ref={(el) => (descriptionRefs.current[index] = el)}
                                            dangerouslySetInnerHTML={{ __html: item.description }}
                                        />
                                        {showReadMore[index] && (
                                            <button
                                                onClick={() => openModal(item)}
                                                className="absolute bottom-0 right-0 text-md px-6 text-blue-600 transition duration-700 rounded-md box-border hover:text-xl bg-[#f8f8f8] underline"
                                            >
                                                Read More
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {index % 3 !== 2 && (
                                    <div className="h-[216px] flex-col items-center justify-center pt-4 hidden lg:flex">
                                        <div className="w-px flex-1 relative z-1 border-2 border-solid" />
                                    </div>
                                )}
                                {index % 2 === 0 && (
                                    <div className="h-[216px] flex-col items-center justify-center pt-4 hidden md:flex lg:hidden">
                                        <div className="w-px flex-1 relative z-1 border-2 border-solid" />
                                    </div>
                                )}
                            </div>
                            {selectedItem === item && (
                                <div
                                    className="rounded-lg fixed inset-0 z-50 flex flex-col items-center justify-center m-auto md:flex-row lg:w-[30%] sm:w-[80%] lg:h-[400px] md:h-[350px] md:w-[60%] gap-4 p-4 overflow-auto"
                                    style={{ background: `${colors.tertiaryColor || '#deeppink'}` }}
                                >
                                    <div className="m-auto">
                                        <div className="self-stretch flex items-center justify-center gap-6 h-auto">
                                            <div className="flex flex-col items-center justify-center gap-1.5 min-w-[209px] h-auto overflow-auto">
                                                <div className="mt-1">
                                                    <Image
                                                        src={item.icon}
                                                        alt="Icon"
                                                        width={1000}
                                                        height={1000}
                                                        quality={100}
                                                        className="text-2xl mr-2 w-8 h-8"
                                                    />
                                                </div>

                                                <div className="self-stretch flex items-center justify-center item-center border-2 ">
                                                    <p
                                                        className="h-auto flex-1 relative leading-7 inline-block z-1 "

                                                        dangerouslySetInnerHTML={{ __html: item.heading }}

                                                    />
                                                </div>
                                                <div className="relative">
                                                    <div
                                                        className="px-2 self-stretch z-1 h-auto"
                                                        dangerouslySetInnerHTML={{ __html: item.description }}
                                                    />
                                                </div>
                                            </div>


                                        </div>
                                    </div>
                                    <button className="absolute top-1 right-1 text-red-500" onClick={closeModal}>
                                        <IoIosCloseCircle
                                            className={`absolute top-0 right-0 sm:m-2 text-red-500 w-5 h-5 flex items-center justify-center mt-16`}
                                        />
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default KeyDiscussionPoints;
