import React from 'react';
import Image from 'next/image';

const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
    const data = discussionData.data;

    const removeFontFamily = (htmlString) => {
        if (!htmlString) return "";
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    return (
        <div className="py-6 sm:py-8 md:py-10 lg:py-14" style={{ backgroundColor: colors?.sixthColor }}>
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="w-full flex flex-col md:flex-row items-start gap-2 md:gap-4 lg:gap-6">

                    {/* LEFT SIDE - Group Heading */}
                    {discussionData.groupHeading && (
                        <div className="w-full md:w-[35%] lg:w-[30%] shrink-0">
                            <h2
                                className="text-2xl sm:text-3xl md:text-4xl lg:text-[60px] font-bold tracking-wide"
                                style={{
                                    fontFamily: "Oswald",
                                    color: colors.primaryColor,
                                    lineHeight: "1.025"
                                }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(discussionData.groupHeading) }}
                            />
                        </div>
                    )}

                    {/* RIGHT SIDE - Heading & Description */}
                    <div className="w-full md:w-[65%] lg:w-[70%] flex flex-col gap-4">
                        {data.map((item, index) => (
                            <div key={index} className="flex flex-col gap-2">
                                {/* Heading */}
                                {item.heading && (
                                    <h3
                                        className="text-base sm:text-lg md:text-xl font-bold"
                                        style={{
                                            color: colors.secondaryColor,
                                            fontFamily: fontFamily?.font || 'inherit'
                                        }}
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(item.heading) }}
                                    />
                                )}

                                {/* Description */}
                                {item.description && (
                                    <div
                                        className="text-sm sm:text-base md:text-lg leading-relaxed"
                                        style={{
                                            color: '#000000',
                                            fontFamily: fontFamily?.font || 'inherit'
                                        }}
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(item.description) }}
                                    />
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