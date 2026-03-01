import React from 'react';

function Contact({ contactData, colors, fontFamily }) {
    const contacts = contactData.data;
    // console.log("Contact fonts: ", fontFamily)
    // console.log("Contact Colors: ", colors)
    return (
        <>
            <div className="">
                <section className="w-[100%] flex flex-row items-start justify-center pt-0 px-5 sm:pb-[10px] box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto"
                    style={{ backgroundColor: `${colors.sixthColor}` }}
                >
                    {/* reduced gap from 49px → 20px */}
                    <div className="w-full flex flex-col items-start justify-start sm:gap-[10px] max-w-full mt-0">
                        {/* ******************* */}
                        {contactData.groupHeading && (
                            <div className="relative w-full flex justify-center items-center py-6 sm:py-8 lg:py-4 bg-transparent overflow-hidden mb-8 sm:mb-0">
                                {/* Background oversized text */}
                                <h1
                                    className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.15em] whitespace-nowrap text-white py-2 hidden sm:block
"
                                    style={{
                                        fontFamily: "Dancing Script",
                                        WebkitTextStroke: "1px #ffffff",
                                        color: "transparent",
                                    }}
                                    dangerouslySetInnerHTML={{ __html: contactData.groupHeading }}
                                />

                                {/* Center bold title */}
                                <h2
                                    className="
text-3xl sm:text-4xl md:text-5xl lg:text-[54px]
 font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-2 tracking-wider"
                                    style={{
                                        fontFamily: "Dancing Script",
                                        backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                    }}
                                    dangerouslySetInnerHTML={{ __html: contactData.groupHeading }}
                                />
                            </div>
                        )}
                        {/* ******************* */}
                        {/* <div className="lg:w-[70%] sm:w-full m-auto self-stretch flex flex-row items-start justify-center px-2 box-border max-w-full">
                            <p
                                className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                                style={{ color: `${colors.primaryColor || '#333333'}` }}
                                dangerouslySetInnerHTML={{
                                    __html: `${contactData.description}`,
                                }}
                            />
                        </div> */}

                        {/* Contact Categories */}
                        <div className="lg:w-[60%] sm:w-full m-auto flex flex-col gap-4 sm:gap-8 max-w-full">
                            {(() => {
                                const groupedContacts = contacts.reduce((acc, contact) => {
                                    const category = contact.category || 'General';
                                    if (!acc[category]) {
                                        acc[category] = [];
                                    }
                                    acc[category].push(contact);
                                    return acc;
                                }, {});

                                return Object.entries(groupedContacts).map(([category, categoryContacts]) => (
                                    <div key={category} className="w-full">
                                        <div
                                            className="rounded-xl px-6 py-1 mb-2 bg-transparent text-center"
                                            style={{ border: `3px solid ${colors.fifthColor || '#333333'}` }}
                                        >
                                            <h4
                                                className="font-bold text-sm sm:text-base md:text-lg m-0 uppercase tracking-wide text-center"
                                                style={{ color: colors.fifthColor || '#333333' }}
                                                dangerouslySetInnerHTML={{ __html: category }}
                                            />

                                        </div>


                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-2 sm:gap-6 mb-0 max-w-4xl mx-auto">
                                            {categoryContacts.map((contact, index) => (
                                                <div
                                                    key={index}
                                                    className="bg-transparent p-6 "
                                                >
                                                    <div className="space-y-2">
                                                        <div className="flex items-center">
                                                            <div className="flex items-center mr-3">
                                                                <svg
                                                                    className="w-6 h-6 mr-2"
                                                                    fill="currentColor"
                                                                    viewBox="0 0 20 20"
                                                                    style={{ color: `${colors.fifthColor || '#666666'}` }}
                                                                >
                                                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                                                </svg>
                                                            </div>
                                                            <h5
                                                                className="font-bold text-base sm:text-lg m-0"
                                                                style={{ color: `${colors.fifthColor || '#333333'}` }}
                                                                dangerouslySetInnerHTML={{ __html: `${contact.name}` }}
                                                            />
                                                        </div>

                                                        {contact.email && (
                                                            <div className="flex items-center">
                                                                <div className="flex items-center mr-3">
                                                                    <svg
                                                                        className="w-6 h-6 mr-2"
                                                                        fill="currentColor"
                                                                        viewBox="0 0 20 20"
                                                                        style={{ color: `${colors.fifthColor || '#666666'}` }}
                                                                    >
                                                                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                                                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                                                    </svg>
                                                                </div>
                                                                <div
                                                                    className="text-base sm:text-base break-all font-semibold"
                                                                    style={{ color: `${colors.fifthColor || '#666666'}` }}
                                                                    dangerouslySetInnerHTML={{ __html: `${contact.email}` }}
                                                                />
                                                            </div>
                                                        )}

                                                        {contact.mobile && (
                                                            <div className="flex items-center">
                                                                <div className="flex items-center mr-3">
                                                                    <svg
                                                                        className="w-6 h-6 mr-2"
                                                                        fill="currentColor"
                                                                        viewBox="0 0 20 20"
                                                                        style={{ color: `${colors.fifthColor || '#666666'}` }}
                                                                    >
                                                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                                                    </svg>
                                                                </div>
                                                                <div
                                                                    className="text-base sm:text-base  font-semibold"
                                                                    style={{ color: `${colors.fifthColor || '#666666'}` }}
                                                                    dangerouslySetInnerHTML={{ __html: `${contact.mobile}` }}
                                                                />
                                                            </div>
                                                        )}

                                                        {/* {contact.designation && (
                                                            <div className="flex items-center">
                                                                <div className="flex items-center mr-3">
                                                                    <svg 
                                                                        className="w-5 h-5 mr-2" 
                                                                        fill="currentColor" 
                                                                        viewBox="0 0 20 20"
                                                                        style={{ color: `${colors.secondaryColor || '#666666'}` }}
                                                                    >
                                                                        <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                                                                    </svg>
                                                                </div>
                                                                <div 
                                                                    className="text-base  font-semibold"
                                                                    style={{ color: `${colors.secondaryColor || '#666666'}` }}
                                                                    dangerouslySetInnerHTML={{ __html: `${contact.designation}` }}
                                                                />
                                                            </div>
                                                        )}  */}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ));
                            })()}
                        </div>
                        <div className="flex justify-center w-full mt-12">
                            <div className="w-full max-w-lg">
                                {/* Single tapered line */}
                                <div className="relative flex items-center">
                                    <div className="w-full relative">
                                        {/* SVG for smooth tapered line */}
                                        <svg
                                            width="100%"
                                            height="3"
                                            viewBox="0 0 400 8"
                                            className="w-full"
                                            preserveAspectRatio="none"
                                        >
                                            <defs>
                                                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                    <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.1" />
                                                    <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.6" />
                                                    <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
                                                    <stop offset="80%" stopColor="#f59e0b" stopOpacity="0.6" />
                                                    <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
                                                </linearGradient>
                                            </defs>
                                            <ellipse
                                                cx="200"
                                                cy="4"
                                                rx="200"
                                                ry="4"
                                                fill="url(#goldGradient)"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}

export default Contact;
