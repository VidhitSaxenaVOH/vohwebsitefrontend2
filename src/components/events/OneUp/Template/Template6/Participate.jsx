import React from 'react';
import Image from 'next/image';

const Participate = ({ participate, colors, fontFamily }) => {
    // Determine grid columns for large devices based on data length
    const lgGridCols = participate.data && participate.data.length === 4 
        ? 'lg:grid-cols-4' 
        : 'lg:grid-cols-5';

    return (
        <div className="py-0" style={{backgroundColor: `${colors.sixthColor}`}}>
            <section className="max-w-7xl mx-auto  sm:px-6 lg:px-8 pt-[0px] px-5 pb-[10px]">
                <div className="w-full">
                    {/* Group Heading */}
                    {participate.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-6 sm:py-6 lg:py-6 bg-transparent overflow-hidden z-10">
                                {/* Background oversized text */}
                                <h1
                                    className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-white hidden sm:block"
                                    style={{
                                        fontFamily: "Dancing Script",
                                        WebkitTextStroke: "1px #ffffff",
                                        color: "transparent",
                                    }}
                                    dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
                                />

                                {/* Center bold title */}
                                <h2
                                    className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4"
                                    style={{
                                        fontFamily: "Dancing Script",
                                        backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                    }}
                                    dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
                                />
                            </div>
                    )}

                    {/* Description */}
                    {participate.description && (
                        <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto lg:mb-10">
                            <p
                                className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                                dangerouslySetInnerHTML={{
                                    __html: `${participate.description}`,
                                }}
                                style={{color: `${colors.fifthColor}`}}
                            />
                        </div>
                    )}

                    {/* Icons and Points Grid Display - Horizontal Layout */}
                    <div className="w-full mt-8 max-w-6xl mx-auto">
                        <div className={`grid grid-cols-2 sm:grid-cols-3 ${lgGridCols} gap-2 md:gap-2 lg:gap-1`}>
                            {participate.data.map((item, index) => (
                                <div 
                                    key={item._id || index} 
                                    className="flex flex-col items-center gap-2 p-4"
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
                                            className="w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-24 object-fit"
                                        />
                                    </div>

                                    {/* Points Text */}
                                    <div className="flex-1">
                                        <div
                                            className="text-sm sm:text-base md:text-[20px] leading-tight text-center"
                                            style={{
                                                fontFamily: `Playfair Display`,
                                                color: colors.fourthColor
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

                    <div className="flex justify-center w-full mt-12">
                        <div className="w-full max-w-lg">
                            {/* Single tapered line */}
                            <div className="relative flex items-center">
                                <div className="w-full relative">
                                    <svg
                                        width="100%"
                                        height="3"
                                        viewBox="0 0 400 8"
                                        className="w-full"
                                        preserveAspectRatio="none"
                                    >
                                        <defs>
                                            <linearGradient id="goldGradientReg" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.1" />
                                                <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.6" />
                                                <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
                                                <stop offset="80%" stopColor="#f59e0b" stopOpacity="0.6" />
                                                <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
                                            </linearGradient>
                                        </defs>
                                        <ellipse
                                            cx="200"
                                            cy="4"
                                            rx="200"
                                            ry="4"
                                            fill="url(#goldGradientReg)"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Participate;