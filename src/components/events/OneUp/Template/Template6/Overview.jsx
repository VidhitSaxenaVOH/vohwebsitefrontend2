import Image from 'next/image';

function Overview({ overViewData, colors, fontFamily }) {
    const handleScroll = (sectionId, offset) => {
        const section = document.getElementById(sectionId);
        const scrollPosition = section.offsetTop - offset;

        window.scrollTo({
            top: scrollPosition,
            behavior: 'smooth',
        });
    };
    // console.log("overViewData: ", overViewData)
    const registerHandleScroll = () => handleScroll('registration', 70);

    return (
        <>
            <div className="flex flex-col justify-center items-center pt-0 mt-0 pb-[20px] py-6" style={{ backgroundColor: `${colors.sixthColor}` }}>
                {/* Dark background with stars pattern */}
                <div
                    className="w-full relative"
                    style={{
                        backgroundColor: `${colors.sixthColor}`
                    }}
                >
                    {/* Responsive container - Full width on mobile/tablet, 80% on desktop */}
                    <div className="w-full px-4 sm:px-6 md:px-8 lg:w-[80%] lg:px-0 mx-auto py-0 relative z-10">
                        {/* Heading */}
                        <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-6 pb-0 bg-transparent overflow-hidden">
                            {/* Background oversized text - Responsive sizing */}
                            <h1
                                className="absolute text-3xl sm:text-[50px] md:text-[60px] lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.1em] sm:tracking-[0.15em] lg:tracking-[0.15em] whitespace-nowrap text-white hidden sm:block"
                                style={{
                                    fontFamily: "Dancing Script",
                                    WebkitTextStroke: "1px #ffffff",
                                    color: "transparent",
                                }}
                                dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
                            />

                            {/* Center bold title - Responsive sizing */}
                            <h2
                                className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent tracking-wide sm:tracking-wider lg:tracking-wider py-2"
                                style={{
                                    fontFamily: "Dancing Script",
                                    backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                }}
                                dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
                            />
                        </div>

                        {/* Trophy/Award Image - Responsive sizing and spacing */}
                        <div className="flex justify-center mb-0">
                            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-none">
                                {/* Glowing effect behind image */}
                                <div className="absolute inset-0"></div>

                                {/* Image container - Responsive dimensions */}
                                <div className="relative">
                                    <Image
                                        width={1000}
                                        height={1000}
                                        className="w-full h-[100px] sm:h-[250px] md:h-[150px] lg:h-[350px] object-contain"
                                        loading="lazy"
                                        alt="Award Image"
                                        src={overViewData.data[0]?.image}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Description - Responsive text and spacing */}
                        <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-10 max-w-full sm:max-w-2xl md:max-w-3xl lg:max-w-5xl mx-auto px-2 sm:px-4 lg:px-0 lg:mt-2">
                            <div
                                className="text-sm sm:text-base md:text-lg lg:text-xl text-white leading-relaxed"
                                style={{ fontFamily: `${fontFamily.font}` }}
                                dangerouslySetInnerHTML={{ __html: overViewData.description }}
                            />
                        </div>

                        {/* Golden Section Divider - Responsive width */}
                        <div className="flex justify-center px-4 sm:px-6 lg:px-0">
                            <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
                                {/* Single tapered line */}
                                <div className="relative flex items-center">
                                    <div className="w-full relative">
                                        {/* SVG for smooth tapered line */}
                                        <svg
                                            width="100%"
                                            height="3"
                                            viewBox="0 0 400 8"
                                            className="w-full"
                                            preserveAspectRatio="none"
                                        >
                                            <defs>
                                                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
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
                                                fill="url(#goldGradient)"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Overview;