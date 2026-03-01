import React from 'react';
// import { LiaNotesMedicalSolid } from 'react-icons/lia';
import Image from 'next/image';

const Participate = ({ participate, colors }) => {
    return (
        <>
            <section className=" px-4 pt-8 pb-16 md:px-24 md:py-11 relative flex flex-col items-center justify-center md:max-w-full font-noto-sans">
                <div
                    className="w-full h-full absolute !m-[0] top-[0px] right-[0px] bottom-[0px] left-[0px] z-[1] "
                    style={{ background: `${colors.tertiaryColor}` }}
                />
                <div className="w-auto max-w-[700px] relative inline-block z-[2] shrink-0 ">
                    <h3
                        className="self-stretch  m-auto text-center w-auto"
                        // style={{ color: `${colors.primaryColor}` }}
                        dangerouslySetInnerHTML={{ __html: `${participate.groupHeading}` }}
                    />
                </div>
                {/* ******************* */}
                <div className="self-stretch flex flex-col items-start justify-start gap-[55px] max-w-full text-darkslategray-100 m-auto lg:w-[100%] sm:w-full mt-4 text-justify">
                    <h2
                        className="self-stretch relative z-[2] text-2xl font-semibold"
                        dangerouslySetInnerHTML={{ __html: participate.description }}
                    />

                    <div className="lg:ml-10 self-stretch flex flex-wrap sm:flex-row items-center justify-center gap-10 w-[100%] m-auto text-black z-[2] ">
                        {participate.data.map((item, index) => (
                            <div key={index} className={`h-full m-auto ${index % 2 !== 0 ? 'sm:mx-auto' : ''}`}>
                                {/* <div className="flex gap-2 items-center lg:w-[500px] md:w-[600px] border-2 border-solid"> */}
                                <div className="flex gap-2 items-center lg:w-[500px] md:w-[600px] w-[350px]">
                                    <div className="rounded-md p-2 flex items-center justify-center">
                                        <Image
                                            src={item.icon}
                                            alt="Icon"
                                            width={1000}
                                            height={1000}
                                            quality={100}
                                            className="text-2xl w-6 h-6"
                                        />
                                    </div>
                                    <div className="w-full text-start">
                                        <p
                                            className="relative"
                                            dangerouslySetInnerHTML={{ __html: `${item.points}` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                {/* </div>
                </div> */}
            </section>
        </>
    );
};

export default Participate;
