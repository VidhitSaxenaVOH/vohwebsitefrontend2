import { React, useEffect, useRef } from "react";
import Link from "next/link";

const Registration = ({ registerData, colors, fontFamily }) => {
    const registration = registerData.data;
    const headingRefs = useRef([]);

    useEffect(() => {
        const updateRefsHeight = (refs) => {
            if (refs.current.length > 0) {
                const maxHeight = Math.max(
                    ...refs.current.map((ref) => ref.clientHeight)
                );
                refs.current.forEach((ref) => {
                    if (ref) ref.style.height = `${maxHeight}px`;
                });
            }
        };
        updateRefsHeight(headingRefs);
    }, [registration]);

    // Determine the grid layout based on number of cards
    const getGridLayout = () => {
        if (registration.length === 1) {
            return "grid-cols-1";
        } else if (registration.length === 2) {
            return "grid-cols-1 sm:grid-cols-2";
        } else {
            return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
        }
    };

    // Determine max width based on number of cards
    const getMaxWidth = () => {
        if (registration.length === 1) {
            return "max-w-lg";
        } else if (registration.length === 2) {
            return "max-w-3xl";
        } else {
            return "max-w-5xl";
        }
    };

    return (
        <div id="registration" className="relative">
            <section
                className="relative overflow-hidden pb-4 sm:pb-6 lg:pb-6 p-6"
                style={{ backgroundColor: `${colors.sixthColor || "#EDDEBA"}` }}
            >
                <div className="max-w-7xl mx-auto">
                    {/* Header Section */}
                    <div className="text-center">
                        {registerData.groupHeading && (
                            <div className="relative w-full flex justify-center items-center py-2 sm:py-4 lg:py-6 bg-transparent overflow-hidden z-10">
                                {/* Background oversized text */}
                                <h1
                                    className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-white hidden sm:block"
                                    style={{
                                        fontFamily: "Dancing Script",
                                        WebkitTextStroke: "1px #ffffff",
                                        color: "transparent",
                                    }}
                                    dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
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
                                    dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
                                />
                            </div>
                        )}

                        {/* Description */}
                        <div className="text-center mb-6 sm:mb-8 lg:mb-12 px-4">
                            <p
                                className="text-lg text-gray-600 leading-relaxed font-medium max-w-3xl mx-auto"
                                dangerouslySetInnerHTML={{ __html: registerData.description }}
                            />
                        </div>
                    </div>

                    {/* Registration Cards Container */}
                    <div
                        className={`mt-4 sm:mt-6 lg:mt-8 grid gap-6 sm:gap-8 lg:gap-12 ${getGridLayout()} ${getMaxWidth()} mx-auto px-8 sm:px-6 lg:px-0 justify-center mb-24`}
                    >
                        {registration.map((item, index) => (
                            <div
                                key={index}
                                className="group rounded-lg p-4 sm:p-6 lg:p-10 transition duration-300 transform hover:scale-105 bg-transparent text-gray-800 hover:text-white"
                                style={{
                                    boxShadow: `0 6px 20px rgba(${colors.fourthColor
                                        ? colors.fourthColor
                                            .replace("#", "")
                                            .match(/.{2}/g)
                                            .map((x) => parseInt(x, 16))
                                            .join(", ")
                                        : "164, 94, 95"
                                        }, 0.7)`,
                                }}
                                ref={(el) => (headingRefs.current[index] = el)}
                            >
                                <div className="flex flex-col justify-between h-full">
                                    {/* Registration Type */}
                                    <h3
                                        className="text-lg sm:text-xl lg:text-2xl font-bold text-center mb-2 sm:mb-3 min-h-[70px] line-clamp-2 flex items-center justify-center transition-all duration-300 bg-clip-text text-transparent group-hover:text-[#110024] group-hover:bg-none"
                                        style={{
                                            fontFamily: fontFamily.font,
                                            backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                                            WebkitBackgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                        }}
                                        dangerouslySetInnerHTML={{
                                            __html: item.registrationType,
                                        }}
                                    />

                                    {/* Registration Fee */}
                                    {item.registrationFee && (
                                        <div className="flex items-center justify-center mb-10">
                                            {/* Rupee Symbol */}
                                            <span
                                                className="text-xl sm:text-2xl lg:text-3xl font-bold mr-1 transition-all duration-300 bg-clip-text text-transparent group-hover:text-[#110024] group-hover:bg-none"
                                                style={{
                                                    fontFamily: fontFamily.font,
                                                    backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                                                    WebkitBackgroundClip: "text",
                                                    WebkitTextFillColor: "transparent",
                                                }}
                                            >
                                                ₹
                                            </span>

                                            {/* Registration Fee */}
                                            <p
                                                className="text-xl sm:text-2xl lg:text-3xl font-bold m-0 transition-all duration-300 bg-clip-text text-transparent group-hover:text-[#110024] group-hover:bg-none"
                                                style={{
                                                    fontFamily: fontFamily.font,
                                                    backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                                                    WebkitBackgroundClip: "text",
                                                    WebkitTextFillColor: "transparent",
                                                }}
                                                dangerouslySetInnerHTML={{
                                                    __html: item.registrationFee,
                                                }}
                                            />
                                        </div>
                                    )}

                                    {/* Features */}
                                    {item.features && (
                                        <div className="mb-4 sm:mb-5 lg:mb-8 space-y-1">
                                            {item.features.map((feature, i) => (
                                                <div
                                                    key={i}
                                                    className={`flex items-start gap-2 sm:gap-3 ${!feature.available ? "opacity-60" : ""
                                                        }`}
                                                >
                                                    <span className="mt-0.5 text-sm sm:text-base lg:text-lg">
                                                        {feature.available ? "✓" : "✕"}
                                                    </span>
                                                    <span
                                                        className={`text-[12px] sm:text-base lg:text-md leading-relaxed ${!feature.available ? "line-through" : ""
                                                            }`}
                                                    >
                                                        {feature.text}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Comments and Description */}
                                    <div className="space-y-2 flex-1 mb-6">
                                        {item.comments && (
                                            <p
                                                className="text-white group-hover:text-[#fff] text-center leading-relaxed text-base transition-all duration-300"
                                                dangerouslySetInnerHTML={{ __html: item.comments }}
                                            />
                                        )}
                                        {item.description && (
                                            <p
                                                className="text-white group-hover:text-[#fff] text-center text-sm leading-relaxed transition-all duration-300"
                                                dangerouslySetInnerHTML={{
                                                    __html: item.description,
                                                }}
                                            />
                                        )}
                                    </div>

                                    {/* Button */}
                                    {item.saveMySeat && (
                                        <div className="text-center mb-2">
                                            <Link href={item.registrationLink} target="_blank">
                                                <button
                                                    className="inline-block rounded-full px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 lg:py-3 text-xs sm:text-sm font-bold transition duration-300 hover:scale-105 hover:shadow-md text-black"
                                                    style={{
                                                        backgroundColor: `${colors.fourthColor || "#A45E5F"
                                                            }`,
                                                        color: `${colors.sixthColor || "#EDDEBA"}`,
                                                        // color: `${colors.tertiaryColor || "#EDDEBA"}`,
                                                    }}
                                                    dangerouslySetInnerHTML={{
                                                        __html: `${item.saveMySeat}`,
                                                    }}
                                                />
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-center w-full">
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

export default Registration;
