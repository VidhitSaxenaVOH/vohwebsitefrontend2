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

                <div className="w-[100%] flex flex-col items-center justify-center gap-[44px] max-w-full">
                    <div className="self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full">
                        
                        {/* Header Section - Responsive */}
                        <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
                            {/* Background oversized text */}
                            <h1
                                className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
                                style={{
                                    fontFamily: "Playfair Display",
                                    WebkitTextStroke: "1px #000000",
                                    color: "transparent",
                                }}
                                dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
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

                        {/* Content Container - Responsive Layout */}
                        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            
                            {/* Mobile Layout - Stacked */}
                            <div className="sm:hidden flex flex-col items-center gap-6 py-6">
                                <div className="w-full flex justify-center">
                                    <Image
                                        width={300}
                                        height={300}
                                        className="w-[70%] max-w-[300px]"
                                        loading="lazy"
                                        alt=""
                                        src={overViewData.data[0]?.image}
                                    />
                                </div>
                                
                                <div className="w-full">
                                    <div 
                                        className="leading-relaxed text-base text-justify px-2"
                                        style={{ color: `${colors.secondaryColor || '#666'}` }}
                                        dangerouslySetInnerHTML={{ __html: overViewData.subHeading }}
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
                            <div className="hidden sm:flex lg:hidden flex-col items-center gap-8 py-8">
                                <div className="w-full flex justify-center">
                                    <Image
                                        width={320}
                                        height={320}
                                        className="w-[50%] max-w-[320px]"
                                        loading="lazy"
                                        alt=""
                                        src={overViewData.data[0]?.image}
                                    />
                                </div>
                                
                                <div className="w-full max-w-4xl">
                                    <div 
                                        className="leading-relaxed text-lg text-justify px-4"
                                        style={{ color: `#000000` }}
                                        dangerouslySetInnerHTML={{ __html: overViewData.subHeading }}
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
                            <div className="hidden lg:flex flex-col lg:flex-row items-center gap-2 mt-0">
                                {/* Left image - Original sizing and positioning */}
                                <div className="flex-shrink-0 w-full lg:w-2/5 flex justify-center">
                                    <Image
                                        width={350}
                                        height={350}
                                        className="w-[60%] max-w-lg"
                                        loading="lazy"
                                        alt=""
                                        src={overViewData.data[0]?.image}
                                    />
                                </div>
                                
                                {/* Right text and buttons - Original layout preserved */}
                                <div className="w-full lg:w-3/5 text-center lg:text-justify">
                                    <div 
                                        className="leading-tight text-lg mr-20 mb-6"
                                        style={{ color: `grey-800` }}
                                        dangerouslySetInnerHTML={{ __html: overViewData.subHeading }}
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