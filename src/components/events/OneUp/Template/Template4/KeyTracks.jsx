import React from 'react';

const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
    const items = keyTracksData.data;
    return (
        <>
            <section
                className="self-stretch  overflow-hidden flex flex-col items-center justify-start pt-[38px] px-5 pb-[50px] box-border gap-[51px] max-w-full text-left text-17xl text-white font-poppins w-full"
                style={{
                    background: `linear-gradient(90deg, ${colors.primaryColor},  ${colors.secondaryColor})`,
                }}
            >
                {/* ******************* */}
                <div className="w-auto max-w-[700px] ">
                    <h3
                        className="self-stretch relative m-auto text-center w-auto"
                        // style={{ color: `${colors.primaryColor}` }}
                        dangerouslySetInnerHTML={{ __html: `${keyTracksData.groupHeading}` }}
                    />
                </div>
                {/* ******************* */}

                {keyTracksData.description && ( // Check if description data is not null
                    <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
                        <p
                            dangerouslySetInnerHTML={{
                                __html: `${keyTracksData.description}`,
                            }}
                        />
                    </div>
                )}
                {/* <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 place-items-center gap-[60px] max-w-full text-5xl font-noto-sans p-8 mr-4"> */}
                <div className="flex flex-wrap justify-center gap-6 w-[80%] mx-auto">
                    {items &&
                        items.map((item, index) => (
                            <div key={index} className="flex flex-col items-center justify-center w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] transition-transform duration-300 ease-in-out hover:-translate-y-2">
                                <div className="w-full shadow-lg flex flex-wrap justify-center h-[40vh]" style={{
                                    background: index % 2 !== 0 ? `linear-gradient(90deg, ${colors.sixthColor}, ${colors.fourthColor})` : `linear-gradient(180deg, ${colors.sixthColor}, ${colors.fourthColor})`,
                                }}>
                                    <div className="p-6">
                                        {/* <div className="text-white text-5xl font-bold mt-4">{(index + 1).toString().padStart(2, '0')}</div> */}
                                        <div
                                            className="text-white text-5xl mt-4" style={{ fontFamily: `${fontFamily.font}` }}
                                            dangerouslySetInnerHTML={{ __html: item.number }}
                                        />
                                        <div className="text-2xl mt-10" dangerouslySetInnerHTML={{ __html: item.notes }} />
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>
            </section>
        </>
    );
};

export default KeyTracks;
