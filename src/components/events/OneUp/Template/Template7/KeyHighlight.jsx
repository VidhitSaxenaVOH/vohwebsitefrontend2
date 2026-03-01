import RichTextEditor from '@/components/events/CkEditor_5';
import React from 'react';
const KeyHighlights = ({ highlightsData, colors, fontFamily }) => {
    const { data } = highlightsData;

    return (
        <>
            <section className="self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[66px] box-border max-w-full text-justify text-17xl text-deeppink-100 font-noto-sans mq450:pb-[43px] mq450:box-border m-auto" style={{backgroundColor: `${colors.tertiaryColor}`}}>
                <div className="flex flex-col items-end justify-start gap-[24px] max-w-full m-auto border-2 border-solid">
                    {/* ******************* */}
                    {highlightsData.groupHeading && (
                       <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent">
                                <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                                    {/* Left sidebar element */}
                                    <div
                                        className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-4 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
                                        style={{ backgroundColor: colors.secondaryColor }}
                                    />

                                    <h1
                                        className="text-xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
                                        style={{
                                            fontFamily: "Cinzel",
                                            color: colors.fourthColor
                                        }}
                                        dangerouslySetInnerHTML={{ __html: highlightsData.groupHeading }}
                                    />
                                </div>
                            </div>
                    )}
                    {/* ******************* */}
                    <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${highlightsData.description}`,
                            }}
                        />
                    </div>
                    <div className="self-stretch grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-1 items-center justify-center gap-[34px] text-center text-xl text-gray-100 mq450:gap-[17px] mq1050:flex-wrap mt-6 mb-[-20px] m-auto">
                        {data.map((image, index) => (
                            <div
                                key={index}
                                className="flex-[0.9613] flex flex-col items-center justify-center py-0 pr-2 pl-0 box-border gap-[26.1px] min-w-[168px] max-w-[207px] mq450:flex-1"
                            >
                                {/* Circular Image Container */}
                                <div
                                    className="w-[163.9px] h-[163.9px] relative rounded-[50%] overflow-hidden"
                                    style={{
                                        background: `${colors.tertiaryColor || '#deeppink'}`,
                                    }}
                                >
                                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xl font-bold text-gray-800">
                                        <RichTextEditor value={image.heading} />
                                    </div>
                                </div>
                                <div key={index} className="min-w-[120px] max-w-[207px] mq450:flex-1 m-auto text-black">
                                    <RichTextEditor value={image.description} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default KeyHighlights;
