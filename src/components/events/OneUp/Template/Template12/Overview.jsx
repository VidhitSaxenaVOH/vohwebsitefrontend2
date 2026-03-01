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
                <div className="w-full max-w-6xl mx-auto px-4 pb-2 sm:pb-6 sm:px-6 lg:px-8 flex flex-col gap-0">

                    {/* ============ HEADING ============ */}
                    <div className="w-full flex justify-center py-2 sm:py-4 lg:py-8">
                        <div className="inline-flex flex-col items-center text-center">
                            {/* Heading */}
                            <h2
                                className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold line-clamp-2 sm:line-clamp-none"
                                style={{
                                    fontFamily: "Oswald",
                                    color: colors.primaryColor,
                                }}
                                dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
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


                    {/* ============ CONTENT SECTION (IMAGE + DESCRIPTION) ============ */}
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-8 lg:gap-10">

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
                                    // color: 'Black',
                                    color: colors.primaryColor,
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