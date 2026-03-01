import { React, useEffect, useRef } from 'react';
import Link from 'next/link';

const Registration = ({ registerData, colors, fontFamily }) => {
    const registration = registerData.data;

    const headingRefs = useRef([]);
    useEffect(() => {
        const updateRefsHeight = (refs) => {
            if (refs.current.length > 0) {
                const maxHeight = Math.max(...refs.current.map((ref) => ref.clientHeight));
                refs.current.forEach((ref) => {
                    if (ref) ref.style.height = `${maxHeight}px`;
                });
            }
        };

        updateRefsHeight(headingRefs);
    }, [registration]);

    return (
        <div id="registration">
            <section className=" pb-6 self-stretch flex flex-row items-start justify-center px-5 box-border max-w-full text-left">
                <div className="w-[100%] flex flex-col items-start justify-start gap-[23.1px] max-w-full mt-16 ">
                    {/* ******************* */}
                    <div className="w-auto m-auto max-w-[700px] ">
                        <h3
                            className="self-stretch relative text-center w-auto"
                            // style={{ color: `${colors.primaryColor}` }}
                            dangerouslySetInnerHTML={{ __html: registerData.groupHeading }}
                        />
                    </div>
                    {/* ******************* */}
                    <div className="self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${registerData.description}`,
                            }}
                        />
                    </div>
                    {/* <div className="grid grid-cols-1 sm:grid-cols-3 lg:w-[70%] justify-center align-center gap-5 mt-5 m-auto"> */}
                    <div className="flex flex-wrap justify-center items-center lg:w-[90%]  align-center gap-10 mt-5 m-auto">
                        {registration.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white lg:w-[25%] md:w-[45%] w-[90%] rounded-lg p-4 shadow-[rgba(50,50,93,0.25)_0px_2px_5px_-1px,rgba(0,0,0,0.3)_0px_1px_3px_-1px] text-center hover:shadow-2xl transition duration-300 "
                            >
                                <div
                                    className=" flex flex-col justify-between"
                                    ref={(el) => (headingRefs.current[index] = el)}
                                >
                                    <div className="min-h-[70px] line-clamp-2">
                                        <h2
                                            className="mb-8"
                                            dangerouslySetInnerHTML={{
                                                __html: `${item.registrationType}`,
                                            }}
                                        />
                                    </div>
                                    {item.registrationFee && (
                                        <p
                                            className="mt-4 min-h-[2rem] text-2xl" style={{ fontFamily: `${fontFamily.font}` }}
                                            dangerouslySetInnerHTML={{
                                                __html: `${item.registrationFee}`,
                                            }}
                                        />
                                    )}

                                    <p
                                        className="mt-4 min-h-[2rem]"
                                        dangerouslySetInnerHTML={{ __html: `${item.comments}` }}
                                    />
                                    <p
                                        className="mt-4 min-h-[2rem]"
                                        dangerouslySetInnerHTML={{
                                            __html: `${item.description}`,
                                        }}
                                    />
                                </div>
                                {item.saveMySeat && (
                                    <Link href={item.registrationLink} target="_blank">
                                        <button
                                            className="text-md w-[80%] mt-16 mb-6 px-4 py-2 text-white hover:text-black transition duration-700 bg-[transparent] self-stretch hover:shadow-[0px_4px_4px_rgba(0,_0,_0,_0.25)] rounded-md  box-border font-text-3 hover:bg-white"
                                            style={{
                                                background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                                                width: 'fit-content',
                                                height: 'fit-content',
                                            }}
                                            onMouseEnter={(e) =>
                                                (e.target.style.background = `linear-gradient(180deg,${colors.primaryColor},${colors.tertiaryColor})`)
                                            }
                                            onMouseLeave={(e) =>
                                                (e.target.style.background = `linear-gradient(${colors.primaryColor}, ${colors.secondaryColor})`)
                                            }
                                            dangerouslySetInnerHTML={{
                                                __html: `${item.saveMySeat}`,
                                            }}
                                        />
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Registration;
