import React from 'react';

const KeyTracks = ({ keyTracksData, colors }) => {
    const items = keyTracksData.data;
    return (
        <>
            {/* [background:linear-gradient(90deg,_#e62177,_#2a3273)] */}
            <section
                className=" self-stretch  overflow-hidden flex flex-col items-center justify-start pt-[38px] px-5 pb-[50px] box-border gap-[51px] max-w-full text-left text-17xl text-white font-poppins w-full mb-8"
                style={{
                    background: `linear-gradient(90deg, ${colors.primaryColor},  ${colors.secondaryColor})`,
                }}
            >
                <div className="w-[1500px] flex flex-row items-center justify-center py-0 pr-1 pl-0 box-border max-w-full">
                    <h2
                        className="m-0 relative text-inherit uppercase font-semibold font-inherit text-4xl"
                        dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
                    />
                </div>
                <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-4 box-border max-w-full m-auto">
                    <p
                        className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                        dangerouslySetInnerHTML={{
                            __html: `${keyTracksData.description}`,
                        }}
                    />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-10 max-w-full w-[80%] m-auto">
                    {items &&
                        items.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-lg shadow-lg p-4 flex flex-col items-center justify-center text-gray-800 font-bold w-full sm:w-full md:w-[calc(50%-1.25rem)] lg:w-[calc(25%-2.5rem)] h-full m-auto"
                            >
                                <div
                                    className="font-noto-sans text-2xl"
                                    dangerouslySetInnerHTML={{ __html: item.number }}
                                />
                                <div className="" dangerouslySetInnerHTML={{ __html: item.notes }} />
                            </div>
                        ))}
                </div>
            </section>
        </>
    );
};

export default KeyTracks;
