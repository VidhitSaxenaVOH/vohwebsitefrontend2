"use client";

import Image from "next/image";
import React from "react";

const FAQ = ({ faq, colors, fontFamily }) => {
    const faqData = faq.data || [];

     const handleScroll = (sectionId, offset) => {
        const section = document.getElementById(sectionId);
        if (section) {
            const scrollPosition = section.offsetTop - offset;
            window.scrollTo({
                top: scrollPosition,
                behavior: 'smooth',
            });
        }
    };

    const registerHandleScroll = () => handleScroll('registration', 70);

    return (
        <div
            className="w-full py-8 sm:py-10 lg:py-12"
            style={{ backgroundColor: colors.sixthColor }}
        >
            {/* ===== Heading ===== */}
            <div className="text-center mb-6 lg:mb-8">
                <h2
                    className="text-3xl sm:text-3xl md:text-4xl lg:text-[50px] font-bold mb-3"
                    style={{
                        fontFamily: "Alumni Sans SC",
                        color: colors.primaryColor,
                    }}
                    dangerouslySetInnerHTML={{ __html: faq.groupHeading }}
                />
                <div className="flex justify-center">
                    <Image
                        src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1770703752444%3A0.013417219728037999.png"
                        alt="Divider"
                        width={330}
                        height={12}
                        className="object-contain w-[200px] lg:w-[330px]"
                    />
                </div>
            </div>

            {/* ===== Description ===== */}
            {faq.description && (
                <div className="max-w-5xl mx-auto mb-10 px-4">
                    <p
                        className="text-center text-sm sm:text-base md:text-lg font-semibold"
                        style={{
                            fontFamily: fontFamily.font,
                            color: colors.primaryColor,
                        }}
                        dangerouslySetInnerHTML={{ __html: faq.description }}
                    />
                </div>
            )}

            {/* ===== Cards (FLEX GRID) ===== */}
            <div
                className="
          flex
          flex-wrap
          justify-center
          gap-4
          sm:gap-6
          max-w-6xl
          mx-auto
          px-2
        "
            >
                {faqData.map((item, index) => (
                    <div
                        key={index}
                        className="
               w-[40%]        /* mobile → 2 cards */
  sm:w-[48%]     /* small tablets → 2 cards */
  md:w-[48%]     /* medium screens → 2 cards */
  lg:w-[23%]  
              flex
            "
                    >
                        <div
                            className="
                w-full
                
                border
                border-[#d6bfa6]
                flex
                flex-col
              "
              style={{background : colors.fourthColor}}
                        >
                            {/* Top golden strip */}
                            <div
                                className="h-3 w-full"
                                style={{ backgroundColor: colors.tertiaryColor }}
                            />

                            {/* Content */}
                            <div className="flex flex-col justify-center p-4 text-center gap-3">
                                {/* Question */}
                                <p
                                    className="text-sm sm:text-base md:text-lg font-bold leading-snug"
                                    style={{
                                        fontFamily: fontFamily.font,
                                        color: colors.primaryColor,
                                    }}
                                    dangerouslySetInnerHTML={{ __html: item.question }}
                                />

                                {/* Answer */}
                                <p
                                    className="text-xs sm:text-sm md:text-base leading-snug"
                                    style={{
                                        fontFamily: fontFamily.font,
                                        color: colors.primaryColor,
                                        opacity: 0.85,
                                    }}
                                    dangerouslySetInnerHTML={{ __html: item.answer }}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* ===== CTA ===== */}
            <div className="flex justify-center mt-12">
                <button
                    className="
            px-10
            py-3
            rounded-full
            text-sm
            sm:text-base
            font-semibold
            transition-all
            hover:opacity-90
            hover:scale-105
          "
                    style={{
                        backgroundColor: colors.tertiaryColor,
                        color: colors.primaryColor,
                        fontFamily: fontFamily.font,
                    }}
                    onClick={registerHandleScroll}
                >
                    NOMINATE NOW
                </button>
            </div>
        </div>
    );
};

export default FAQ;
