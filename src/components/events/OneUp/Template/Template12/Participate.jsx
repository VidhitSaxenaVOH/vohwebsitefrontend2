
import React from 'react';
import Image from 'next/image';

const Participate = ({ participate, colors, fontFamily }) => {

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    return (
        <div className="py-2" style={{ backgroundColor: `${colors.sixthColor}` }}>
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="w-full">
                    {/* Group Heading */}
                    {participate.groupHeading && (
                         <div className="w-full flex justify-center py-2 sm:py-4 lg:py-8">
                        <div className="inline-flex flex-col items-center text-center">
                            {/* Heading */}
                            <h2
                                className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold line-clamp-2 sm:line-clamp-none"
                                style={{
                                    fontFamily: "Oswald",
                                    color: colors.primaryColor,
                                }}
                                dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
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
                    <div className="self-stretch flex flex-row items-center justify-center box-border max-w-5xl mx-auto text-center mb-6">
                        <div
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-center font-normal text-sm sm:text-base md:text-lg"
                            style={{ color: colors.fourthColor || '#333', fontFamily: fontFamily.font }}
                            dangerouslySetInnerHTML={{ __html: removeFontFamily(participate.description) }}
                        />
                    </div>

                    {/* Grid Display - Using flexbox for center alignment */}
                    <div className="w-full max-w-7xl mx-auto flex flex-wrap justify-center gap-6 md:gap-8 lg:gap-6">
                        {participate.data.map((item, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center gap-3 w-[calc(50%-12px)] md:w-[calc(25%-24px)]"
                            >
                                {/* Icon */}
                                <div className="flex-shrink-0">
                                    <Image
                                        src={item.icon}
                                        alt={item.points?.replace(/<\/?p>/g, '') || `Icon ${index + 1}`}
                                        loading="lazy"
                                        width={80}
                                        height={80}
                                        quality={100}
                                        className="w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 object-contain"
                                    />
                                </div>

                                {/* Text */}
                                <div className="flex-1">
                                    <div
                                        className="text-base md:text-xl tracking-normal uppercase font-[550] text-center text-black"
                                        style={{
                                            fontFamily: fontFamily.font || 'inherit',
                                            color: colors.primaryColor
                                        }}
                                        dangerouslySetInnerHTML={{
                                            __html: item.points || '',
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

export default Participate;