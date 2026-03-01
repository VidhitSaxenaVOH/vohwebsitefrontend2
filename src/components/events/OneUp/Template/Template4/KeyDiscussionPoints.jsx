import Image from 'next/image';

const KeyDiscussionPoints = ({ discussionData, colors, fontFamily }) => {
    const data = discussionData.data;

    return (
        <div className=" flex flex-col items-center justify-center pt-0 pb-20 px-5 md:pb-28 h-auto">
            <div className="w-full flex flex-col items-center justify-center gap-12 h-auto mt-20">
                {/* Group Heading */}
                <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6">
                    <div className="w-auto max-w-[700px] ">
                        <h3
                            className="self-stretch relative m-auto  w-auto"
                            style={{ color: `${colors.primaryColor}` }}
                            dangerouslySetInnerHTML={{ __html: `${discussionData.groupHeading}` }}
                        />
                    </div>
                </div>
                {discussionData.description && (// Check if description data is not null}
                    <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
                        <p
                            dangerouslySetInnerHTML={{
                                __html: `${discussionData.description}`,
                            }}
                        />
                    </div>
                )}
                <div className="flex flex-wrap justify-center gap-6 w-[90%] mx-auto my-8">
                    {data.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center justify-center rounded-3xl w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] hover:transform hover:rotate-3 transition-transform duration-300 ease-in-out shadow-[0_2px_5px_-1px_rgba(50,50,93,0.25),0_1px_3px_-1px_rgba(0,0,0,0.3)]" >
                            <div className=" text-3xl mb-4 p-6" style={{ fontFamily: `${fontFamily.font}` }}>
                                <p className="font-bold">STEP {(index + 1).toString().padStart(2, '0')}</p>
                            </div>
                            <div className="mb-6 px-6 border">
                                <p dangerouslySetInnerHTML={{ __html: item.heading }} />
                            </div>
                            <div className=" p-4 rounded-3xl w-[100%] mt-auto flex justify-center items-center h-[20vh]" style={{
                                background: `linear-gradient(90deg, ${colors.sixthColor}, ${colors.fourthColor})`,
                            }}>
                                <Image
                                    src={item.icon}
                                    alt={`Step ${index + 1} icon`}
                                    width={40}
                                    height={40}
                                    quality={100}
                                    className="w-20 h-20 hover:scale-110 transgestion duration-300 ease-in-out"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default KeyDiscussionPoints;
