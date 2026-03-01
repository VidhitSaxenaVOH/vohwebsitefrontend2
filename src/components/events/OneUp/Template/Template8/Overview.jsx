import React, { useState } from 'react';
import Image from 'next/image';
import Overview1 from './Overview1';
import { IoIosCloseCircle } from 'react-icons/io';

const Overview = ({ overViewData, colors, fontFamily }) => {
    const [showModal, setShowModal] = useState(false);

    const hasImage = overViewData.data[0]?.image;
    const hasSubHeading = overViewData.data[0]?.subHeading;

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };



    return (
        <>
            <section
                id="overview"
                className="relative overflow-hidden py-5 lg:py-8"
                style={{ backgroundColor: colors?.tertiaryColor || '#ffffff' }}
            >
                <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-0">

                    {/* ============ HEADING ============ */}
                    <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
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
                                className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-medium text-center whitespace-nowrap"
                                style={{ fontFamily: "Abril Fatface", color: `${colors.primaryColor}` }}
                                dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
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

                    {/* ============ TOP SECTION (IMAGE + SUBHEADING) ============ */}
                    {(hasImage || hasSubHeading) && (
                        <div className="flex flex-row lg:flex-row items-center lg:items-center gap-0 max-w-2xl mx-auto">

                            {/* LEFT: IMAGE */}
                            {hasImage && (
                                <div className="w-[50%] flex justify-center lg:justify-start">
                                    <div className="relative w-[130px] h-[130px] sm:w-[200px] sm:h-[200px] lg:w-[230px] lg:h-[230px]">
                                        <Image
                                            src={overViewData.data[0]?.image}
                                            alt="Overview Image"
                                            fill
                                            className="object-cover rounded-md"
                                        />
                                    </div>
                                </div>
                            )}

                            {/* RIGHT: SUBHEADING */}
                            {overViewData?.subHeading && (
                                <div className="flex-1 text-left lg:text-left">
                                    <h3
                                        className="text-sm sm:text-base md:text-lg font-normal leading-snug"
                                        style={{
                                            fontFamily: fontFamily?.font || 'inherit',
                                            // color: colors.primaryColor
                                        }}
                                        // dangerouslySetInnerHTML={{
                                        //     __html: overViewData.subHeading
                                        // }}
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(overViewData.subHeading) }}
                                    />
                                </div>
                            )}

                        </div>
                    )}

                    {/* ============ BOTTOM SECTION — DESCRIPTION FULL WIDTH ============ */}
                    <div className="w-full mt-4">
                        <div
                            className="text-sm sm:text-base md:text-lg leading-tight text-justify"
                            style={{ color: '#333' }}
                            dangerouslySetInnerHTML={{ __html: overViewData.description }}
                        />
                    </div>
                </div>
            </section>

            {/* ============ MODAL ============ */}
            {showModal && (
                <div
                    className="overflow-auto bg-white fixed inset-0 z-50 flex items-center justify-center h-[80vh] w-[90vw] top-24 border-2 rounded-md"
                    style={{ borderColor: colors.primaryColor }}
                >
                    <div className="rounded-lg max-w-6xl mx-auto h-full w-full px-4 sm:px-6 lg:px-10">
                        <button
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-10"
                            onClick={() => setShowModal(false)}
                        >
                            <IoIosCloseCircle size={28} />
                        </button>

                        <Overview1 overViewData={overViewData} colors={colors} />
                    </div>
                </div>
            )}
        </>
    );
};

export default Overview;
