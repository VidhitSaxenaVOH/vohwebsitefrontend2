import Image from 'next/image';
import React from 'react';

const Miscellaneous = ({ miscellaneous, colors }) => {
    // console.log(miscellaneous);
    return (
        <>
            <section className=" self-stretch flex flex-row items-start justify-center pt-0 pb-[51px] box-border max-w-full text-justify text-17xl font-noto-sans lg:pb-[33px] lg:box-border m-auto">
                <div className="w-full flex flex-col items-center justify-center gap-[44px] max-w-full  mt-12 ">
                    {/* ******************* */}
                    {miscellaneous.groupHeading && (
                        <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6">
                            <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto">
                                <div className="flex flex-col items-center justify-center box-border min-w-[175px] max-w-[300px] md:flex-1">
                                    <div
                                        className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                        style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
                                    />
                                </div>
                                <div className="w-auto max-w-[700px] ">
                                    <h3
                                        className="self-stretch relative m-auto text-center w-auto"
                                        // style={{ color: `${colors.primaryColor}` }}
                                        dangerouslySetInnerHTML={{ __html: `${miscellaneous.groupHeading}` }}
                                    />
                                </div>
                                <div className="flex flex-col items-center justify-center box-border min-w-[170px] max-w-[300px] md:flex-1 ">
                                    <div
                                        className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                        style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                    {/* ******************* */}
                    {miscellaneous.description && (
                        <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-4 box-border max-w-full m-auto">
                            <p
                                className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                                dangerouslySetInnerHTML={{
                                    __html: `${miscellaneous.description}`,
                                }}
                            />
                        </div>
                    )}
                    <Image
                        width={1000}
                        height={1000}
                        className="w-full"
                        loading="lazy"
                        alt="Picture of the author"
                        src={miscellaneous.image}
                    />
                </div>
            </section>
        </>
    );
};
export default Miscellaneous;
