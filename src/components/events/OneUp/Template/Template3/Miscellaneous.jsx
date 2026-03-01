import React from 'react';
import Image from 'next/image';

const Miscellaneous = ({ miscellaneous, colors }) => {
    // console.log(miscellaneous);
    return (
        <>
            <section className=" self-stretch flex flex-row items-start justify-center pt-0 pb-[51px] pr-5 pl-[21px] box-border max-w-full text-justify text-17xl font-noto-sans lg:pb-[33px] lg:box-border mq750:pb-[21px] mq750:box-border m-auto">
                <div className="w-full flex flex-col items-end justify-start gap-[44px] max-w-full mq750:gap-[22px] ">
                    {/* ******************* */}
                    <div className="self-stretch flex flex-col items-start justify-start pt-0 px-0 pb-[11px] box-border gap-[22px] max-w-full">
                        <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-start md:justify-center lg:w-full lg:max-w-full lg:flex-wrap ">

                            <div className="w-auto max-w-[700px]">
                                <h3
                                    className="self-stretch relative uppercase font-semibold font-inherit text-4xl m-auto text-center w-auto "
                                    style={{ color: `${colors.primaryColor}` }}
                                    dangerouslySetInnerHTML={{ __html: miscellaneous.groupHeading }}
                                />

                                {/* </h3> */}
                            </div>

                        </div>

                    </div>
                    {/* ******************* */}
                    {miscellaneous.description && ( // Check if description data is not null
                        <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
                            <p
                                dangerouslySetInnerHTML={{
                                    __html: `${miscellaneous.description}`,
                                }}
                            />
                        </div>
                    )}
                    <div className="gap-6 lg:w-[70%] sm:w-full m-auto">
                        <Image width={1000} height={1000} className="rounded-lg w-full" loading="lazy" alt="" src={miscellaneous.image} />
                    </div>
                </div>
            </section>
        </>
    );
};
export default Miscellaneous;
