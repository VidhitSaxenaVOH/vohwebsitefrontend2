import React from 'react';


const Awards = ({ awardsData, colors, fontFamily }) => {
    const awards = awardsData.data;

    return (
        <>
            <section className="flex flex-col items-center justify-center max-w-full text-black font-noto-sans">
                <div className="w-full flex flex-col items-center justify-start gap-5 border">
                    {/* ******************* */}
                    <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6 mt-16 mb-6">
                        <div className="w-auto max-w-[700px] ">
                            <h3
                                className="self-stretch relative m-auto w-auto"
                                dangerouslySetInnerHTML={{ __html: `${awardsData.groupHeading}` }}
                            />
                        </div>
                    </div>
                    <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
                        <p
                            dangerouslySetInnerHTML={{
                                __html: `${awardsData.description}`,
                            }}
                        />
                    </div>
                    {/* ******************* */}
                    <div className="w-[100%] flex justify-center items-center flex-wrap m-auto">
                        {awards.map((discussionItem, index) => (
                            <div key={index} className="transition-transform duration-300 ease-in-out hover:-translate-y-2 w-full md:w-[85%] flex flex-col md:flex-row items-center md:items-center justify-center box-border p-2 gap-4 md:gap-20 mb-10 ml-4 group">
                                <div
                                    className="w-full md:w-[55%] shadow-2xl border-2 border-solid border-white self-stretch rounded-full flex flex-col items-center justify-center relative h-[115px]"
                                >
                                    <div className="absolute top-[-10px] left-[-20px] ">
                                        <div className="rounded-bl-3xl rounded-tl-3xl absolute border-2 border-solid w-[150px] z-[2] border-transparent  border-r-[75px] border-r-transparent border-b-[130px] border-b-black"
                                            style={{
                                                borderBottomColor: index % 2 === 0 ? colors.fourthColor : colors.fifthColor,
                                            }}
                                            >
                                            <p className="font-poppins absolute top-[65px] left-2/3 transform -translate-x-1/2 -translate-y-1/2 text-white text-5xl z-10" style={{
                                                fontFamily: `${fontFamily}`,
                                            }}>
                                                {String(index + 1).padStart(2, '0')}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="relative flex items-center px-1 z-[1] lg:w-[60%] w-[60%] h-[100px] lg:ml-8 ml-20">
                                        <p dangerouslySetInnerHTML={{ __html: discussionItem.organization }} />
                                    </div>

                                    <div className="absolute right-5 h-[85px] w-[12%] rounded-r-full hidden sm:block"
                                        style={{
                                            background: index % 2 === 0 ? colors.fourthColor : colors.fifthColor,
                                        }}
                                    >
                                        <div className="relative right-[-6px] mt-3 h-[60px] w-[70%] rounded-r-full shadow-[rgba(50,50,93,0.25)_0px_2px_5px_-1px,rgba(0,0,0,0.3)_0px_1px_3px_-1px]"
                                            style={{
                                                background: index % 2 === 0 ? colors.fifthColor : colors.fourthColor,
                                            }}
                                        >
                                        </div>
                                    </div>
                                </div>
                                <div className="h-auto md:h-[115px] w-full md:w-[50%] flex justify-center items-center mt-4 md:mt-0 border-[1px] border-solid border-red-700 border-transparent group-hover:border-current rounded-3xl lg:p-0 p-2">
                                    <p className="line-clamp-4 ml-2" dangerouslySetInnerHTML={{ __html: discussionItem.categorie }} />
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



