import React, { useState } from 'react';

const FAQ = ({ faq, colors }) => {
    const faqData = faq.data;

    const [showMore, setShowMore] = useState([]);

    const toggleShowMore = (index) => {
        setShowMore((prevState) => {
            const newState = [...prevState];
            newState[index] = !newState[index];
            return newState;
        });
    };

    return (
        <div>
            <section className="w-full flex flex-row items-start justify-center pt-0 px-5 pb-[43px] box-border max-w-full text-left text-17xl text-black font-noto-sans mq800:pb-7 mq800:box-border m-auto">
                <div className="w-[90%] flex flex-col items-start justify-start gap-[1px] max-w-full m-auto">
                    <div className="self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[59px] mq450:pl-5 mq450:box-border mb-4">
                        <h2
                            className="m-0 w-[252px] relative text-inherit uppercase font-semibold font-inherit inline-block mq450:text-3xl mq800:text-10xl text-4xl text-center"
                            dangerouslySetInnerHTML={{ __html: faq.groupHeading }}
                        />
                    </div>
                    <div className="lg:w-full flex flex-col items-start justify-start gap-[26px] max-w-full text-center text-xl font-text-3">
                        {faqData.map((discussionItem, index) => (
                            <div
                                key={index}
                                className="self-stretch flex flex-row flex-wrap items-center justify-center [row-gap:20px] max-w-full text-center text-xl text-white font-text-3 border-2 border-solid border-black rounded-md"
                                style={{
                                    background: `linear-gradient(${index % 2 === 0 ? '180deg' : '60deg'}, ${
                                        colors.primaryColor
                                    }, #022b43)`,
                                }}
                            >
                                <div className="lg:w-[40%] flex items-center justify-center p-2 ">
                                    <div className="font-semibold text-left px-4">
                                        <p dangerouslySetInnerHTML={{ __html: discussionItem.heading }} />
                                    </div>
                                </div>
                                <div className="bg-white flex-1 flex-row box-border min-w-full sm:min-w-[555px] max-w-full z-[1] text-left text-black lg:rounded-r-md sm:rounded-b-md">
                                    <div className="w-full relative pl-4 max-w-full flex flex-col items-end justify-end p-2">
                                        <div
                                            className={`overflow-hidden ${
                                                showMore[index] ? 'max-h-full' : 'max-h-[3.6rem]'
                                            }`}
                                            dangerouslySetInnerHTML={{ __html: discussionItem.subHeading }}
                                        />
                                        <button
                                            className="mt-2 text-red-500 hover:underline text-sm"
                                            onClick={() => toggleShowMore(index)}
                                        >
                                            {showMore[index] ? 'Show Less' : 'Read More'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FAQ;
