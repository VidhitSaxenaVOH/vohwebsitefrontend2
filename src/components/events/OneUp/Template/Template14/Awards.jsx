import React from 'react';

const Awards = ({ awardsData, colors, fontFamily }) => {
    const awards = awardsData.data;

    const removeFontFamily = (htmlString) => {
        if (!htmlString) return "";
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    return (
        <section 
            className="w-full py-4 sm:py-5 md:py-6 lg:py-8"
            style={{ backgroundColor: colors?.sixthColor || '#f5f5dc' }}
        >
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-6 sm:gap-6 md:gap-6 lg:gap-6">
                
                {/* Group Heading */}
                {awardsData.groupHeading && (
                    <div className="relative w-full flex justify-center items-center bg-transparent overflow-hidden">
                        <div className="flex items-center z-10 px-2 sm:px-4">
                            {/* Left line */}
                           

                            <h2
                                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[32px] font-bold text-center leading-tight"
                                style={{ 
                                    fontFamily: "Oswald", 
                                    color: colors.primaryColor 
                                }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(awardsData.groupHeading) }}
                            />

                            {/* Right line */}
                       
                        </div>
                    </div>
                )}

                {/* Description */}
                {awardsData.description && (
                    <div className="w-full sm:w-[90%] md:w-[80%] lg:w-[70%] px-2 sm:px-4">
                        <p
                            className="text-sm sm:text-base md:text-lg leading-relaxed text-center font-semibold"
                            style={{ 
                                color: '#333',
                                fontFamily: fontFamily?.font || 'inherit' 
                            }}
                            dangerouslySetInnerHTML={{ __html: removeFontFamily(awardsData.description) }}
                        />
                    </div>
                )}

                {/* Cards Flex Container */}
                <div className="w-full flex flex-wrap justify-center gap-4 sm:gap-5 md:gap-6 mt-4">
                    {awards.map((item, index) => (
                        <div 
                            key={index} 
                            className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] p-5 sm:p-6 md:p-7 rounded-2xl transition-all duration-300 hover:shadow-lg text-center"
                            style={{ 
                                backgroundColor: colors?.tertiaryColor || '#e8dcc4',
                            }}
                        >
                            {/* Card Heading */}
                            {item.organization && (
                                <h3
                                    className="text-base sm:text-lg md:text-lg font-medium mb-0 leading-normal"
                                    style={{ 
                                        color: colors.primaryColor,
                                        fontFamily: fontFamily?.font || 'inherit'
                                    }}
                                    dangerouslySetInnerHTML={{ __html: removeFontFamily(item.organization) }}
                                />
                            )}
                            
                            {/* Card Description */}
                            {/* {item.categorie && (
                                <p
                                    className="text-sm sm:text-base leading-relaxed"
                                    style={{ 
                                        color: colors.tertiaryColor,
                                        fontFamily: fontFamily?.font || 'inherit'
                                    }}
                                    dangerouslySetInnerHTML={{ __html: removeFontFamily(item.categorie) }}
                                />
                            )} */}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Awards;