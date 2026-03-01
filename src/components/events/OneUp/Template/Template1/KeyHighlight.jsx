import RichTextEditor from '@/components/ReUsables/RichTextEditor';
import React from 'react';

const KeyHighlights = ({ highlightsData, colors }) => {
    const { data, groupHeading } = highlightsData;

    return (
        <>
            <section className="self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[66px] box-border max-w-full text-justify text-17xl text-deeppink-100 font-noto-sans  m-auto ">
                <div className="flex flex-col items-end justify-start gap-[24px] max-w-full m-auto  lg:w-[70%] md:w-[90%]">
                    <div className="self-stretch flex flex-row items-start justify-end py-0 pr-[26.9px] pl-[33px] box-border max-w-full text-center">
                        <div className="flex-1 flex flex-row flex-wrap items-start justify-start gap-[26px] max-w-full">
                            <div className="flex-1 flex flex-col items-start justify-start py-0 pr-[7px] pl-0 box-border min-w-[187px] m-auto">
                                <h2
                                    className="self-stretch relative text-inherit uppercase font-semibold font-inherit text-4xl ml-2 mt-1"
                                    style={{ color: `${colors.primaryColor || '#deeppink'}` }}
                                    dangerouslySetInnerHTML={{ __html: groupHeading }}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-4 box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${highlightsData.description}`,
                            }}
                        />
                    </div>
                    <div className="self-stretch grid lg:grid-cols-4 md:grid-cols-3 items-center justify-center gap-[34px] text-center text-xl text-gray-100 mt-6 mb-[-20px] py-4">
                        {data.map((image, index) => (
                            <div
                                key={index}
                                className=" flex flex-col items-center justify-center box-border w-[70%] m-auto"
                            >
                                {/* Circular Image Container */}
                                <div
                                    className="w-[163.9px] h-[163.9px] relative rounded-[50%] overflow-hidden"
                                    style={{ background: `${colors.tertiaryColor || '#deeppink'}` }}
                                >
                                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xl font-bold text-gray-800">
                                        <RichTextEditor value={image.heading} />
                                    </div>
                                </div>
                                <div key={index} className="min-w-[120px] max-w-[207px] m-auto text-black">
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
