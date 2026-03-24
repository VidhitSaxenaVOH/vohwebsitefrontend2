import React from 'react';

const Participate = ({ participate, colors, fontFamily }) => {

    const removeFontFamily = (htmlString) => {
        if (!htmlString) return "";
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    return (
        <div className="" style={{ backgroundColor: `${colors.sixthColor}` }}>
            <section className="max-w-7xl mx-auto ">
                <div className="w-full text-center">

                    {/* Group Heading */}
                    {participate.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-10 bg-transparent overflow-hidden">
                            <div className="flex items-center z-10 px-4">
                                <h2
                                    className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold text-center whitespace-nowrap"
                                    style={{ fontFamily: "Oswald", color: `${colors.primaryColor}` }}
                                    dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    {participate.description && (
                        <div className="self-stretch flex flex-row items-center justify-center box-border max-w-5xl mx-auto text-center mb-8">
                            <div
                                className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-center font-normal text-sm sm:text-base md:text-lg"
                                style={{ color: colors.fourthColor || '#333', fontFamily: fontFamily.font }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(participate.description) }}
                            />
                        </div>
                    )}

                    {/* Outer wrapper centers the inner block horizontally */}
                    <div className="flex justify-center w-full mx-auto items-center">
                        <div className="flex flex-wrap justify-center gap-x-6 gap-y-6 md:gap-y-7 max-w-7xl w-full mx-auto">
                            {participate.data.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3 w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                                >
                                    {/* Bullet dot */}
                                    <span
                                        className="mt-2.5 shrink-0 w-2 h-2 rounded-full"
                                        style={{ backgroundColor: colors.tertiaryColor || '#e8dcc4'}}
                                    />

                                    {/* Text */}
                                    <div
                                        className="text-sm sm:text-lg font-medium leading-relaxed tracking-wide text-left"
                                        style={{
                                            color: colors.secondaryColor || '#333',
                                            fontFamily: fontFamily.font || 'inherit',
                                        }}
                                        dangerouslySetInnerHTML={{
                                            __html: removeFontFamily(item.points || ''),
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
};

export default Participate;