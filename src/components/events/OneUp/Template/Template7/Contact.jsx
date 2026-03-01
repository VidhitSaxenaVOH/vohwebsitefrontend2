// import React from 'react';

// function Contact({ contactData, colors, fontFamily }) {
//     const contacts = contactData.data;
//     // console.log("Contact fonts: ", fontFamily)
//     return (
//         <>
//             <div className="">
//                 <section className="w-[100%] flex flex-row items-start justify-center pt-0 px-5 pb-[15px] box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto"
//                     style={{ backgroundColor: `${colors.tertiaryColor}` }}
//                 >
//                     {/* reduced gap from 49px → 20px */}
//                     <div className="w-full flex flex-col items-start justify-start gap-[20px] max-w-full mt-2">
//                         {/* ******************* */}
//                         {contactData.groupHeading && (
//                             <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent">
//                                 <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//                                     {/* Left sidebar element */}
//                                     <div
//                                         className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-6 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
//                                         style={{ backgroundColor: colors.secondaryColor }}
//                                     />

//                                     <h1
//                                         className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
//                                         style={{
//                                             fontFamily: "Cinzel",
//                                             color: colors.fourthColor
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: contactData.groupHeading }}
//                                     />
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
//                                                 className="font-bold  text-sm sm:text-lg m-0 uppercase tracking-wide text-center"
//                                                 style={{ color: colors.fourthColor || '#333333' }}
//                                                 dangerouslySetInnerHTML={{ __html: category }}
//                                             />

//                                         </div>


//                                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2 sm:gap-6 mb-0 max-w-4xl mx-auto">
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
//                                                                 className="font-bold text-sm sm:text-lg m-0"
//                                                                 style={{ color: `${colors.fourthColor || '#333333'}` }}
//                                                                 dangerouslySetInnerHTML={{ __html: `${contact.name}` }}
//                                                             />
//                                                         </div>

//                                                         {contact.email && (
//                                                             <div className="flex items-center">
//                                                                 <div className="flex items-center mr-3">
//                                                                     <svg
//                                                                         className="w-6 h-6 mr-2"
//                                                                         fill="currentColor"
//                                                                         viewBox="0 0 20 20"
//                                                                         style={{ color: `${colors.fourthColor || '#666666'}` }}
//                                                                     >
//                                                                         <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
//                                                                         <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
//                                                                     </svg>
//                                                                 </div>
//                                                                 <div
//                                                                     className="text-sm sm:text-base break-all font-semibold"
//                                                                     style={{ color: `${colors.fourthColor || '#666666'}` }}
//                                                                     dangerouslySetInnerHTML={{ __html: `${contact.email}` }}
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
//                                                                     className="text-sm sm:text-base  font-semibold"
//                                                                     style={{ color: `${colors.fourthColor || '#666666'}` }}
//                                                                     dangerouslySetInnerHTML={{ __html: `${contact.mobile}` }}
//                                                                 />
//                                                             </div>
//                                                         )}

//                                                         {/* {contact.designation && (
//                                                             <div className="flex items-center">
//                                                                 <div className="flex items-center mr-3">
//                                                                     <svg 
//                                                                         className="w-5 h-5 mr-2" 
//                                                                         fill="currentColor" 
//                                                                         viewBox="0 0 20 20"
//                                                                         style={{ color: `${colors.secondaryColor || '#666666'}` }}
//                                                                     >
//                                                                         <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
//                                                                     </svg>
//                                                                 </div>
//                                                                 <div 
//                                                                     className="text-base  font-semibold"
//                                                                     style={{ color: `${colors.secondaryColor || '#666666'}` }}
//                                                                     dangerouslySetInnerHTML={{ __html: `${contact.designation}` }}
//                                                                 />
//                                                             </div>
//                                                         )}  */}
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
    // console.log("Contact fonts: ", fontFamily)
    return (
        <>
            <div className="">
                <section className="w-[100%] flex flex-row items-start justify-center pt-0 px-5 pb-[15px] box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto"
                    style={{ backgroundColor: `${colors.tertiaryColor}` }}
                >
                    {/* reduced gap from 49px → 20px */}
                    <div className="w-full flex flex-col items-start justify-start gap-[20px] max-w-full mt-2">
                        {/* ******************* */}
                        {contactData.groupHeading && (
                            <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent">
                                <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                                    {/* Left sidebar element */}
                                    <div
                                        className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-6 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
                                        style={{ backgroundColor: colors.secondaryColor }}
                                    />

                                    <h1
                                        className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
                                        style={{
                                            fontFamily: "Cinzel",
                                            color: colors.fourthColor
                                        }}
                                        dangerouslySetInnerHTML={{ __html: contactData.groupHeading }}
                                    />
                                </div>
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
                        <div className="lg:w-[60%] sm:w-full m-auto flex flex-col gap-8 max-w-full">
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
                                            style={{ border: `3px solid ${colors.fourthColor || '#333333'}` }}
                                        >
                                            <h4
                                                className="font-bold  text-sm sm:text-lg m-0 uppercase tracking-wide text-center"
                                                style={{ color: colors.fourthColor || '#333333' }}
                                                dangerouslySetInnerHTML={{ __html: category }}
                                            />

                                        </div>


                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2 sm:gap-6 mb-0 max-w-4xl mx-auto">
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
                                                                    style={{ color: `${colors.fourthColor || '#666666'}` }}
                                                                >
                                                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                                                </svg>
                                                            </div>
                                                            <h5
                                                                className="font-bold text-sm sm:text-lg m-0"
                                                                style={{ color: `${colors.fourthColor || '#333333'}` }}
                                                                dangerouslySetInnerHTML={{ __html: `${contact.name}` }}
                                                            />
                                                        </div>

                                                        {contact.email && (
                                                            <a 
                                                                href={`mailto:${contact.email}`}
                                                                className="flex items-center hover:opacity-80 transition-opacity cursor-pointer"
                                                            >
                                                                <div className="flex items-center mr-3">
                                                                    <svg
                                                                        className="w-6 h-6 mr-2"
                                                                        fill="currentColor"
                                                                        viewBox="0 0 20 20"
                                                                        style={{ color: `${colors.fourthColor || '#666666'}` }}
                                                                    >
                                                                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                                                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                                                    </svg>
                                                                </div>
                                                                <div
                                                                    className="text-sm sm:text-base break-all font-semibold hover:underline"
                                                                    style={{ color: `${colors.fourthColor || '#666666'}` }}
                                                                    dangerouslySetInnerHTML={{ __html: `${contact.email}` }}
                                                                />
                                                            </a>
                                                        )}

                                                        {contact.mobile && (
                                                            <a 
                                                                href={`tel:${contact.mobile}`}
                                                                className="flex items-center hover:opacity-80 transition-opacity cursor-pointer"
                                                            >
                                                                <div className="flex items-center mr-3">
                                                                    <svg
                                                                        className="w-6 h-6 mr-2"
                                                                        fill="currentColor"
                                                                        viewBox="0 0 20 20"
                                                                        style={{ color: `${colors.fourthColor || '#666666'}` }}
                                                                    >
                                                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                                                    </svg>
                                                                </div>
                                                                <div
                                                                    className="text-sm sm:text-base  font-semibold hover:underline"
                                                                    style={{ color: `${colors.fourthColor || '#666666'}` }}
                                                                    dangerouslySetInnerHTML={{ __html: `${contact.mobile}` }}
                                                                />
                                                            </a>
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
                    </div>
                </section>
            </div>
        </>
    );
}

export default Contact;