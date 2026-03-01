import React from 'react';

const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
    const items = keyTracksData.data;

    return (
        <>
            <section className=" py-4  overflow-hidden flex flex-col items-center justify-start w-full my-0" style={{ backgroundColor: `${colors.sixthColor}` }}>
                <div>
                    {/* Header Section */}
                    {keyTracksData.groupHeading && (
                        <div className="w-full flex justify-center py-2 sm:py-4 lg:py-8">
                            <div className="inline-flex flex-col items-center text-center">
                                {/* Heading */}
                                <h2
                                    className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold line-clamp-2 sm:line-clamp-none"
                                    style={{
                                        fontFamily: "Oswald",
                                        color: colors.primaryColor,
                                    }}
                                    dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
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
                </div>

                {/* Description Section */}
                {keyTracksData.description && (
                    <div className="w-full flex justify-center items-center mb-8 sm:mb-10 lg:mb-12 px-4 sm:px-6 lg:px-8">
                        <div className="max-w-4xl">
                            <p
                                className="text-gray-800 font-medium text-center text-sm sm:text-base lg:text-lg leading-relaxed"
                                dangerouslySetInnerHTML={{
                                    __html: keyTracksData.description,
                                }}
                            />
                        </div>
                    </div>
                )}

                {/* Key Tracks Button Grid - Using flexbox for center alignment */}
                <div className="max-w-6xl mx-auto px-4 sm:px-0 mt-6">
                    <div className="flex flex-wrap justify-center gap-6 sm:gap-8 lg:gap-12">
                        {items &&
                            items.map((item, index) => (
                                <div key={index} className="relative">
                                    {/* Bottom Shadow Layer */}
                                    <div
                                        className="absolute inset-0 rounded-[14px] translate-y-2 -translate-x-1
                       w-[300px] sm:w-[300px] lg:w-[350px]
                       h-[100px]"
                                        style={{ backgroundColor: colors.secondaryColor }}
                                    />

                                    {/* Top Card */}
                                    <div
                                        className="relative rounded-[14px] 
                       p-4 sm:p-5
                       text-left
                       w-[300px] sm:w-[300px] lg:w-[350px]
                       h-[100px]
                       overflow-hidden"
                                        style={{ backgroundColor: colors.tertiaryColor }}
                                    >
                                        <p
                                            className="text-[13px] sm:text-sm lg:text-[15px]
                         leading-relaxed
                         text-gray-900"
                                            style={{ fontFamily: fontFamily.font }}
                                            dangerouslySetInnerHTML={{
                                                __html: item.notes || item.number,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>


            </section>
        </>
    );
};

export default KeyTracks;