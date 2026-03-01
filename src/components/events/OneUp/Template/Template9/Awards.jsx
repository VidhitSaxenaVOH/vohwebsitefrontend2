const Awards = ({ awardsData, colors, fontFamily }) => {
    const awards = awardsData.data;

    return (
        <>
            <section className="flex flex-col items-center justify-center max-w-full text-black font-noto-sans"
                style={{ backgroundColor: `${colors.tertiaryColor}` }}>
                <div className="w-full flex flex-col items-center justify-start gap-5 border">
                    {/* ******************* */}
                    {/* <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6 mt-16 mb-6">
                        <div className="w-auto max-w-[700px] ">
                            <h3
                                className="self-stretch relative m-auto w-auto"
                                dangerouslySetInnerHTML={{ __html: `${awardsData.groupHeading}` }}
                            />
                        </div>
                    </div> */}
                    <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent">
                                <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                                    {/* Left sidebar element */}
                                    <div
                                        className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-4 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
                                        style={{ backgroundColor: colors.secondaryColor }}
                                    />

                                    <h1
                                        className="text-xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
                                        style={{
                                            fontFamily: "Cinzel",
                                            color: colors.fourthColor
                                        }}
                                        dangerouslySetInnerHTML={{ __html: awardsData.groupHeading }}
                                    />
                                </div>
                            </div>
                    <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${awardsData.description}`,
                            }}
                        />
                    </div>
                    {/* ******************* */}
                    <div className="w-[100%] flex justify-center items-center flex-wrap m-auto">
                        {awards.map((discussionItem, index) => (
                            <div key={index} className="w-full md:w-[85%] flex flex-col md:flex-row items-center md:items-center justify-center box-border p-4 gap-4 md:gap-20 mb-10 ml-4">
                                <div
                                    className="w-full md:w-[55%] shadow-2xl self-stretch rounded-full flex flex-col items-center justify-center relative h-[115px]"
                                >
                                    <div className="absolute top-[-10px] left-[-20px]">
                                        <div className="rounded-bl-3xl rounded-tl-3xl absolute border-2 border-solid w-[150px] z-[2] border-transparent  border-r-[75px] border-r-transparent border-b-[130px] border-b-black"
                                            style={{
                                                borderBottomColor: index % 2 === 0 ? colors.secondaryColor : colors.primaryColor,
                                            }}>
                                            <p className="font-poppins absolute top-[65px] left-2/3 transform -translate-x-1/2 -translate-y-1/2 text-white text-5xl z-10" style={{
                                                fontFamily: `${fontFamily}`,
                                            }}>
                                                {String(index + 1).padStart(2, '0')}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="relative flex justify-center items-center px-1 z-[1] w-[60%] h-[100px] ml-2">
                                        <p dangerouslySetInnerHTML={{ __html: discussionItem.organization }} />
                                    </div>

                                    <div className="absolute right-5 h-[85px] w-[12%] rounded-r-full hidden sm:block"
                                        style={{
                                            background: index % 2 === 0 ? colors.secondaryColor : colors.primaryColor,
                                        }}
                                    >
                                        <div className="relative right-[-6px] mt-3 h-[60px] w-[70%] rounded-r-full shadow-2xl"
                                            style={{
                                                background: index % 2 === 0 ? colors.secondaryColor : colors.primaryColor,
                                            }}
                                        >
                                        </div>
                                    </div>


                                </div>
                                <div className="h-auto md:h-[115px] w-full md:w-[50%] flex justify-center items-center mt-4 md:mt-0">
                                    <p className="line-clamp-4" dangerouslySetInnerHTML={{ __html: discussionItem.categorie }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </>
    );
};

export default Awards;