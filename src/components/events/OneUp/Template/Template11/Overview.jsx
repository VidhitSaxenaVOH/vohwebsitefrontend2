import React, { useState } from 'react';
import Image from 'next/image';
import Overview1 from './Overview1';
import { IoIosCloseCircle } from 'react-icons/io';

const Overview = ({ overViewData, colors, fontFamily }) => {
    const [showModal, setShowModal] = useState(false);

    const hasImage = overViewData.data[0]?.image;

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    

    return (
        <>
            <section
                id="overview"
                className="relative overflow-hidden py-0"
                style={{ backgroundColor: colors?.sixthColor || '#ffffff' }}
            >
                <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-0">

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
                                className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold text-center whitespace-nowrap"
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

                    {/* ============ CONTENT SECTION (IMAGE + DESCRIPTION) ============ */}
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 lg:gap-10">

                        {/* LEFT: IMAGE */}
                        {hasImage && (
                            <div className="flex-shrink-0 flex justify-center">
                                <div className="relative w-[150px] h-[150px] sm:w-[180px] sm:h-[180px] md:w-[200px] md:h-[200px] lg:w-[250px] lg:h-[250px]">
                                    <Image
                                        src={overViewData.data[0]?.image}
                                        alt="Overview Image"
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        )}

                        {/* RIGHT: DESCRIPTION */}
                        <div className="flex-1">
                            <div
                                className="text-sm sm:text-base md:text-lg"
                                style={{ 
                                    color: 'Black',
                                    fontFamily: fontFamily?.font || 'inherit'
                                }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(overViewData.description) }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ MODAL ============ */}
            {/* {showModal && (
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
            )} */}
        </>
    );
};

export default Overview;