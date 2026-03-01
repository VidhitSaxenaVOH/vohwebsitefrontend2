import React, { useEffect, useRef } from 'react';
// import htmlToText from 'html-to-text';

const KeyTracks = ({ keyTracksData, colors }) => {
    const items = keyTracksData.data;
    // console.log(htmlToText(keyTracksData.description));

    const numbersRefs = useRef([]);

    useEffect(() => {
        if (numbersRefs.current.length > 0) {
            const maxHeadingHeight = Math.max(...numbersRefs.current.map((ref) => ref.clientHeight));
            numbersRefs.current.forEach((ref) => {
                if (ref) ref.style.height = `${maxHeadingHeight}px`;
            });
        }
    }, [items]);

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
                    <div className="lg:w-[60%] m-auto self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full">
                        <p
                            className="relative text-inherit font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${keyTracksData.description}`,
                            }}
                        />
                    </div>
                )}
                {/* <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 place-items-center gap-[60px] max-w-full text-5xl font-noto-sans p-8 mr-4"> */}
                <div className="flex justify-center items-center max-w-full text-5xl font-noto-sans flex-wrap ">
                    {items &&
                        items.map((item, index) => (
                            <div
                                key={index}
                                className="w-[320px] flex flex-col items-center justify-center pt-[15px] pb-0 pr-[34px] pl-0 box-border m-6 "
                            >
                                <div
                                    className="self-stretch rounded-lg flex flex-row items-start justify-start pt-6 px-6 pb-[21px] relative "
                                    style={{
                                        background: `linear-gradient(180deg, ${colors.fourthColor}, ${colors.fifthColor})`,
                                    }}
                                >
                                    <div
                                        className="w-[60px] relative font-medium inline-block shrink-0 z-[1] text-2xl h-auto"
                                        dangerouslySetInnerHTML={{ __html: item.number }}
                                        ref={(el) => (numbersRefs.current[index] = el)}
                                    />

                                    <div className="h-auto w-[305px] absolute !m-[0] top-[-15px] right-[-26px] text-xl font-poppins">
                                        <div className="  absolute top-[0px] left-[10px] rounded-lg w-full h-full z-[2] border-2 border-solid border-transparent border-l-[120px] border-l-transparent border-t-[70px] border-t-white mt-1 rounded-b-[10px] rounded-tl-lg mr-4"></div>

                                        <div
                                            className="absolute left-[100px] text-transparent !bg-clip-text w-[220px] z-[2] mr-10 p-2 flex items-center h-[75px] line-clamp-1 text-justify-center"
                                            style={{
                                                background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                                            }}
                                            dangerouslySetInnerHTML={{ __html: item.notes }}
                                        />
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
