import React from 'react';
import Image from 'next/image';

const Participate = ({ participate, colors, fontFamily }) => {
    return (
        <div className="py-16" style={{backgroundColor: `${colors.tertiaryColor}`}}>
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="w-full">
                    {/* Group Heading */}
                    {participate.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
                            {/* Background oversized text */}
                            <h1
                                className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
                                style={{
                                    fontFamily: "Playfair Display",
                                    WebkitTextStroke: "1px #000000",
                                    color: "transparent",
                                }}
                                dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
                            />

                            {/* Center bold blue title */}
                            <div className="flex items-center z-10 px-4">
                                {/* Left line */}
                                <div className="relative mr-2 sm:mr-3">
                                    <div
                                        className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                        style={{
                                            height: "4px",
                                            clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
                                            backgroundColor: `${colors.secondaryColor}`
                                        }}
                                    ></div>
                                </div>

                                <h2
                                    className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold text-[#012CDB] text-center whitespace-nowrap"
                                    style={{ fontFamily: "Playfair Display" }}
                                    dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
                                />

                                {/* Right line */}
                                <div className="relative ml-2 sm:ml-3">
                                    <div
                                        className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                        style={{
                                            height: "4px",
                                            clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
                                            backgroundColor: `${colors.secondaryColor}`
                                        }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto lg:mb-10">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${participate.description}`,
                            }}
                        />
                    </div>

                    {/* Full Screen Icons Display */}
                    {/* <div className="w-full min-h-screen flex flex-wrap items-center justify-center gap-4 md:gap-6 lg:gap-8">
                        {participate.data.map((item, index) => (
                            <div key={index} className="relative w-full h-screen max-w-lg">
                                <Image
                                    src={item.icon}
                                    alt={`Icon ${index + 1}`}
                                    fill
                                    quality={100}
                                    className="object-contain"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                            </div>
                        ))}
                    </div> */}
                    <div className="w-full flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
                        {participate.data.map((item, index) => (
                            <div key={index} className="flex flex-col items-center">
                                <Image
                                    src={item.icon}
                                    alt={`Icon ${index + 1}`}
                                    loading="lazy"
                                    width={1200}
                                    height={1200}
                                    quality={100}
                                    className="w-20 h-20 md:w-24 md:h-24 lg:w-96 lg:h-96 xl:w-full xl:h-full"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Participate;