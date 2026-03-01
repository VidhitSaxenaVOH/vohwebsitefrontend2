import React, { useState } from 'react';
import { IoAddOutline } from 'react-icons/io5';
import { IoRemoveOutline } from 'react-icons/io5';

const FAQ = ({ faq, colors, fontFamily }) => {
    const faqData = faq.data;

    const [openSectionId, setOpenSectionId] = useState(null);

    const toggleDescription = (sectionId) => {
        // Check if the clicked section is already open
        setOpenSectionId((prevOpenSectionId) => (prevOpenSectionId === sectionId ? null : sectionId));
    };
    return (
        <div>
            <section className=" pb-6 w-[100%] flex flex-row items-start justify-center box-border max-w-full text-center text-17xl text-deeppink-100 font-noto-sans m-auto " style={{backgroundColor: `${colors.tertiaryColor}`}}>
                <div className="w-full flex flex-col items-start justify-start gap-[27px] max-w-full mt-12">
                    {/* ******************* */}
                    {faq.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent">
                                <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                                    {/* Left sidebar element */}
                                    <div
                                        className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-4 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
                                        style={{ backgroundColor: colors.secondaryColor }}
                                    />

                                    <h1
                                        className="text-xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
                                        style={{
                                            fontFamily: "Cinzel",
                                            color: colors.fourthColor
                                        }}
                                        dangerouslySetInnerHTML={{ __html: faq.groupHeading }}
                                    />
                                </div>
                            </div>
                    )}
                    {/* ******************* */}
                    <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center px-2 box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${faq.description}`,
                            }}
                        />
                    </div>
                    {faqData.map((discussionItem, index) => (
                        <div
                            key={index}
                            className="lg:w-[80%] sm:w-full px-6 self-stretch flex flex-col items-center justify-center gap-[12px] max-w-full text-left text-xl text-neutral-600 m-auto "
                        >
                            <div
                                onClick={() => toggleDescription(index)}
                                className="cursor-pointer self-stretch rounded-3xs flex flex-col items-start justify-start pt-[19px] pb-[29px] pr-[43.1px] pl-[66px] box-border gap-[7px] max-w-full rounded-md transition duration-700 hover:shadow-[0px_4px_4px_rgba(0,_0,_0,_0.25)]"
                                style={{ background: `${colors.tertiaryColor || '#deeppink'}` }}
                            >
                                <div
                                    className="w-[992px] h-[205px] relative rounded-3xs hidden max-w-full"
                                    style={{
                                        background: `${colors.tertiaryColor || '#deeppink'}`,
                                    }}
                                />
                                <div className="self-stretch flex flex-row items-start justify-start py-0 pr-0 pl-px box-border max-w-full mt-2">
                                    <div className="flex-1 flex flex-row items-start justify-between max-w-full gap-[20px]">
                                        <div>
                                            <p
                                                dangerouslySetInnerHTML={{
                                                    __html: discussionItem.question,
                                                }}
                                            />
                                        </div>

                                        <div className="flex flex-col items-center justify-center text-3xl">
                                            <button>
                                                {openSectionId === index ? <IoRemoveOutline /> : <IoAddOutline />}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                {openSectionId === index && (
                                    <div className="w-[802px] relative leading-[30px] inline-block max-w-full z-[1]">
                                        <p
                                            className="m-0"
                                            dangerouslySetInnerHTML={{
                                                __html: discussionItem.answer,
                                            }}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default FAQ;
