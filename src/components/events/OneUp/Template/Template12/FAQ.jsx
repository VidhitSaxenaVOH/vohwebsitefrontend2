import React from 'react';

const FAQ = ({ faq, colors, fontFamily }) => {
    const faqData = faq.data;
    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    return (
        <div>
            <section className="pb-6 w-[100%] flex flex-row items-start justify-center box-border max-w-full text-center text-17xl text-deeppink-100 font-noto-sans m-auto py-6 sm:py-10" style={{ backgroundColor: `${colors.sixthColor}` }}>
                <div className="w-full flex flex-col items-start justify-start gap-[10px] max-w-full mt-0">
                    {/* Header Section */}
                    {faq.groupHeading && (
                        <div className="w-full flex justify-center py-2 sm:py-4 lg:py-8">
                            <div className="inline-flex flex-col items-center text-center">
                                {/* Heading */}
                                <h2
                                    className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold line-clamp-2 sm:line-clamp-none"
                                    style={{
                                        fontFamily: "Oswald",
                                        color: colors.primaryColor,
                                    }}
                                    dangerouslySetInnerHTML={{ __html: faq.groupHeading }}
                                />

                                {/* Underline */}
                                <span
                                    className="mt-2 sm:mt-3 h-[3px] rounded-full transition-all duration-300"
                                    style={{
                                        backgroundColor: colors.secondaryColor,
                                        width: "60%",          // auto-looking width
                                        maxWidth: "140px",     // prevents too long lines
                                    }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center px-2 box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${faq.description}`,
                            }}
                        />
                    </div>

                    {/* FAQ Items with Capsule Design - Using flexbox for center alignment */}
                    <div className="w-full flex flex-wrap justify-center gap-8 max-w-6xl mx-auto px-2">
                        {faqData.map((discussionItem, index) => (
                            <div
                                key={index}
                                className="w-full md:w-[calc(50%-16px)] flex flex-row items-stretch justify-between gap-1"
                            >
                                {/* LEFT CAPSULE (Question) */}
                                <div
                                    className="flex items-center justify-center px-4 py-2 
                   rounded-l-[10px] sm:rounded-l-[20px] rounded-r-none"
                                    style={{
                                        backgroundColor: colors.fourthColor,
                                        minHeight: "100px",
                                        flex: "0 0 35%",   // ⬅ reduced width
                                        boxShadow: "0 4px 20px rgba(0,0,0,0.25)"
                                    }}
                                >
                                    <p
                                        className="text-white text-sm sm:text-base font-semibold text-center lg:text-left"
                                        style={{ fontFamily: fontFamily.font }}
                                        dangerouslySetInnerHTML={{
                                            __html: removeFontFamily(discussionItem.question),
                                        }}
                                    />
                                </div>

                                {/* RIGHT CAPSULE (Answer) */}
                                <div
                                    className="flex items-center justify-center px-4 py-2 
                    rounded-r-[10px] sm:rounded-r-[20px] rounded-l-none"
                                    style={{
                                        backgroundColor: colors.tertiaryColor,
                                        minHeight: "100px",
                                        flex: "0 0 65%",   // ⬅ increased width
                                        boxShadow: "0 4px 20px rgba(0,0,0,0.25)"
                                    }}
                                >
                                    <p
                                        className="text-sm sm:text-base leading-tight text-left font-normal"
                                        style={{ color: colors.fourthColor, fontFamily: fontFamily.font }}
                                        dangerouslySetInnerHTML={{
                                            __html: removeFontFamily(discussionItem.answer),
                                        }}
                                    />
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