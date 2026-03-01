import React, { useState } from 'react';
import Image from 'next/image';
// import CustomEditor from '@/components/events/CkEditor_5';
import Overview1 from './Overview1';
import { IoIosCloseCircle } from 'react-icons/io';

const Overview = ({ overViewData, colors, fontFamily }) => {
    const [showModal, setShowModal] = useState(false);
    const handleScroll = (sectionId, offset) => {
        const section = document.getElementById(sectionId);
        const scrollPosition = section.offsetTop - offset; // Adjust the offset value

        window.scrollTo({
            top: scrollPosition,
            behavior: 'smooth',
        });
    };

    const registerHandleScroll = () => handleScroll('registration', 70);
    // const overviewHandleScroll = () => handleScroll('overview', 50);

    const toggleModal = () => {
        setShowModal(!showModal);
    };

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    console.log("Overview Data: ", overViewData)
    console.log("Font is: ", fontFamily)
    return (
        <>
            <section
                id="overview"
                className="relative overflow-hidden flex flex-row items-center justify-center box-border max-w-full text-17xl font-noto-sans lg:box-border pt-10"
                style={{ backgroundColor: `${colors.tertiaryColor}` }}
                onClick={() => showModal && toggleModal()}
            >
                {/* Background overlay image - responsive positioning */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    {/* Mobile/Tablet: Smaller, centered background */}
                    <div className="lg:hidden absolute top-0 right-0 w-full h-full flex justify-center items-start pt-8">
                        {overViewData.data[0]?.backgroundImage && (
                            <Image
                                src={overViewData.data[0]?.backgroundImage}
                                alt="Background overlay"
                                width={400}
                                height={400}
                                className="opacity-30 object-contain"
                            />
                        )}
                    </div>

                    {/* Desktop/Laptop: Original positioning */}
                    <div className="hidden lg:block">
                        {overViewData.data[0]?.backgroundImage && (
                            <Image
                                src={overViewData.data[0]?.backgroundImage}
                                alt="Background overlay"
                                width={900}
                                height={900}
                                className="absolute top-[-240px] right-6 object-fill"
                            />
                        )}
                    </div>
                </div>

                <div className="w-[100%] flex flex-col items-center justify-center gap-[44px] max-w-full  mb-6">
                    <div className="self-stretch flex flex-col items-center justify-center box-border gap-[12px] max-w-full">

                        {/* Header Section - Responsive */}
                        <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-12 bg-transparent">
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
                                    dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
                                />
                            </div>
                        </div>

                        {/* Content Container - Responsive Layout */}
                        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                            {/* Mobile Layout - Stacked */}
                            <div className="sm:hidden flex flex-col items-center gap-4 py-2">
                                <div className="w-full flex justify-center">
                                    <Image
                                        width={100}
                                        height={100}
                                        className="w-[20%] max-w-[200px]"
                                        loading="lazy"
                                        alt=""
                                        src={overViewData.data[0]?.image}
                                    />
                                </div>

                                <div className="w-full">
                                    <div
                                        className="leading-normal tracking-normal text-base text-center px-2 font-medium"
                                        // style={{ color: colors.secondaryColor || '#000000'}}
                                        // dangerouslySetInnerHTML={{ __html: overViewData.subHeading }}
                                        style={{ fontFamily: fontFamily.font, color: colors.secondaryColor }}
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(overViewData.subHeading) }}

                                    />
                                </div>

                                {/* <div className="flex lg:gap-20 md:gap-10 gap-4 items-center justify-center mt-6 flex-wrap">
                                    <button
                                        onClick={toggleModal}
                                        className={`text-sm font-normal py-2 px-4 hover:shadow-md rounded-xl text-white transition duration-300 border-2 border-solid border-white`}
                                        style={{
                                            background: `linear-gradient(${colors.tertiaryColor},${colors.primaryColor})`,
                                            width: 'fit-content',
                                            height: 'fit-content',
                                            fontFamily: `${fontFamily.font}`,
                                        }}
                                        onMouseEnter={(e) =>
                                            (e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`)
                                        }
                                        onMouseLeave={(e) =>
                                            (e.target.style.background = `linear-gradient(${colors.tertiaryColor},${colors.primaryColor})`)
                                        }
                                    >
                                        View Details
                                    </button>
                                    <button
                                        onClick={registerHandleScroll}
                                        className={`text-sm font-normal py-2 px-4 hover:shadow-md rounded-xl text-white transition duration-300 border-2 border-solid border-white`}
                                        style={{
                                            background: `linear-gradient(180deg,${colors.secondaryColor}, black)`,
                                            width: 'fit-content',
                                            height: 'fit-content',
                                            fontFamily: `${fontFamily.font}`,
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.background = `linear-gradient(${colors.primaryColor}, ${colors.tertiaryColor})`;
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`;
                                        }}
                                        dangerouslySetInnerHTML={{ __html: overViewData.overviewBtn }}
                                    />
                                </div> */}
                            </div>

                            {/* Tablet Layout - Stacked with more space */}
                            <div className="hidden sm:flex lg:hidden flex-col items-center gap-4 py-2">
                                <div className="w-full flex justify-center">
                                    <Image
                                        width={260}
                                        height={260}
                                        className="w-[20%] max-w-[280px]"
                                        loading="lazy"
                                        alt=""
                                        src={overViewData.data[0]?.image}
                                    />
                                </div>

                                <div className="w-full max-w-4xl">
                                    <div
                                        className="leading-normal tracking-normal text-base text-center px-4 font-medium"
                                        // style={{ color: colors.secondaryColor || '#000000' }}
                                        // dangerouslySetInnerHTML={{ __html: overViewData.subHeading }}
                                        style={{ fontFamily: fontFamily.font, color: colors.secondaryColor }}
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(overViewData.subHeading) }}
                                    />
                                </div>

                                {/* <div className="flex lg:gap-20 md:gap-10 gap-6 items-center justify-center mt-6">
                                    <button
                                        onClick={toggleModal}
                                        className={`text-base font-normal py-2 px-4 hover:shadow-md rounded-xl text-white transition duration-300 border-2 border-solid border-white`}
                                        style={{
                                            background: `linear-gradient(${colors.tertiaryColor},${colors.primaryColor})`,
                                            width: 'fit-content',
                                            height: 'fit-content',
                                            fontFamily: `${fontFamily.font}`,
                                        }}
                                        onMouseEnter={(e) =>
                                            (e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`)
                                        }
                                        onMouseLeave={(e) =>
                                            (e.target.style.background = `linear-gradient(${colors.tertiaryColor},${colors.primaryColor})`)
                                        }
                                    >
                                        View Details
                                    </button>
                                    <button
                                        onClick={registerHandleScroll}
                                        className={`text-base font-normal py-2 px-4 hover:shadow-md rounded-xl text-white transition duration-300 border-2 border-solid border-white`}
                                        style={{
                                            background: `linear-gradient(180deg,${colors.secondaryColor}, black)`,
                                            width: 'fit-content',
                                            height: 'fit-content',
                                            fontFamily: `${fontFamily.font}`,
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.background = `linear-gradient(${colors.primaryColor}, ${colors.tertiaryColor})`;
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`;
                                        }}
                                        dangerouslySetInnerHTML={{ __html: overViewData.overviewBtn }}
                                    />
                                </div> */}
                            </div>

                            {/* Desktop/Laptop Layout - Original Design Preserved */}
                            <div className="hidden lg:flex flex-col lg:flex-row items-center gap-1 mt-0">
                                {/* Left image - Original sizing and positioning */}
                                <div className="flex-shrink-0 w-full lg:w-2/5 flex justify-center">
                                    <Image
                                        width={350}
                                        height={350}
                                        className="w-[70%] max-w-lg"
                                        loading="lazy"
                                        alt=""
                                        src={overViewData.data[0]?.image}
                                    />
                                </div>

                                {/* Right text and buttons - Original layout preserved */}
                                <div className="w-full lg:w-3/5 text-center lg:text-justify">
                                    <div
                                        className="leading-normal tracking-normal text-xl mr-20 mb-6 font-medium"
                                        // style={{ color: colors.secondaryColor || '#000000' }}
                                        // dangerouslySetInnerHTML={{ __html: overViewData.subHeading }}
                                        style={{ fontFamily: fontFamily.font, color: colors.secondaryColor }}
                                        dangerouslySetInnerHTML={{ __html: removeFontFamily(overViewData.subHeading) }}
                                    />

                                    {/* <div className="flex lg:gap-8 md:gap-10 gap-8 items-center justify-center lg:justify-start mr-24">
                                        <button
                                            onClick={toggleModal}
                                            className={`text-base font-normal py-2 px-4 hover:shadow-md rounded-xl text-white transition duration-300 border-2 border-solid border-white`}
                                            style={{
                                                background: `linear-gradient(${colors.tertiaryColor},${colors.primaryColor})`,
                                                width: 'fit-content',
                                                height: 'fit-content',
                                                fontFamily: `${fontFamily.font}`,
                                            }}
                                            onMouseEnter={(e) =>
                                                (e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`)
                                            }
                                            onMouseLeave={(e) =>
                                                (e.target.style.background = `linear-gradient(${colors.tertiaryColor},${colors.primaryColor})`)
                                            }
                                        >
                                            View Details
                                        </button>
                                        <button
                                            onClick={registerHandleScroll}
                                            className={`lg:text-base md:text-md sm:text-sm font-normal py-2 px-4 hover:shadow-md rounded-xl text-white transition duration-300 border-2 border-solid border-white`}
                                            style={{
                                                background: `linear-gradient(180deg,${colors.secondaryColor}, black)`,
                                                width: 'fit-content',
                                                height: 'fit-content',
                                                fontFamily: `${fontFamily.font}`,
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.background = `linear-gradient(${colors.primaryColor}, ${colors.tertiaryColor})`;
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`;
                                            }}
                                            dangerouslySetInnerHTML={{ __html: overViewData.overviewBtn }}
                                        />
                                    </div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {showModal && (
                <div
                    className="overflow-auto bg-white fixed inset-0 z-50 flex items-center justify-center mx-auto my-auto h-[80vh] w-[90vw] top-24 border-black border-[1px] border-solid rounded-md hover:shadow-[0px_0px_20px_#222e4c] transition duration-700"
                    style={{ borderColor: `${colors.primaryColor}` }}
                >
                    <div className="rounded-lg max-w-6xl mx-auto h-full w-full px-10">
                        <button
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                            onClick={toggleModal}
                        >
                            <IoIosCloseCircle size={24} />
                        </button>
                        <Overview1 overViewData={overViewData} colors={colors} />
                    </div>
                </div>
            )}
        </>
    );
};
export default Overview;