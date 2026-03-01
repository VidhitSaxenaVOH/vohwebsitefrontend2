import React, { useEffect, useRef } from 'react';




const EventSchedule = ({ eventData, colors, fontFamily }) => {
    const events = eventData.data;

    const formatDate = (timestamp) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        const date = new Date(timestamp);
        return date.toLocaleDateString('en-US', options);
    };

    const headingRefs = useRef([]);
    // const descriptionRefs = useRef([]);

    useEffect(() => {
        const updateRefsHeight = (refs) => {
            if (refs.current.length > 0) {
                const maxHeight = Math.max(...refs.current.map((ref) => ref.clientHeight));
                refs.current.forEach((ref) => {
                    if (ref) ref.style.height = `${maxHeight}px`;
                });
            }
        };

        updateRefsHeight(headingRefs);
        // updateRefsHeight(descriptionRefs);

        // const checkDescriptionLength = () => {
        //     const readMoreState = data.map((item, index) => {
        //         const descriptionElement = descriptionRefs.current[index];
        //         return descriptionElement && descriptionElement.scrollHeight > descriptionElement.clientHeight; // Check if the content is overflowing
        //     });
        //     setShowReadMore(readMoreState);
        // };

        // checkDescriptionLength();
    }, []);

    return (
        <div>
            <section className=" self-stretch flex flex-row items-center justify-center pt-0 px-0 pb-[62px] box-border max-w-full">
                <div
                    className="flex-1 flex flex-col items-center justify-center pt-[33px] pb-[20px] box-border relative gap-[60px] max-w-full w-[80%] mt-12"
                    style={{
                        background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                    }}
                >
                    {/* ******************* */}
                    <div className="w-auto max-w-[700px] ">
                        <h3
                            className="self-stretch relative m-auto w-auto"
                            // style={{ color: `${colors.primaryColor}` }}
                            dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
                        />
                    </div>
                    {eventData.description && ( // Check if description data is not null
                        <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
                            <p
                                dangerouslySetInnerHTML={{
                                    __html: `${eventData.description}`,
                                }}
                            />
                        </div>
                    )}
                    {/* ******************* */}
                    <div className="flex flex-wrap justify-center gap-10 md:gap-20 w-[90%] mx-auto my-8">
                        {events?.map((event, idx) => {
                            const eventDate = formatDate(event.day);
                            return (
                                <div
                                    key={idx}
                                    className="relative z-[2] flex flex-col items-center justify-center w-full sm:w-[calc(50%-12px)] md:w-[calc(35%-12px)] lg:w-[calc(20%-18px)] shadow-lg"
                                    style={{
                                        background: idx % 2 !== 0 ? `linear-gradient(180deg, ${colors.sixthColor}, ${colors.fourthColor})` : `linear-gradient(180deg, ${colors.fourthColor}, ${colors.sixthColor})`,
                                    }}
                                >
                                    <div className="text-white mt-6 mb-4 self-stretch flex flex-col items-start justify-start ml-5 gap-5" style={{ fontFamily: `${fontFamily.font}` }}>
                                        <div className="text-4xl mb-2">
                                            {String(idx + 1).padStart(2, '0')}
                                        </div>
                                        <div className="flex-1 relative leading-[28px] z-[1] text-2xl">
                                            <p className="m-0 " > {`${eventDate}`}</p>
                                        </div>
                                    </div>

                                    <div className="mt-auto self-stretch flex flex-row items-start justify-start z-[3] rounded-md px-4 py-4">
                                        <div
                                            className="flex-1 relative inline-block z-[4]"
                                            style={{ whiteSpace: 'pre-line' }}
                                            ref={(el) => (headingRefs.current[idx] = el)}
                                            dangerouslySetInnerHTML={{ __html: event.heading }}
                                        />
                                    </div>

                                    <div className="absolute right-[-32px] top-2 z-1 border-2 border-solid border-t-[20px] border-t-transparent border-l-[30px] border-b-[20px] border-b-transparent border-r-transparent sm:block" style={{
                                        borderLeftColor: idx % 2 !== 0 ? colors.sixthColor : colors.fourthColor,
                                    }} />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default EventSchedule;

{
    /* <MdOutlineArrowForwardIos className="absolute mt-12 sm:block text-white" /> */
}
