import React, { useEffect, useRef } from 'react';

const FAQ = ({ faq, colors }) => {
    const faqData = faq.data;

    const questionRef = useRef([]);

    useEffect(() => {
        if (questionRef.current.length > 0) {
            const maxHeadingHeight = Math.max(...questionRef.current.map((ref) => ref.clientHeight));
            questionRef.current.forEach((ref) => {
                if (ref) ref.style.height = `${maxHeadingHeight}px`;
            });
        }
    }, [faqData]);

    return (
        <div>
            <section className=" flex flex-col items-center justify-center p-5 max-w-full  font-noto-sans">
                <div className="w-full flex flex-col items-center justify-start gap-5 mt-16 border">
                    {/* ******************* */}
                    <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6">
                        <div className="w-auto max-w-[700px] ">
                            <h3
                                className="self-stretch relative m-auto text-center w-auto"
                                dangerouslySetInnerHTML={{ __html: `${faq.groupHeading}` }}
                            />
                        </div>
                    </div>
                    <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-4 box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${faq.description}`,
                            }}
                        />
                    </div>
                    {/* ******************* */}
                    <div className="flex flex-col items-center py-8 lg:w-[70%] sm:w-full md:w-[80%]">
                        {faqData.map((discussionItem, index) => (
                            <div key={index} className="flex flex-col sm:flex-row items-center bg-white shadow-md rounded-lg p-4 w-full my-4 transition-transform transform hover:scale-105">
                                <div
                                    className="flex-shrink-0 py-4 px-6 rounded-lg sm:rounded-l-lg text-white text-2xl font-bold mb-4 sm:mb-0"
                                    style={{
                                        backgroundColor: index % 2 === 0 ? colors.secondaryColor : colors.primaryColor,
                                    }}
                                >
                                    {String(index + 1).padStart(2, '0')}
                                </div>
                                <div className="ml-0 sm:ml-4">
                                    <div className="mb-2" dangerouslySetInnerHTML={{ __html: discussionItem.question }} />
                                    <div dangerouslySetInnerHTML={{ __html: discussionItem.answer }} />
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
