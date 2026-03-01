import React from 'react';
import Image from 'next/image';

const Partners = ({ partnersData, colors, fontFamily }) => {
    // console.log("Partner_Data",partnersData)

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    return (
        <section
            className="w-full self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[0px] box-border max-w-full text-17xl font-noto-sans m-auto"
            // style={{ backgroundColor: `${colors.tertiaryColor || '#f9f9f9'}` }}
            style={{ backgroundColor: `${colors.tertiaryColor}` }}
        >
            <div className="flex flex-col items-center justify-center gap-[12px] w-full max-w-full mt-8">
                {/* ******************* */}
                {partnersData.groupHeading && (
                    <div className="relative w-full flex justify-center items-center py-2 sm:py-4 lg:py-6 bg-transparent">
                        <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                            {/* Left sidebar element */}
                            <div
                                className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-6 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
                                style={{ backgroundColor: colors.secondaryColor }}
                            />

                            <h1
                                className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
                                style={{
                                    fontFamily: "Cinzel",
                                    color: colors.fourthColor
                                }}
                                dangerouslySetInnerHTML={{ __html: partnersData.groupHeading }}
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
                <div className=" w-[90%] m-auto gap-10">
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
    text-center font-bold mt-5 mb-2
    text-base sm:text-lg md:text-xl lg:text-2xl
  "
                                    style={{
                                        color: colors.fifthColor,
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
                                            className="flex flex-row justify-center lg:gap-20 sm:gap-5 w-full "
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