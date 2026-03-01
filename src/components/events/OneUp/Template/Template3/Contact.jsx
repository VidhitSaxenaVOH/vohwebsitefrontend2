import React from 'react';

function Contact({ contactData, colors }) {
    const contacts = contactData.data;
    return (
        <>
            <div>
                <section className="w-[1422px] flex flex-row items-start justify-center pt-0 px-5 pb-[57px] box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto">
                    <div className="w-[830px] flex flex-col items-start justify-start gap-[49px] max-w-full mq450:gap-[24px]">
                        <div className="self-stretch flex flex-row items-start justify-center py-0 pr-[22px] pl-5 box-border max-w-full">
                            <div className="w-full flex flex-col items-center justify-start gap-4 md:flex-row md:items-start md:justify-start md:gap-4 lg:w-[746px] lg:max-w-full lg:flex-wrap">
                                <h2
                                    className="mt-1 self-stretch relative text-inherit uppercase font-semibold font-inherit text-4xl m-auto text-center"
                                    // style={{ color: `${colors.primaryColor}` }}
                                    dangerouslySetInnerHTML={{ __html: `${contactData.groupHeading}` }}
                                />
                            </div>
                        </div>
                        <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 items-start justify-between max-w-full gap-10 text-xl text-gray-200 mq1050:flex-wrap">
                            {contacts.map((contact, index) => (
                                <div
                                    key={index}
                                    className="w-[400px] flex flex-col items-start justify-start gap-[5px] min-w-[351px] max-w-full mq450:min-w-full mq1050:flex-1 shadow-lg py-4"
                                    style={{
                                        background: `linear-gradient(${index % 2 === 0 ? '180deg' : '60deg'}, ${colors.primaryColor
                                            }, ${colors.secondaryColor})`,
                                    }}
                                >
                                    <div className="self-stretch flex flex-row items-start justify-start py-0 pr-[67px] pl-[66.8px] text-9xl mq450:pl-5 mq450:pr-5 mq450:box-border m-auto">
                                        <h3
                                            // [background:linear-gradient(180deg,_#e62177,_#2a3273)]
                                            className="m-0 flex-1 relative font-semibold font-inherit text-transparent !bg-clip-text  text-2xl text-center text-white"

                                            dangerouslySetInnerHTML={{ __html: `${contact.name}` }}
                                        />
                                    </div>
                                    <div className="self-stretch flex flex-row items-start justify-center py-0 px-5 text-white">
                                        <div
                                            className="relative font-medium"
                                            dangerouslySetInnerHTML={{ __html: `${contact.description}` }}
                                        />
                                    </div>
                                    <div
                                        className="relative font-medium text-red-500 whitespace-nowrap mq450:text-base m-auto "
                                        dangerouslySetInnerHTML={{ __html: `${contact.email}` }}
                                    />

                                    <div className="self-stretch flex flex-row items-start justify-center py-0 px-5 text-dimgray-200">
                                        <div
                                            className="relative font-medium mq450:text-base text-white"
                                            dangerouslySetInnerHTML={{ __html: `Mob - ${contact.mobile}` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}

export default Contact;
