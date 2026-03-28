import Image from 'next/image';
import React, { useState } from 'react';

const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
    const data = discussionData.data;

    // Track which popup is open
    const [openPopup, setOpenPopup] = useState(null);

    const handleOpenPopup = (index) => {
        setOpenPopup(index);
    };

    const handleClosePopup = () => {
        setOpenPopup(null);
    };

    return (
        <div
            className="flex flex-col items-center justify-center pt-0 pb-0 px-5 md:pb-10 h-auto"
            style={{ backgroundColor: `${colors.sixthColor}` }}
        >
            <div className="w-full flex flex-col items-center justify-center h-auto mt-0 sm:mt-10">

                {/* Group Heading */}
                <div className="relative w-full flex justify-center items-center py-6 sm:py-8 lg:py-4 bg-transparent overflow-hidden mb-8 sm:mb-12">
                    <h1
                        className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.005em] whitespace-nowrap text-white py-2 hidden sm:block"
                        style={{
                            fontFamily: "Dancing Script",
                            WebkitTextStroke: "1px #ffffff",
                            color: "transparent",
                        }}
                        dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
                    />

                    <h2
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4 tracking-wider"
                        style={{
                            fontFamily: "Dancing Script",
                            backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                        dangerouslySetInnerHTML={{ __html: discussionData.groupHeading }}
                    />
                </div>

                {/* Cards Container */}
                <div
                    className="
                        grid grid-cols-2 gap-6
                        md:flex md:flex-wrap md:justify-center
                        max-w-6xl mx-auto mb-20
                    "
                >
                    {data.map((item, index) => (
                        <div
                            key={index}
                            className="
                                flex flex-col items-center justify-center
                                w-full
                                md:w-[calc(50%-22px)]
                                lg:w-[calc(25%-18px)]
                            "
                        >
                            {/* Card */}
                            <div
                                className="
                                    w-full
                                    h-[12vh] md:h-[15vh] lg:h-[25vh]
                                    shadow-xl
                                    hover:shadow-[0_2px_4px_rgba(0,0,0,0.4),0_7px_13px_-3px_rgba(0,0,0,0.3),inset_0_-3px_0_rgba(0,0,0,0.2)]
                                    flex items-center justify-center px-4
                                    rounded-tl-[40px] rounded-br-[40px]
                                    hover:rounded-tl-[0px] hover:rounded-br-[0px]
                                    hover:rounded-tr-[40px] hover:rounded-bl-[40px]
                                    transition-all duration-500 ease-in-out
                                    transform hover:scale-105
                                    cursor-pointer
                                "
                                style={{
                                    background:
                                        index % 2 !== 0
                                            ? `linear-gradient(180deg, ${colors.tertiaryColor}, ${colors.fourthColor})`
                                            : `linear-gradient(90deg, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                                    animationDelay: `${index * 0.1}s`,
                                    opacity: 0,
                                    animation: 'fadeIn 0.5s ease-out forwards',
                                }}
                                onClick={() => handleOpenPopup(index)}
                            >
                                <div className="flex flex-col justify-center items-center">
                                    <div className="px-2 sm:px-6">
                                        <p
                                            className="text-center text-xs sm:text-sm md:text-base lg:text-lg text-white font-semibold"
                                            dangerouslySetInnerHTML={{ __html: item.heading }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Golden Divider */}
                <div className="flex justify-center w-full pt-2 sm:pt-3">
                    <div className="w-full max-w-lg">
                        <svg width="100%" height="3" viewBox="0 0 400 8" preserveAspectRatio="none">
                            <defs>
                                <linearGradient id="goldGradientSchedule" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.1" />
                                    <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.6" />
                                    <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
                                    <stop offset="80%" stopColor="#f59e0b" stopOpacity="0.6" />
                                    <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
                                </linearGradient>
                            </defs>
                            <ellipse cx="200" cy="4" rx="200" ry="4" fill="url(#goldGradientSchedule)" />
                        </svg>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default KeyDiscussionPoints;
