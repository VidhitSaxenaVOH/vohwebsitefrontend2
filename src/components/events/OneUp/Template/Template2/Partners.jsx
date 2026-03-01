import React from 'react';
import Image from 'next/image';

const Partners = ({ partnersData, colors, fontFamily }) => {
    // console.log("Partner_Data",partnersData)
    return (
        <section className="w-full self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[66px] box-border max-w-full text-17xl font-noto-sans m-auto ">
            <div className="flex flex-col items-center justify-center gap-[24px] w-full max-w-full mt-12">
                {/* ******************* */}
                {partnersData.groupHeading && (
                    <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6">
                        <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto">
                            <div className="flex flex-col items-center justify-center box-border min-w-[175px] max-w-[300px] md:flex-1">
                                <div
                                    className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                    style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
                                />
                            </div>
                            <div className="w-auto max-w-[700px] ">
                                <h3
                                    className="self-stretch relative m-auto text-center w-auto"
                                    // style={{ color: `${colors.primaryColor}` }}
                                    dangerouslySetInnerHTML={{ __html: `${partnersData.groupHeading}` }}
                                />
                            </div>
                            <div className="flex flex-col items-center justify-center box-border min-w-[170px] max-w-[300px] md:flex-1 ">
                                <div
                                    className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                    style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
                                />
                            </div>
                        </div>
                    </div>
                )}
                {/* ******************* */}
                <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-2 box-border max-w-full m-auto">
                    <p
                        className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                        dangerouslySetInnerHTML={{
                            __html: `${partnersData.description}`,
                        }}
                    />
                </div>
                <div className=" w-[90%] m-auto gap-10">
                    {partnersData.partnerTypes.map((partnerType, partnerIndex) => (
                        <div key={partnerType} className=" flex flex-col items-center justify-center m-2 ">
                            {partnersData.data[partnerType] && (
                                <h2
                                    className="text-center font-bold mt-10 mb-5"
                                    style={{
                                        color: `${colors.secondaryColor}`,
                                        fontSize: `${
                                            partnerIndex === 0 ? '35px' : partnerIndex === 1 ? '30px' : '25px'
                                        }`,

                                        fontFamily: `${fontFamily.font}`,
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
                                                                        : `http://${
                                                                              partnersData.data[partnerType][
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
