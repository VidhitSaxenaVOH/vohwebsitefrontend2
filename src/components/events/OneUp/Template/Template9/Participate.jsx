import React from 'react';
import Image from 'next/image';

const Participate = ({ participate, colors, fontFamily }) => {

    const removeFontFamily = (htmlString) => {
  return htmlString.replace(/font-family:[^;"]*;?/gi, "");
};

    // console.log("Participate: ", participate)
    return (
        <div className="py-0" style={{backgroundColor: `${colors.tertiaryColor}`}}>
            <section className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
                <div className="w-full">
                    {/* Group Heading */}
                    {participate.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-2 sm:py-4 lg:py-6 bg-transparent">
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
                                    dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    {/* {participate.description && (
                        <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto lg:mb-10">
                            <p
                                className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                                dangerouslySetInnerHTML={{
                                    __html: `${participate.description}`,
                                }}
                            />
                        </div>
                    )} */}

                    {/* Icons and Points Grid Display - Vertical Layout */}
                    <div className="w-full mt-2 sm:mt-4 md:mt-6 lg:mt-8 px-4 justify-center">
                        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 lg:gap-0 space-y-0 sm:space-x-2 md:sapce-y-0">
                            {participate.data.map((item, index) => (
                                <div 
                                    key={item._id || index} 
                                    className="flex flex-col items-center gap-0 p-0"
                                >
                                    {/* Icon */}
                                    <div className="flex-shrink-0">
                                        <Image
                                            src={item.icon}
                                            alt={`Icon ${index + 1}`}
                                            loading="lazy"
                                            width={100}
                                            height={100}
                                            quality={100}
                                            className="w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 object-contain"
                                        />
                                    </div>

                                    {/* Points Text */}
                                    <div className="flex-1 -mt-3">
                                        <div
                                            className="text-sm sm:text-base md:text-lg font-semibold leading-normal text-center"
                                            style={{
                                                fontFamily: fontFamily.font,
                                                color: colors.secondaryColor || '#000000',
                                            }}
                                            dangerouslySetInnerHTML={{
                                                __html: item.points,
                                            }}
                                        />
                                    </div>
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