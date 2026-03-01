

import React, { useState } from 'react';
import Image from 'next/image'

const KeyDiscussionPoints = ({ discussionData, colors }) => {
    const data = discussionData.data;
    const [selectedDescription, setSelectedDescription] = useState(null);

    const handleReadMore = (description) => {
        setSelectedDescription(description);
    };

    const closeModal = () => {
        setSelectedDescription(null);
    };

    return (
        <div>
            <section
                className="self-stretch flex flex-row items-start justify-center pt-0 pb-[70px] pr-[21px] pl-5 box-border max-w-full text-justify text-17xl text-black font-noto-sans"

            >
                <div className="w-[1165px] flex flex-col items-start justify-start gap-[75px] max-w-full m-auto">
                    <div className="self-stretch flex flex-row items-start justify-center py-0 px-5 box-border max-w-ful">
                        <h2
                            className="m-0 h-[49px] w-[430px] relative text-inherit uppercase font-semibold font-inherit inline-block max-w-full mq450:text-3xl mq800:text-10xl text-4xl mt-4 text-center"
                            dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
                        />
                    </div>

                    <div className="self-stretch items-start justify-start gap-[67px_59px] min-h-[768px] max-w-full text-xl  text-white grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
                        {data.map((item, index) => (
                            <div
                                key={index}
                                className="text-center w-[350px] flex flex-col items-center justify-center pt-[107px] px-6 pb-20 box-border relative gap-[24px] max-w-full"
                            >
                                <div className="flex flex-row items-start justify-start py-0 px-4">
                                    <b
                                        className="h-[27px] relative inline-block z-[1]"
                                        dangerouslySetInnerHTML={{ __html: item.heading }}
                                    />
                                </div>
                                <div className="w-full h-full absolute !m-[0] top-[0px] right-[0px] bottom-[0px] left-[0px]">
                                    <div
                                        className="absolute h-full w-full top-[0px] right-[0px] bottom-[0px] left-[0px] shadow-[0px_0px_21px_5px_rgba(171,_171,_171,_0.25)] rounded-[50%]"
                                        style={{
                                            background: `linear-gradient(180deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                                        }}
                                    />
                                    <Image
                                        width={1000}
                                        height={1000}
                                        className="absolute top-[43px] left-[155px] w-10 h-10 z-[1]"
                                        loading="lazy"
                                        alt=""
                                        src={item.icon}
                                    />
                                </div>
                                <div className="self-stretch h-28 relative text-base inline-block shrink-0 z-[1] text-center">
                                    <p
                                        className="line-clamp-2"
                                        dangerouslySetInnerHTML={{ __html: item.description }}
                                    />
                                    <button
                                        className="mt-2 text-red-500"
                                        onClick={() => handleReadMore(item.description)}
                                    >
                                        Read More
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {selectedDescription && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
                    <div className="bg-white p-8 rounded-lg max-w-lg w-full relative">
                        <button className="absolute top-0 right-0 mt-4 mr-4  text-4xl text-red-700" onClick={closeModal}>
                            &times;
                        </button>
                        <div className="text-black">
                            <p dangerouslySetInnerHTML={{ __html: selectedDescription }} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default KeyDiscussionPoints;
