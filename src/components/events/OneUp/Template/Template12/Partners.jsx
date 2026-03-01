import React from 'react';
import Image from 'next/image';

const Partners = ({ partnersData, colors, fontFamily }) => {
    // console.log("Partner_Data",partnersData)

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    return (
        <section
            className="w-full self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[6px] box-border max-w-full text-17xl font-noto-sans m-auto"
            // style={{ backgroundColor: `${colors.tertiaryColor || '#f9f9f9'}` }}
            style={{ backgroundColor: `${colors.sixthColor}` }}
        >
            <div className="flex flex-col items-center justify-center gap-[2px] w-full max-w-full mt-4 sm:mt-6">
                {/* ******************* */}
                {partnersData.groupHeading && (
                    <div className="w-full flex justify-center py-2 sm:py-4 lg:py-6">
                        <div className="inline-flex flex-col items-center text-center">
                            {/* Heading */}
                            <h2
                                className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold"
                                style={{
                                    fontFamily: "Oswald",
                                    color: colors.primaryColor,
                                }}
                                dangerouslySetInnerHTML={{ __html: partnersData.groupHeading }}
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
                {/* ******************* */}
                {/* <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-2 box-border max-w-full m-auto">
                    <p
                        className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                        dangerouslySetInnerHTML={{
                            __html: `${partnersData.description}`,
                        }}
                    />
                </div> */}
                <div className=" w-[90%] m-auto gap-4 sm:gap-10">
                    {partnersData.partnerTypes.map((partnerType, partnerIndex) => (
                        <div key={partnerType} className=" flex flex-col items-center justify-center m-2 mt-0">
                            {partnersData.data[partnerType] && (
                                // <h2
                                //     className="text-center font-bold mt-5 mb-0"
                                //     style={{
                                //         color: `${colors.fifthColor}`,
                                //         fontSize: `${partnerIndex === 0 ? '20px' : partnerIndex === 1 ? '20px' : '25px'
                                //             }`,

                                //         fontFamily: `${fontFamily.font}`,
                                //     }}
                                // >
                                //     {partnerType}
                                // </h2>
                                <h2
                                    className="
    text-center font-bold  mt-0 sm:mt-0 mb-0
    text-base sm:text-lg md:text-xl lg:text-2xl
  "
                                    style={{
                                        color: colors.sixthColor,
                                        fontFamily: fontFamily.font,
                                    }}
                                >
                                    {partnerType}
                                </h2>

                            )}
                            {partnersData.data[partnerType] &&
                                partnersData.data[partnerType].map((partner, index) =>
                                    partner.image && index % (partnerIndex + 2) === 0 ? (
                                        <div
                                            key={index}
                                            className="flex flex-row justify-center gap-3 sm:gap-5 lg:gap-20  w-full "
                                        >
                                            {[...Array(partnerIndex + 2)].map((_, subIndex) =>
                                                partnersData.data[partnerType][index + subIndex] &&
                                                    partnersData.data[partnerType][index + subIndex].image ? (
                                                    <div
                                                        key={index + subIndex}
                                                        className="m-2 flex items-center justify-center"
                                                    >
                                                        {partnersData.data[partnerType][index + subIndex].link ? (
                                                            <a
                                                                href={
                                                                    partnersData.data[partnerType][
                                                                        index + subIndex
                                                                    ].link.startsWith('http://') ||
                                                                        partnersData.data[partnerType][
                                                                            index + subIndex
                                                                        ].link.startsWith('https://')
                                                                        ? partnersData.data[partnerType][
                                                                            index + subIndex
                                                                        ].link
                                                                        : `http://${partnersData.data[partnerType][
                                                                            index + subIndex
                                                                        ].link
                                                                        }`
                                                                }
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                            >
                                                                <Image
                                                                    className="cursor-pointer"
                                                                    src={
                                                                        partnersData.data[partnerType][index + subIndex]
                                                                            .image
                                                                    }
                                                                    alt={
                                                                        partnersData.data[partnerType][index + subIndex]
                                                                            .partnerType
                                                                    }
                                                                    width={
                                                                        (15 *
                                                                            partnersData.data[partnerType][
                                                                                index + subIndex
                                                                            ].imageSize) /
                                                                        (partnerIndex + 5)
                                                                    }
                                                                    height={
                                                                        (15 *
                                                                            partnersData.data[partnerType][
                                                                                index + subIndex
                                                                            ].imageSize) /
                                                                        (partnerIndex + 5)
                                                                    }
                                                                />
                                                            </a>
                                                        ) : (
                                                            <Image
                                                                src={
                                                                    partnersData.data[partnerType][index + subIndex]
                                                                        .image
                                                                }
                                                                alt={
                                                                    partnersData.data[partnerType][index + subIndex]
                                                                        .partnerType
                                                                }
                                                                width={
                                                                    (15 *
                                                                        partnersData.data[partnerType][index + subIndex]
                                                                            .imageSize) /
                                                                    (partnerIndex + 5)
                                                                }
                                                                height={
                                                                    (15 *
                                                                        partnersData.data[partnerType][index + subIndex]
                                                                            .imageSize) /
                                                                    (partnerIndex + 5)
                                                                }
                                                            />
                                                        )}
                                                    </div>
                                                ) : null,
                                            )}
                                        </div>
                                    ) : null,
                                )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Partners;