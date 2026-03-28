import React from "react";
import Image from "next/image";

const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
    const items = keyTracksData.data;

    const handleScroll = (sectionId, offset) => {
        const section = document.getElementById(sectionId);
        const scrollPosition = section.offsetTop - offset;

        window.scrollTo({
            top: scrollPosition,
            behavior: "smooth",
        });
    };

    const registerHandleScroll = () => handleScroll("registration", 70);

    return (
        <section
            className="w-full py-8 sm:py-10 lg:py-12"
            style={{ backgroundColor: colors.sixthColor }}
        >
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="text-center mb-8 lg:mb-10">
                    <h2
                        className="
                            text-3xl
                            sm:text-3xl
                            md:text-4xl
                            lg:text-[50px]
                            font-bold
                            mb-3
                        "
                        style={{
                            fontFamily: "Alumni Sans SC",
                            color: colors.primaryColor,
                        }}
                        dangerouslySetInnerHTML={{
                            __html: keyTracksData.groupHeading,
                        }}
                    />

                    <div className="flex justify-center">
                        <Image
                            src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1770703752444%3A0.013417219728037999.png"
                            alt="Divider"
                            width={330}
                            height={12}
                            className="w-[200px] lg:w-[330px] object-contain"
                        />
                    </div>
                </div>

                {/* Optional Description */}
                {keyTracksData.description && (
                    <p
                        className="text-center max-w-4xl mx-auto mb-8 text-white"
                        dangerouslySetInnerHTML={{
                            __html: keyTracksData.description,
                        }}
                    />
                )}

                {/* Tiles - FLEX layout */}
                <div
                    className="
                        flex
                        flex-wrap
                        justify-center
                        gap-6
                        max-w-6xl
                        mx-auto
                    "
                >
                    {items?.map((item, index) => (
                        <div
                            key={index}
                            className="
                                w-full
                                mx-8 sm:mx-0
                                sm:w-[calc(50%-12px)]
                                lg:w-[calc(33.333%-16px)]
                                h-[80px]
                                sm:h-[80px]
                                rounded-none
                                px-4
                                flex
                                items-center
                                justify-center
                                text-center
                            "
                            style={{
                                background:
                                    colors.tertiaryColor,
                                // boxShadow:
                                //     "0 10px 30px rgba(217, 119, 6, 0.25), inset 0 1px 3px rgba(255, 255, 255, 0.2)",
                            }}
                        >
                            <span
                                className="text-sm sm:text-base font-semibold leading-snug"
                                style={{ fontFamily: fontFamily.font, color: colors.primaryColor }}
                                dangerouslySetInnerHTML={{
                                    __html:
                                        item.notes ||
                                        item.title ||
                                        item.name ||
                                        item.text,
                                }}
                            />
                        </div>
                    ))}
                </div>

                {/* CTA */}
                {/* <div className="text-center mt-10">
                    <button
                        className="
                            bg-white
                            px-8
                            py-2
                            rounded-full
                            font-semibold
                            hover:bg-gray-100
                            transition-all
                            duration-300
                            hover:scale-105
                        "
                        style={{
                            color: colors.tertiaryColor,
                            boxShadow:
                                "0 15px 35px rgba(255, 255, 255, 0.3)",
                        }}
                        onClick={registerHandleScroll}
                    >
                        NOMINATE NOW
                    </button>
                </div> */}
            </div>
        </section>
    );
};

export default KeyTracks;
