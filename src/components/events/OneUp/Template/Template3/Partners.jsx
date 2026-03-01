// import React from 'react';
// import Image from 'next/image'

// const Partners = ({ partnersData }) => {
//     const partners = partnersData.data;
//     return (
//         <section
//             className="lg:w-[70%] md:w-[80%] self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[66px] box-border max-w-full text-justify text-17xl font-noto-sans mq450:pb-[43px] mq450:box-border m-auto"
//             style={{ background: `${partnersData.BgColor || '#deeppink'}` }}
//         >
//             <div className=" flex flex-col items-end justify-start gap-[24px] max-w-full">
//                 <div className="self-stretch flex flex-row items-start justify-center py-0 pr-[22px] pl-5 box-border max-w-full">
//                     <div className=" flex flex-row items-start justify-start gap-[15px] max-w-full mq750:flex-wrap text-center ">
//                         <h2
//                             className="m-0 relative text-inherit font-semibold font-inherit mq450:text-3xl mq1050:text-10xl uppercase text-4xl mt-1"
//                             // style={{ color: `${colors.primaryColor || '#deeppink'}` }}
//                             dangerouslySetInnerHTML={{ __html: `${partnersData.groupHeading}` }}
//                         />
//                     </div>
//                 </div>

//                 <div className="grid lg:grid-cols-4 md:grid-cols-3 items-center justify-center gap-10 max-w-full ">
//                     {partnersData.partnerTypes.map((partner, index) => (
//                         <div key={index} className="flex items-center justify-center">
//                             <Image
//                                 key={index}
//                                 src={partner.image}
//                                 alt={`partner Logo ${partner.id}`}
//                                 className="object-contain w-45 h-45"
//                             />
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Partners;

import React from 'react';
import Image from 'next/image';

const Partners = ({ partnersData, colors, fontFamily }) => {
    // const partners = partnersData.data;
    return (
        <section
            className=" lg:w-[100%] md:w-[80%] self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[66px] box-border max-w-full text-justify text-17xl font-noto-sans mq450:pb-[43px] mq450:box-border m-auto"
            style={{ background: `${partnersData.BgColor || '#deeppink'}` }}
        >
            <div className=" flex flex-col items-end justify-start gap-[24px] max-w-full mt-12">
                <div className="self-stretch flex flex-row items-start justify-center py-0 pr-[22px] pl-5 box-border max-w-full">
                    {/* ******************* */}
                    <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6">
                        <div className="w-auto max-w-[700px] ">
                            <h3
                                className="self-stretch relative m-auto text-center w-auto"
                                // style={{ color: `${colors.primaryColor}` }}
                                dangerouslySetInnerHTML={{ __html: `${partnersData.groupHeading}` }}
                            />
                        </div>
                    </div>
                    {/* ******************* */}
                </div>
                {partnersData.description && ( // Check if description data is not null
                    <div className="w-[90%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
                        <p
                            dangerouslySetInnerHTML={{
                                __html: `${partnersData.description}`,
                            }}
                        />
                    </div>
                )}
                <div className=" w-[90%] m-auto gap-10">
                    {partnersData.partnerTypes.map((partnerType, partnerIndex) => (
                        <div key={partnerType} className=" flex flex-col items-center justify-center m-2 ">
                            {partnersData.data[partnerType] && (
                                <h2
                                    className="text-center font-bold mt-10 mb-5"
                                    style={{
                                        color: `${colors.secondaryColor}`,
                                        fontSize: `${
                                            partnerIndex === 0 ? '35px' : partnerIndex === 1 ? '30px' : '25px'
                                        }`,

                                        fontFamily: `${fontFamily.font}`,
                                    }}
                                >
                                    {partnerType}
                                </h2>
                            )}
                            {partnersData.data[partnerType] &&
                                partnersData.data[partnerType].map((partner, index) =>
                                    partner.image && index % (partnerIndex + 2) === 0 ? (
                                        <div
                                            key={index}
                                            className="flex flex-row justify-center lg:gap-20 sm:gap-5 w-full "
                                        >
                                            {[...Array(partnerIndex + 2)].map((_, subIndex) =>
                                                partnersData.data[partnerType][index + subIndex] &&
                                                partnersData.data[partnerType][index + subIndex].image ? (
                                                    <div
                                                        key={index + subIndex}
                                                        className="m-2 flex items-center justify-center"
                                                    >
                                                        {partnersData.data[partnerType][index + subIndex].link ? (
                                                            <a
                                                                href={
                                                                    partnersData.data[partnerType][
                                                                        index + subIndex
                                                                    ].link.startsWith('http://') ||
                                                                    partnersData.data[partnerType][
                                                                        index + subIndex
                                                                    ].link.startsWith('https://')
                                                                        ? partnersData.data[partnerType][
                                                                              index + subIndex
                                                                          ].link
                                                                        : `http://${
                                                                              partnersData.data[partnerType][
                                                                                  index + subIndex
                                                                              ].link
                                                                          }`
                                                                }
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                            >
                                                                <Image
                                                                    className="cursor-pointer"
                                                                    src={
                                                                        partnersData.data[partnerType][index + subIndex]
                                                                            .image
                                                                    }
                                                                    alt={
                                                                        partnersData.data[partnerType][index + subIndex]
                                                                            .partnerType
                                                                    }
                                                                    width={
                                                                        (15 *
                                                                            partnersData.data[partnerType][
                                                                                index + subIndex
                                                                            ].imageSize) /
                                                                        (partnerIndex + 5)
                                                                    }
                                                                    height={
                                                                        (15 *
                                                                            partnersData.data[partnerType][
                                                                                index + subIndex
                                                                            ].imageSize) /
                                                                        (partnerIndex + 5)
                                                                    }
                                                                />
                                                            </a>
                                                        ) : (
                                                            <Image
                                                                src={
                                                                    partnersData.data[partnerType][index + subIndex]
                                                                        .image
                                                                }
                                                                alt={
                                                                    partnersData.data[partnerType][index + subIndex]
                                                                        .partnerType
                                                                }
                                                                width={
                                                                    (15 *
                                                                        partnersData.data[partnerType][index + subIndex]
                                                                            .imageSize) /
                                                                    (partnerIndex + 5)
                                                                }
                                                                height={
                                                                    (15 *
                                                                        partnersData.data[partnerType][index + subIndex]
                                                                            .imageSize) /
                                                                    (partnerIndex + 5)
                                                                }
                                                            />
                                                        )}
                                                    </div>
                                                ) : null,
                                            )}
                                        </div>
                                    ) : null,
                                )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Partners;
