// import React from 'react';

// function Contact({ contactData, colors, fontFamily }) {
//     const contacts = contactData.data;

//     const removeFontFamily = (htmlString) => {
//   return htmlString.replace(/font-family:[^;"]*;?/gi, "");
// };

//     return (
//         <>
//             <div className="">
//                 <section className="w-[100%] flex flex-row items-start justify-center pt-0 px-5 pb-[15px] box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto"
//                     style={{ backgroundColor: `${colors.tertiaryColor}` }}
//                 >
//                     {/* reduced gap from 49px → 20px */}
//                     <div className="w-full flex flex-col items-start justify-start gap-[20px] max-w-full mt-6">
//                         {/* ******************* */}
//                         {contactData.groupHeading && (
//                             <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">

//                                 {/* Center bold blue title */}
//                                 <div className="flex items-center z-10 px-4">
//                                     {/* Left line */}
//                                     <div className="relative mr-2 sm:mr-3">
//                                         <div
//                                             className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
//                                             style={{
//                                                 height: "4px",
//                                                 clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
//                                                 backgroundColor: `${colors.secondaryColor}`
//                                             }}
//                                         ></div>
//                                     </div>

//                                     <h2
//                                         className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-medium text-center whitespace-nowrap"
//                                         style={{ fontFamily: "Abril Fatface", color: `${colors.primaryColor}` }}
//                                         dangerouslySetInnerHTML={{ __html: contactData.groupHeading }}
//                                     />

//                                     {/* Right line */}
//                                     <div className="relative ml-2 sm:ml-3">
//                                         <div
//                                             className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
//                                             style={{
//                                                 height: "4px",
//                                                 clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
//                                                 backgroundColor: `${colors.secondaryColor}`
//                                             }}
//                                         ></div>
//                                     </div>
//                                 </div>
//                             </div>
//                         )}
//                         {/* ******************* */}
//                         {/* <div className="lg:w-[70%] sm:w-full m-auto self-stretch flex flex-row items-start justify-center px-2 box-border max-w-full">
//                             <p
//                                 className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                                 style={{ color: `${colors.primaryColor || '#333333'}` }}
//                                 dangerouslySetInnerHTML={{
//                                     __html: `${contactData.description}`,
//                                 }}
//                             />
//                         </div> */}

//                         {/* Contact Categories */}
//                         <div className="lg:w-[60%] sm:w-full m-auto flex flex-col gap-8 max-w-full">
//                             {(() => {
//                                 const groupedContacts = contacts.reduce((acc, contact) => {
//                                     const category = contact.category || 'General';
//                                     if (!acc[category]) {
//                                         acc[category] = [];
//                                     }
//                                     acc[category].push(contact);
//                                     return acc;
//                                 }, {});

//                                 return Object.entries(groupedContacts).map(([category, categoryContacts]) => (
//                                     <div key={category} className="w-full">
//                                         <div
//                                             className="rounded-xl px-6 py-1 mb-2 bg-transparent text-center"
//                                             style={{ border: `3px solid ${colors.fourthColor || '#333333'}` }}
//                                         >
//                                             <h4
//                                                 className="font-bold text-lg m-0 uppercase tracking-wide text-center"
//                                                 style={{ color: colors.fourthColor || '#333333', fontFamily:fontFamily.font }}
//                                                 // dangerouslySetInnerHTML={{ __html: category }}
//                                                 dangerouslySetInnerHTML={{ __html: removeFontFamily(category) }}

//                                             />

//                                         </div>


//                                         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-0 max-w-4xl mx-auto">
//                                             {categoryContacts.map((contact, index) => (
//                                                 <div
//                                                     key={index}
//                                                     className="bg-transparent p-6 "
//                                                 >
//                                                     <div className="space-y-2">
//                                                         <div className="flex items-center">
//                                                             <div className="flex items-center mr-3">
//                                                                 <svg
//                                                                     className="w-6 h-6 mr-2"
//                                                                     fill="currentColor"
//                                                                     viewBox="0 0 20 20"
//                                                                     style={{ color: `${colors.fourthColor || '#666666'}` }}
//                                                                 >
//                                                                     <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
//                                                                 </svg>
//                                                             </div>
//                                                             <h5
//                                                                 className="font-bold text-lg m-0"
//                                                                 style={{ color: `${colors.fourthColor || '#333333'}`, fontFamily:fontFamily.font  }}
//                                                                 // dangerouslySetInnerHTML={{ __html: `${contact.name}` }}
//                                                                 dangerouslySetInnerHTML={{ __html: removeFontFamily(contact.name) }}
//                                                             />
//                                                         </div>

//                                                         {contact.email && (
//                                                             <div className="flex items-center">
//                                                                 <div className="flex items-center mr-3">
//                                                                     {/* <svg
//                                                                         className="w-6 h-6 mr-2"
//                                                                         fill="currentColor"
//                                                                         viewBox="0 0 20 20"
//                                                                         style={{ color: `${colors.fourthColor || '#666666'}` }}
//                                                                     >
//                                                                         <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
//                                                                         <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
//                                                                     </svg> */}
//                                                                 </div>
//                                                                 <div
//                                                                     className="text-base break-all font-semibold"
//                                                                     style={{ color: `${colors.fourthColor || '#666666'}`, fontFamily:fontFamily.font  }}
//                                                                     // dangerouslySetInnerHTML={{ __html: `${contact.email}` }}
//                                                                     dangerouslySetInnerHTML={{ __html: removeFontFamily(contact.email) }}
//                                                                 />
//                                                             </div>
//                                                         )}

                                                        

//                                                         {contact.designation && (
//                                                             <div className="flex items-center">
//                                                                 <div className="flex items-center mr-3">
//                                                                     <svg
//                                                                         className="w-5 h-5 mr-2"
//                                                                         fill="currentColor"
//                                                                         viewBox="0 0 24 24"
//                                                                         style={{ color: `${colors.fourthColor || '#666666'}` }}
//                                                                     >
//                                                                         <path d="M20 7h-4V5c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zM10 5h4v2h-4V5zm10 14H4V9h16v10z" />
//                                                                         <path d="M4 12h16v2H4z" />
//                                                                     </svg>
//                                                                 </div>
//                                                                 <div
//                                                                     className="text-base font-semibold"
//                                                                     style={{ color: `${colors.fourthColor || '#666666'}`, fontFamily:fontFamily.font  }}
//                                                                     // dangerouslySetInnerHTML={{ __html: `${contact.designation}` }}
//                                                                     dangerouslySetInnerHTML={{ __html: removeFontFamily(contact.designation) }}
//                                                                 />
//                                                             </div>
//                                                         )}


//                                                         {contact.mobile && (
//                                                             <div className="flex items-center">
//                                                                 <div className="flex items-center mr-3">
//                                                                     <svg
//                                                                         className="w-6 h-6 mr-2"
//                                                                         fill="currentColor"
//                                                                         viewBox="0 0 20 20"
//                                                                         style={{ color: `${colors.fourthColor || '#666666'}` }}
//                                                                     >
//                                                                         <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
//                                                                     </svg>
//                                                                 </div>
//                                                                 <div
//                                                                     className="text-base  font-semibold"
//                                                                     style={{ color: `${colors.fourthColor || '#666666'}`, fontFamily:fontFamily.font  }}
//                                                                     // dangerouslySetInnerHTML={{ __html: `${contact.mobile}` }}
//                                                                     dangerouslySetInnerHTML={{ __html: removeFontFamily(contact.mobile) }}
//                                                                 />
//                                                             </div>
//                                                         )}
//                                                     </div>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     </div>
//                                 ));
//                             })()}
//                         </div>
//                     </div>
//                 </section>
//             </div>
//         </>
//     );
// }

// export default Contact;



import React from 'react';

function Contact({ contactData, colors, fontFamily }) {
    const contacts = contactData.data;

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    return (
        <>
            <div className="">
                <section
                    className="w-[100%] flex flex-row items-start justify-center pt-0 px-5 pb-[15px] box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto"
                    style={{ backgroundColor: `${colors.tertiaryColor}` }}
                >
                    <div className="w-full flex flex-col items-start justify-start gap-[20px] max-w-full mt-6">

                        {/* =================== HEADING =================== */}
                        {contactData.groupHeading && (
                            <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-10 bg-transparent overflow-hidden">
                                <div className="flex items-center z-10 px-4">

                                    {/* Left line */}
                                    <div className="relative mr-2 sm:mr-3">
                                        <div
                                            className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                            style={{
                                                height: "4px",
                                                clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
                                                backgroundColor: `${colors.secondaryColor}`,
                                            }}
                                        ></div>
                                    </div>

                                    <h2
                                        className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-medium text-center whitespace-nowrap"
                                        style={{
                                            fontFamily: "Abril Fatface",
                                            color: `${colors.primaryColor}`,
                                        }}
                                        dangerouslySetInnerHTML={{
                                            __html: contactData.groupHeading,
                                        }}
                                    />

                                    {/* Right line */}
                                    <div className="relative ml-2 sm:ml-3">
                                        <div
                                            className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                            style={{
                                                height: "4px",
                                                clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
                                                backgroundColor: `${colors.secondaryColor}`,
                                            }}
                                        ></div>
                                    </div>

                                </div>
                            </div>
                        )}

                        {/* =================== CONTACT CATEGORIES =================== */}
                        <div className="lg:w-[60%] sm:w-full m-auto flex flex-col gap-8 max-w-full">

                            {(() => {
                                const groupedContacts = contacts.reduce((acc, contact) => {
                                    const category = contact.category || "General";
                                    if (!acc[category]) acc[category] = [];
                                    acc[category].push(contact);
                                    return acc;
                                }, {});

                                return Object.entries(groupedContacts).map(([category, categoryContacts]) => (
                                    <div key={category} className="w-full">

                                        {/* Category Header */}
                                        <div
                                            className="rounded-xl px-6 py-1 mb-2 bg-transparent text-center"
                                            style={{ border: `3px solid ${colors.fourthColor}` }}
                                        >
                                            <h4
                                                className="font-bold text-base sm:text-lg m-0 uppercase tracking-wide text-center"
                                                style={{
                                                    color: colors.fourthColor,
                                                    fontFamily: fontFamily.font,
                                                }}
                                                dangerouslySetInnerHTML={{
                                                    __html: removeFontFamily(category),
                                                }}
                                            />
                                        </div>

                                        {/* Contacts List */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 md:gap-6 mb-0 max-w-4xl mx-auto">

                                            {categoryContacts.map((contact, index) => (
                                                <div key={index} className="bg-transparent p-6">
                                                    <div className="space-y-2">

                                                        {/* NAME */}
                                                        {contact?.name?.trim() !== "" && (
                                                            <div className="flex items-center">
                                                                <svg
                                                                    className="w-6 h-6 mr-2"
                                                                    fill="currentColor"
                                                                    viewBox="0 0 20 20"
                                                                    style={{ color: colors.fourthColor }}
                                                                >
                                                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                                                </svg>

                                                                <h5
                                                                    className="font-bold text-base sm:text-lg m-0"
                                                                    style={{
                                                                        color: colors.fourthColor,
                                                                        fontFamily: fontFamily.font,
                                                                    }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: removeFontFamily(contact.name),
                                                                    }}
                                                                />
                                                            </div>
                                                        )}

                                                        {/* EMAIL */}
                                                        {contact?.email?.trim() !== "" && (
                                                            <div className="flex items-center">
                                                                <div className="mr-3"></div>
                                                                <div
                                                                    className="text-base sm:text-base break-all font-semibold"
                                                                    style={{
                                                                        color: colors.fourthColor,
                                                                        fontFamily: fontFamily.font,
                                                                    }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: removeFontFamily(contact.email),
                                                                    }}
                                                                />
                                                            </div>
                                                        )}

                                                        {/* DESIGNATION */}
                                                        {contact?.designation?.trim() !== "" && (
                                                            <div className="flex items-center">
                                                                <svg
                                                                    className="w-5 h-5 mr-2"
                                                                    fill="currentColor"
                                                                    viewBox="0 0 24 24"
                                                                    style={{ color: colors.fourthColor }}
                                                                >
                                                                    <path d="M20 7h-4V5c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zM10 5h4v2h-4V5zm10 14H4V9h16v10z" />
                                                                    <path d="M4 12h16v2H4z" />
                                                                </svg>

                                                                <div
                                                                    className="text-base sm:text-base font-semibold"
                                                                    style={{
                                                                        color: colors.fourthColor,
                                                                        fontFamily: fontFamily.font,
                                                                    }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: removeFontFamily(contact.designation),
                                                                    }}
                                                                />
                                                            </div>
                                                        )}

                                                        {/* MOBILE */}
                                                        {contact?.mobile?.trim() !== "" && (
                                                            <div className="flex items-center">
                                                                <svg
                                                                    className="w-6 h-6 mr-2"
                                                                    fill="currentColor"
                                                                    viewBox="0 0 20 20"
                                                                    style={{ color: colors.fourthColor }}
                                                                >
                                                                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                                                </svg>

                                                                <div
                                                                    className="text-base sm:text-base font-semibold"
                                                                    style={{
                                                                        color: colors.fourthColor,
                                                                        fontFamily: fontFamily.font,
                                                                    }}
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: removeFontFamily(contact.mobile),
                                                                    }}
                                                                />
                                                            </div>
                                                        )}

                                                    </div>
                                                </div>
                                            ))}

                                        </div>
                                    </div>
                                ));
                            })()}

                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}

export default Contact;
