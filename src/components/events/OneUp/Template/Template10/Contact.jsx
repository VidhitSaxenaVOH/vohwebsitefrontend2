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



// import React from 'react';

// function Contact({ contactData, colors, fontFamily }) {
//     const contacts = contactData.data;
//     console.log("Contact fonts: ", fontFamily)
//     return (
//         <>
//             <div className="">
//                 <section className="w-[100%] flex flex-row items-start justify-center pt-0 px-5 pb-[15px] box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto"
//                 style={{backgroundColor:`${colors.tertiaryColor}`}}
//                 >
//                     {/* reduced gap from 49px → 20px */}
//                     <div className="w-full flex flex-col items-start justify-start gap-[20px] max-w-full mt-6">
//                         {/* ******************* */}
//                         {contactData.groupHeading && (
//                             <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: contactData.groupHeading }}
//                             />

//                             {/* Center bold blue title */}
//                             <div className="flex items-center z-10 px-4">
//                                 {/* Left line */}
//                                 <div className="relative mr-2 sm:mr-3">
//                                     <div
//                                         className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
//                                         style={{
//                                             height: "4px",
//                                             clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
//                                             backgroundColor: `${colors.secondaryColor}`
//                                         }}
//                                     ></div>
//                                 </div>

//                                 <h2
//                                     className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold text-[#012CDB] text-center whitespace-nowrap"
//                                     style={{ fontFamily: "Playfair Display" }}
//                                     dangerouslySetInnerHTML={{ __html: contactData.groupHeading }}
//                                 />

//                                 {/* Right line */}
//                                 <div className="relative ml-2 sm:ml-3">
//                                     <div
//                                         className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
//                                         style={{
//                                             height: "4px",
//                                             clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
//                                             backgroundColor: `${colors.secondaryColor}`
//                                         }}
//                                     ></div>
//                                 </div>
//                             </div>
//                         </div>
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
//                                             className="rounded-xl px-6 py-1 mb-2 bg-transparent text-left"
//                                             style={{ border: `3px solid ${colors.secondaryColor || '#333333'}` }}
//                                         >
//                                             <h4
//                                                 className="font-bold text-lg m-0 uppercase tracking-wide text-left"
//                                                 style={{ color: colors.secondaryColor || '#333333' }}
//                                                 dangerouslySetInnerHTML={{ __html: category }}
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
//                                                                     style={{ color: `${colors.secondaryColor || '#666666'}` }}
//                                                                 >
//                                                                     <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
//                                                                 </svg>
//                                                             </div>
//                                                             <h5
//                                                                 className="font-bold text-lg m-0"
//                                                                 style={{ color: `${colors.secondaryColor || '#333333'}` }}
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
//                                                                         style={{ color: `${colors.secondaryColor || '#666666'}` }}
//                                                                     >
//                                                                         <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
//                                                                         <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
//                                                                     </svg>
//                                                                 </div>
//                                                                 <div
//                                                                     className="text-base break-all font-semibold"
//                                                                     style={{ color: `${colors.secondaryColor || '#666666'}` }}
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
//                                                                         style={{ color: `${colors.secondaryColor || '#666666'}` }}
//                                                                     >
//                                                                         <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
//                                                                     </svg>
//                                                                 </div>
//                                                                 <div
//                                                                     className="text-base  font-semibold"
//                                                                     style={{ color: `${colors.secondaryColor || '#666666'}` }}
//                                                                     dangerouslySetInnerHTML={{ __html: `${contact.mobile}` }}
//                                                                 />
//                                                             </div>
//                                                         )}

//                                                          {/* {contact.designation && (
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
