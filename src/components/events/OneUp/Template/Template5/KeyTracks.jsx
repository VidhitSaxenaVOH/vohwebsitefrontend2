import React, { useEffect, useRef } from 'react';
// import htmlToText from 'html-to-text';

const KeyTracks = ({ keyTracksData, colors, fontFamily }) => {
    const items = keyTracksData.data;
    // console.log(htmlToText(keyTracksData.description));
    console.log("Key Tracks data: ", keyTracksData)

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
            <section className="pb-6 sm:pb-8 lg:pb-10 overflow-hidden flex flex-col items-center justify-start w-full my-0" style={{backgroundColor: `${colors.tertiaryColor}`}}>
                <div>
                    {/* Header Section */}
                    {keyTracksData.groupHeading && (
                        // <div className="w-full flex items-center justify-center gap-1 sm:gap-2 md:gap-3 lg:gap-4 px-2 md:px-6 md:mb-10 lg:mb-10">
                        //     {/* Left element */}
                        //     <div className="flex-shrink-0">
                        //         <div
                        //             className="w-6 sm:w-12 md:w-20 lg:w-56 rounded-full"
                        //             style={{
                        //                 height: "4px",
                        //                 clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
                        //                 backgroundColor: `${colors.primaryColor || "#deeppink"}`,
                        //             }}
                        //         />
                        //     </div>

                        //     {/* Heading */}
                        //     <div className="text-center max-w-[700px]">
                        //         <h3
                        //             className="m-0 text-sm sm:text-base md:text-xl lg:text-2xl font-semibold"
                        //             style={{ color: `${colors.primaryColor || "#deeppink"}` }}
                        //             dangerouslySetInnerHTML={{ __html: `${keyTracksData.groupHeading}` }}
                        //         />
                        //     </div>

                        //     {/* Right element */}
                        //     <div className="flex-shrink-0">
                        //         <div
                        //             className="w-6 sm:w-12 md:w-20 lg:w-56 rounded-full"
                        //             style={{
                        //                 height: "4px",
                        //                 clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
                        //                 backgroundColor: `${colors.primaryColor || "#deeppink"}`,
                        //             }}
                        //         />
                        //     </div>
                        // </div>

                        <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
                            {/* Background oversized text */}
                            <h1
                                className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
                                style={{
                                    fontFamily: "Playfair Display",
                                    WebkitTextStroke: "1px #000000",
                                    color: "transparent",
                                }}
                                dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
                            />

                            {/* Center bold blue title */}
                            <div className="flex items-center z-10 px-4">
                                {/* Left line */}
                                <div className="relative mr-2 sm:mr-3">
                                    <div
                                        className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                        style={{
                                            height: "4px",
                                            clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
                                            backgroundColor: `${colors.secondaryColor}`
                                        }}
                                    ></div>
                                </div>

                                <h2
                                    className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold text-[#012CDB] text-center whitespace-nowrap"
                                    style={{ fontFamily: "Playfair Display" }}
                                    dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
                                />

                                {/* Right line */}
                                <div className="relative ml-2 sm:ml-3">
                                    <div
                                        className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                        style={{
                                            height: "4px",
                                            clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
                                            backgroundColor: `${colors.secondaryColor}`
                                        }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Description Section */}
                {keyTracksData.description && (
                    <div className="w-full flex justify-center items-center mb-8 sm:mb-10 lg:mb-12 px-4 sm:px-6 lg:px-8">
                        <div className="max-w-4xl">
                            <p
                                className="text-gray-800 font-medium text-center text-sm sm:text-base lg:text-lg leading-relaxed"
                                dangerouslySetInnerHTML={{
                                    __html: keyTracksData.description,
                                }}
                            />
                        </div>
                    </div>
                )}

                {/* Key Tracks Grid - WhyBeatMatters Style */}
                <div className="max-w-5xl mx-auto px-4 text-left">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
                        {items &&
                            items.map((item, index) => (
                                <div key={index} className="relative flex items-start space-x-6 space-y-10">
                                    {/* Outlined background number */}
                                    <div
                                        className="absolute 
                                            left-[15px] top-[17px] 
                                            md:left-[12px] md:top-[12px] 
                                            lg:left-[8px] lg:top-[6px] 
                                            text-[60px] md:text-[80px] lg:text-[90px] 
                                            font-bold opacity-50 select-none tracking-[0.001em] 
                                            whitespace-nowrap text-[#4f4f4f]"
                                        style={{
                                            WebkitTextStroke: "1px #9ca3af",
                                            color: "transparent"
                                        }}
                                    >
                                        {String(index + 1).padStart(2, '0')}
                                    </div>


                                    {/* Foreground solid number */}
                                    <div
                                        className="text-5xl md:text-6xl lg:text-7xl font-semibold text-black relative z-10"
                                        ref={(el) => (numbersRefs.current[index] = el)}
                                    >
                                        {String(index + 1).padStart(2, '0')}
                                    </div>

                                    {/* Content */}
                                    <div className="relative z-10 pl-2">
                                        {/* Display the original number from data */}
                                        <div
                                            className="text-lg md:text-xl font-semibold text-[#000] mb-2"
                                            dangerouslySetInnerHTML={{ __html: item.number }}
                                        />

                                        {/* Display the notes */}
                                        <p
                                            className="text-base md:text-md lg:text-lg leading-relaxed text-[#333]"
                                            dangerouslySetInnerHTML={{ __html: item.notes }}
                                        />
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default KeyTracks;