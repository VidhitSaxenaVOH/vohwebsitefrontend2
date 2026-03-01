import React from 'react';

const Venue = ({ venueData, colors, fontFamily }) => {
    // const data = venueData.data;
    const openGoogleMaps = (latitude, longitude) => {
        const url = `https://maps.google.com/maps?q=${latitude},${longitude}&t=&z=9&ie=UTF8&iwloc=&output=embed`;
        window.open(url, '_blank');
    };
    return (
        <div>
            <section className=" self-stretch flex flex-row items-start justify-center pt-0 pb-[51px] pr-5 pl-[23px] box-border max-w-full text-left text-17xl  font-noto-sans mq750:pb-[33px]  m-auto">
                <div className="w-[1263px] flex flex-col items-start justify-start gap-[47px] max-w-full mt-12">
                    {/* ******************* */}
                    {venueData.groupHeading && (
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
                                        dangerouslySetInnerHTML={{ __html: `${venueData.groupHeading}` }}
                                    />
                                </div>
                                <div className="flex flex-col items-center justify-center box-border min-w-[170px] max-w-[300px] md:flex-1">
                                    <div
                                        className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                        style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                    {/* ******************* */}
                    <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${venueData.description}`,
                            }}
                        />
                    </div>

                    <div className="min-h-[500px] sm:min-h-[700px] md:min-h-[500px] h-auto w-full flex flex-col md:flex-row">
                        <div
                            className="w-full md:w-[50%] flex flex-col items-start justify-start pt-[33px] px-10 pb-4 md:pb-0 box-border md:min-w-[313px] text-white md:rounded-l-md"
                            style={{
                                background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                            }}
                        >
                            <div className="self-stretch flex flex-col items-start justify-start gap-[41px] w-[90%]">
                                <div className="flex gap-10">
                                    <div className="mt-2">
                                        <div className="flex gap-5">
                                            <h2
                                                className="m-0 self-stretch relative whitespace-pre-wrap p-4"
                                                dangerouslySetInnerHTML={{
                                                    __html: `${venueData.description}`,
                                                }}
                                            />
                                            {/* <RichTextEditor value={venueData.description} /> */}
                                            {/* </h2> */}
                                        </div>
                                        <div className="self-stretch mt-4 p-4 ">
                                            {/* <FaLocationDot className="text-[#ea4336] md:w-10 md:h-10 w-10 h-10 md:mt-1 border" /> */}
                                            <div className="flex-1 relative text-white text-left text-xl">
                                                <p
                                                    dangerouslySetInnerHTML={{
                                                        __html: `${venueData.venue}`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-10 cursor-pointer py-2.5 px-11 bg-white rounded-3xl flex items-start justify-start whitespace-nowrap z-[1] hover:bg-gainsboro hover:text-black hover:shadow-2xl ml-4">
                                    <button
                                        className="relative text-xl font-medium font-noto-sans text-transparent !bg-clip-text !text-left inline-block min-w-[96px] z-[2] hover:bg-transparent"
                                        style={{
                                            background: `linear-gradient(180deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                                            fontFamily: `${fontFamily.font}`,
                                        }}
                                        onClick={() => openGoogleMaps(venueData.latitude, venueData.longitude)}
                                    >
                                        See Route
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="self-stretch flex flex-col items-end justify-start gap-[141px] w-full md:w-[50%]">
                            <iframe
                                title="Google Map"
                                src={`https://maps.google.com/maps?q=${venueData.latitude},${venueData.longitude}&t=&z=9&ie=UTF8&iwloc=&output=embed`}
                                className="w-full h-[250px] md:h-full md:rounded-r-md"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Venue;
