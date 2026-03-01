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
                className=" flex flex-row items-center justify-center  box-border max-w-full text-17xl font-noto-sans  lg:box-border "
            >
                <div
                    className="w-[100%] flex flex-col items-center justify-center gap-[44px] max-w-full"
                    onClick={() => showModal && toggleModal()}
                >
                    <div className="self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full">
                        <div className="w-[100%] lg:flex md:flex justify-center items-center lg:h-[500px]  overflow-hidden">
                            <div className="lg:w-[50%] md:w-[50%]  sm:w-[100%]">
                                <Image
                                    width={1000}
                                    height={1000}
                                    className="w-[100%] h-[500px]"
                                    loading="lazy"
                                    alt=""
                                    src={overViewData.data[0]?.image}
                                />
                            </div>
                            <div
                                className="lg:w-[50%] md:w-[50%]  sm:w-[100%] lg:h-[500px] md:h-[500px]"
                                style={{
                                    // color: `${colors.primaryColor}`,
                                    background: `${colors.tertiaryColor}`,
                                }}
                            >
                                <div className="p-8">
                                    <div className="px-2">
                                        <div className="w-auto max-w-[700px] py-6 text-left h-[100px]">
                                            <h3
                                                className="self-stretch relative m-auto w-auto"
                                                dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
                                            />
                                        </div>
                                        <div className="min-h-[250px] overflow-hidden">
                                            {/* <CustomEditor bgColor={colors.tertiaryColor} value={overViewData?.subHeading} /> */}
                                            <p dangerouslySetInnerHTML={{ __html: overViewData.subHeading }} />

                                            {/* </p> */}
                                        </div>
                                    </div>

                                    <div className="bottom-8 flex lg:gap-20 md:gap-10 gap-8 items-center justify-center mt-6">
                                        <button
                                            onClick={toggleModal}
                                            className={`ml-4 text-lg font-normal py-2 px-4 hover:shadow-md rounded-3xl  text-white transition duration-300 border-2 border-solid border-white`}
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
                                            className={` lg:text-lg md:text-md sm:text-sm font-normal py-2 px-4 hover:shadow-md rounded-3xl  text-white transition duration-300  border-2 border-solid border-white`}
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
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {showModal && (
                <div
                    className=" overflow-auto bg-white fixed inset-0 z-50 flex items-center justify-center mx-auto my-auto h-[80vh] w-[90vw] top-24 border-black  border-[1px] border-solid rounded-md hover:shadow-[0px_0px_20px_#222e4c] transition duration-700"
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
