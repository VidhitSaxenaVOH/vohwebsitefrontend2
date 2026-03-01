import Image from 'next/image';
import React from 'react';


const Participate = ({ participate, colors }) => {

    return (
        <>
            <section
                className=" flex flex-row flex-wrap items-start justify-start pt-24 px-1 pb-16 gap-10 max-w-full"
                style={{ background: colors.tertiaryColor }}
            >
                <div className="hidden h-96 w-full max-w-full" />
                <div className="w-1500 flex flex-col items-start justify-start pt-1 px-0 pb-0 box-border min-w-full lg:min-w-[533px] lg:w-[533px] md:w-full">
                    <div
                        className="flex flex-row items-start justify-end py-6 px-10 box-border min-h-[219px] max-w-full z-1 rounded-tl-none rounded-tr-xl rounded-br-xl rounded-bl-none"
                        style={{
                            background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                        }}
                    >
                        <h1
                            className="m-0 w-full max-w-[calc(100%-0px)] relative lg:text-6xl md:text-6xl sm:text-4xl font-medium mt-6 shrink-0 text-center text-white"
                            dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
                        />
                    </div>
                </div>
                <div
                    className="relative p-2"
                    dangerouslySetInnerHTML={{ __html: participate.description }}
                />
                <div className="flex flex-col items-center justify-center min-w-full lg:min-w-[752px] lg:w-[90%] lg:ml-24 ">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center justify-center py-0 px-1 box-border w-full">
                        {participate.data.map((item, index) => (
                            <div key={index} className={`h-full m-auto ${index % 2 !== 0 ? 'sm:mx-auto' : ''}`}>
                                <div className="flex items-center lg:w-[600px] md:w-[400px] w-[350px]">
                                    <div
                                        className="rounded-md p-2 flex items-center justify-center"
                                    > 
                                        <Image
                                            src={item.icon}
                                            alt="Icon"
                                            width={1000}
                                            height={1000}
                                            quality={100}
                                            className="text-2xl w-6 h-6"
                                        />
                                    </div>
                                    <div className="w-[85%]">
                                        <div
                                            className="relative"
                                            dangerouslySetInnerHTML={{ __html: `${item.points}` }}
                                        />
                                    </div>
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
