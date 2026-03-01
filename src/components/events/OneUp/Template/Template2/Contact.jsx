import React from 'react';

function Contact({ contactData, colors }) {
    const contacts = contactData.data;
    return (
        <>
            <div className="">
                <section className=" w-[100%] flex flex-row items-start justify-center pt-0 px-5 pb-[57px] box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto">
                    <div className="w-full flex flex-col items-start justify-start gap-[49px] max-w-full mt-6">
                        {/* ******************* */}
                        {contactData.groupHeading && (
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
                                            dangerouslySetInnerHTML={{ __html: `${contactData.groupHeading}` }}
                                        />
                                    </div>
                                    <div className="flex flex-col items-center justify-center px-0 pb-0 box-border min-w-[170px] max-w-[300px] md:flex-1">
                                        <div
                                            className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                            style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                        {/* ******************* */}
                        <div className="lg:w-[70%] sm:w-full m-auto self-stretch flex flex-row items-start justify-center px-2 box-border max-w-full ">
                            <p
                                className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                                dangerouslySetInnerHTML={{
                                    __html: `${contactData.description}`,
                                }}
                            />
                        </div>
                        <div className="lg:w-[70%] sm:w-full p-4 m-auto flex flex-row flex-wrap items-center justify-center gap-8 max-w-full">
                            {contacts.map((contact, index) => (
                                <div
                                    key={index}
                                    className="border-2 border-solid border-gray-200 m-auto flex flex-col items-center justify-center lg:w-[48%] w-full h-full shadow-2xl rounded-md p-4"
                                >
                                    <div className="self-stretch">
                                        <h3
                                            className="m-0 flex-1 relative"
                                            dangerouslySetInnerHTML={{ __html: `${contact.name}` }}
                                        />
                                    </div>
                                    <div className="self-stretch">
                                        <div
                                            className="relative"
                                            dangerouslySetInnerHTML={{
                                                __html: `${contact.designation}`,
                                            }}
                                        />
                                    </div>
                                    <div className="self-stretch">
                                        <div
                                            className="relative"
                                            dangerouslySetInnerHTML={{ __html: `${contact.email}` }}
                                        />
                                    </div>

                                    <div className="self-stretch">
                                        <div
                                            className="relative"
                                            dangerouslySetInnerHTML={{
                                                __html: `${contact.mobile}`,
                                            }}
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
