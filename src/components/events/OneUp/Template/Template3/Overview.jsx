import React from 'react';
import Image from 'next/image'

const Overview = ({ overViewData, colors }) => {
    return (
        <>
            <section className="self-stretch flex flex-row items-start justify-center pt-0 pb-[51px] pr-5 pl-[21px] box-border max-w-full  text-17xl font-noto-sans lg:pb-[33px] lg:box-border mq750:pb-[21px] mq750:box-border m-auto">
                <div className="w-[1105px] flex flex-col items-end justify-start gap-[44px] max-w-full mq750:gap-[22px]">
                    <div className="self-stretch flex flex-col items-start justify-start pt-0 px-0 pb-[11px] box-border gap-[22px] max-w-full">
                        <div className="self-stretch flex flex-col items-start justify-start gap-[14px] max-w-full">
                            <div className="self-stretch flex flex-row items-start justify-center py-0 pr-[22px] pl-5 box-border max-w-full">
                                <div className="w-[746px] flex flex-row items-start justify-start gap-[15px] max-w-full mq750:flex-wrap">
                                    <h2
                                        className="mt-1 self-stretch relative text-inherit uppercase font-semibold font-inherit text-4xl  m-auto text-center"
                                        style={{ color: `${colors.primaryColor}` }}
                                        dangerouslySetInnerHTML={{ __html: `${overViewData.groupHeading}` }}
                                    />
                                </div>
                            </div>
                            <div
                                className="self-stretch relative text-lg leading-[180.02%] font-semibold text-darkslategray-200 text-justify"
                                dangerouslySetInnerHTML={{ __html: `${overViewData.subHeading}` }}
                            />

                            <div className="w-[1093px] flex flex-row items-start justify-center py-0 px-5 box-border max-w-full text-2xl font-text-3">
                                <div
                                    className="relative leading-[180.02%] font-semibold text-transparent !bg-clip-text [background:linear-gradient(90deg,_#222e4c,_#506cb2)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] mq450:text-lgi mq450:leading-[35px]"
                                    dangerouslySetInnerHTML={{ __html: `${overViewData.heading}` }}
                                />
                            </div>
                        </div>
                        <div
                            className="self-stretch shadow-[0px_0px_20px_#222e4c] rounded-md box-border flex flex-row items-start justify-start pt-[23px] px-[22px] pb-[25px] max-w-full text-base text-darkslategray-200 border-[2px] border-solid border-red-500 border-l-[-200px]"
                            // style={{ borderColor: `${colors.tertiaryColor || '#deeppink'}` }}
                        >
                            {/* <div
                                className="h-[279px] w-[1104px] relative [filter:drop-shadow(0px_0px_20px_#222e4c)] rounded-md box-border hidden max-w-full border-[1px] border-solid "
                                style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
                            /> */}
                            <div className="w-[1049px] relative inline-block shrink-0 max-w-full z-[1]">
                                <ul className="m-0 font-inherit text-inherit pl-[21px] text-justify">
                                    <li
                                        className="leading-[202.6%]"
                                        dangerouslySetInnerHTML={{ __html: `${overViewData.description}` }}
                                    />
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 ">
                        {/* {contentDetails.images.map((imageUrl, index) => ( */}
                        {overViewData.data.map((image, index) => (
                            <Image
                                key={index}
                                className="rounded-lg h-[250px] w-[400px]"
                                loading="lazy"
                                alt=""
                                src={image.image}
                                height={1000}
                                width={1000}
                                // src={imageUrl}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};
export default Overview;
