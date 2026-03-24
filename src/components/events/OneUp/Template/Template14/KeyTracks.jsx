import React from 'react';

const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
    const items = keyTracksData.data;

    return (
        <>
            <section className=" py-4  overflow-hidden flex flex-col items-center justify-start w-full my-0" style={{ backgroundColor: `${colors.sixthColor}` }}>
                <div>
                    {/* Header Section */}
                    {keyTracksData.groupHeading && (
                        <div className="relative w-full flex justify-center items-centerpy-4 sm:py-5 md:py-6 lg:py-8 bg-transparent overflow-hidden">
                            <div className="flex items-center z-10 px-4">
                               

                                <h2
                                    className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold text-center whitespace-nowrap"
                                    style={{ fontFamily: "Oswald", color: `${colors.primaryColor}` }}
                                    dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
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
                <div className="max-w-6xl mx-auto px-2 sm:px-0 mt-2">
                    <div className="flex flex-wrap justify-center gap-4 sm:gap-8 lg:gap-12">
                        {items &&
                            items.map((item, index) => (
                                <button key={index} className="relative group">
                                    {/* Bottom Shadow Layer */}
                                    <div
                                        className="absolute inset-0 rounded-[14px] translate-y-2 -translate-x-1 w-[170px] sm:w-[270px] lg:w-[350px] h-[90px] sm:h-[80px] lg:h-[90px]"
                                        style={{ backgroundColor: colors.tertiaryColor }}
                                    />

                                    {/* Top Button Layer */}
                                    <div
                                        className="relative rounded-[14px] flex items-center justify-center px-3 text-center overflow-hidden w-[170px] sm:w-[270px] lg:w-[350px] h-[90px] sm:h-[80px] lg:h-[90px]"
                                        style={{ backgroundColor: colors.primaryColor }}
                                    >
                                        <span
                                            className="text-white font-medium text-sm sm:text-base lg:text-lg leading-tight"
                                            style={{ fontFamily: fontFamily.font }}
                                            dangerouslySetInnerHTML={{ __html: item.notes || item.number }}
                                        />
                                    </div>
                                </button>
                            ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default KeyTracks;