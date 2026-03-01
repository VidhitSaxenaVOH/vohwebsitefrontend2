import React from 'react';

const Participate = ({ participate, colors }) => {
    return (
        <>
            <section className="px-4 md:px-24 md:py-11 relative flex flex-col items-center justify-center md:max-w-full">
                <div
                    className="w-full h-full z-[1] mt-12"
                    // style={{ background: `${colors.tertiaryColor}` }}
                />
                <div className="w-auto max-w-[700px] relative inline-block z-[2] shrink-0 ">
                    <h3
                        className="self-stretch  m-auto text-center w-auto mb-12"
                        // style={{ color: `${colors.primaryColor}` }}
                        dangerouslySetInnerHTML={{ __html: `${participate.groupHeading}` }}
                    />
                </div>
                <div className="relative p-2">
                    <p
                        className="m-auto"
                        dangerouslySetInnerHTML={{
                            __html: `${participate.description}`,
                        }}
                    />
                </div>
                {/* ******************* */}
                <div className="self-stretch flex flex-col items-start justify-start gap-[55px] max-w-full  m-auto lg:w-[100%] sm:w-full mt-4">
                    <div className="flex flex-wrap justify-center gap-6 w-[95%] mx-auto z-[2]">
                        {participate.data.map((item, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center justify-center w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
                            >
                                <div
                                    className="w-full h-[25vh] shadow-xl hover:shadow-[0_2px_4px_rgba(0,0,0,0.4),0_7px_13px_-3px_rgba(0,0,0,0.3),inset_0_-3px_0_rgba(0,0,0,0.2)] flex items-center px-4 rounded-tl-[40px] rounded-br-[40px] hover:rounded-tl-[0px] hover:rounded-br-[0px] hover:rounded-tr-[40px] hover:rounded-bl-[40px] transition-all duration-500 ease-in-out transform hover:scale-105 cursor-pointer"
                                    style={{
                                        background:
                                            index % 2 !== 0
                                                ? `linear-gradient(180deg, ${colors.sixthColor}, ${colors.fourthColor})`
                                                : `linear-gradient(90deg, ${colors.fourthColor}, ${colors.sixthColor})`,
                                        animationDelay: `${index * 0.1}s`,
                                        opacity: 0,
                                        animation: 'fadeIn 0.5s ease-out forwards',
                                    }}
                                >
                                    <div className="relative" dangerouslySetInnerHTML={{ __html: `${item.points}` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Participate;
