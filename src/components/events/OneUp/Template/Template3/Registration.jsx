// import React from 'react';
// import Link from 'next/link';
// // const registrationPackages = [
// //     {
// //         type: 'INDIVIDUAL',
// //         registrationFee: '1000 Rs',
// //         eventFee: '1500 Rs',
// //         earlyBirdOffer: 'Early Bird Offer',
// //         totalEventFee: 'Save My Seat',
// //     },
// //     {
// //         type: 'STUDENTS',
// //         registrationFee: '1000 Rs',
// //         eventFee: '1000 Rs',
// //         earlyBirdOffer: 'Early Bird Offer',
// //         totalEventFee: 'Save My Seat',
// //     },
// //     {
// //         type: 'GROUP OF 3',
// //         registrationFee: '1000 Rs',
// //         eventFee: '3000 Rs',
// //         earlyBirdOffer: 'Early Bird Offer',
// //         totalEventFee: 'Save My Seat',
// //     },
// //     {
// //         type: 'INDIVIDUAL',
// //         registrationFee: '1000 Rs',
// //         eventFee: '1500 Rs',
// //         earlyBirdOffer: 'Early Bird Offer',
// //         totalEventFee: 'Save My Seat',
// //     },
// //     {
// //         type: 'STUDENTS',
// //         registrationFee: '1000 Rs',
// //         eventFee: '1000 Rs',
// //         earlyBirdOffer: 'Early Bird Offer',
// //         totalEventFee: 'Save My Seat',
// //     },
// //     {
// //         type: 'GROUP OF 3',
// //         registrationFee: '1000 Rs',
// //         eventFee: '3000 Rs',
// //         earlyBirdOffer: 'Early Bird Offer',
// //         totalEventFee: 'Save My Seat',
// //     },
// // ];

// const Registration = ({ registerData, colors }) => {
//     const registration = registerData.data;

//     return (
//         <>
//             <div className="self-stretch flex flex-row items-start justify-center py-0 px-5 box-border max-w-full text-left mb-10 rounded-md">
//                 <div className="w-[900px] flex flex-col items-start justify-start gap-[23.1px] max-w-full">
//                     <div className="self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full">
//                         <h2
//                             className="w-[80%] relative text-inherit uppercase font-inherit whitespace-pre-wrap inline-block m-auto text-center font-bold text-[2rem]"
//                             dangerouslySetInnerHTML={{ __html: `${registerData.groupHeading}` }}
//                         />
//                     </div>
//                     <div className="w-[800px] m-auto grid grid-cols-3 justify-center align-center gap-5 mt-5">
//                         {registration.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="bg-white pt-6 p-4 shadow-md text-center h-[300px] border-2 border-solid border-red-500 rounded-md"
//                             >
//                                 <h2
//                                     className="text-2xl font-bold uppercase"
//                                     dangerouslySetInnerHTML={{ __html: `${item.heading}` }}
//                                 />
//                                 <p className="text-gray-500 mt-8 text-xl font-bold">{item.registrationFee}</p>
//                                 <p className="line-through text-red-500 mt-2 text-xl font-bold">{/* 1000 Rs */}</p>
//                                 <p className="font-bold mt-4 text-gray-300 text-xl">Event fee</p>
//                                 <p className=" text-gray-500 font-text-3 mt-4">{/* Early Bird Offer */}</p>
//                                 <Link href={item.registrationLink}>
//                                     <button
//                                         className="text-md w-[80%] mt-12 px-4 py-2 text-white transition duration-300 ease-in-out bg-[transparent] self-stretch rounded-md box-border font-text-3"
//                                         style={{
//                                             background: `linear-gradient(90deg, ${colors.primaryColor}, #022b43)`,
//                                         }}
//                                     >
//                                         Save My Seat
//                                     </button>

//                                 </Link>

//                                 <div className="w-full object-cover flex gap-2">
//                                 {/* <div className="flex items-center justify-center h-screen border-2 border-solid"> */}
//                                         {/* <div className="w-32 h-32 rounded-full border-2 border-solid border-red-500"></div> */}
//                                     {/* </div> */}
//                                 {/* <div className="w-8 h-8 border-2 border-solid border-red-400 rounded-full bg-white mb-4 border-b-0"></div>
//                                     <div className="w-8 h-8 border-2 border-solid border-red-400 rounded-full bg-white"\
//                                     style={{clipPath: `ellipse(50% 100% at 50% 100%)`}}></div>
//                                     <div className="w-8 h-8 border-2 border-solid border-red-400 rounded-full bg-white"></div>
//                                     <div className="w-8 h-8 border-2 border-solid border-red-400 rounded-full bg-white"></div>
//                                     <div className="w-8 h-8 border-2 border-solid border-red-400 rounded-full bg-white"></div>
//                                     <div className="w-8 h-8 border-2 border-solid border-red-400 rounded-full bg-white"></div> */}
//                             </div>
//                          </div>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// };

// export default Registration;

import { React } from 'react';
import Link from 'next/link';

const Registration = ({ registerData, colors }) => {
    const registration = registerData.data;

    return (
        <div id="registration">
            <section className="self-stretch flex flex-row items-start justify-center py-0 px-5 box-border max-w-full text-left mb-12">
                <div className="w-[900px] flex flex-col items-start justify-start gap-[23.1px] max-w-full">
                    <div className="self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full">
                        <h2
                            className="relative text-inherit uppercase font-inherit whitespace-pre-wrap inline-block m-auto text-center font-bold"
                            style={{
                                color: `${colors.primaryColor || '#deeppink'}`,
                                fontSize: '2rem', // Manually set font size equivalent to Tailwind's text-4xl (36px)
                            }}
                            dangerouslySetInnerHTML={{ __html: `${registerData.groupHeading}` }}
                        />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 justify-center align-center gap-5 w-[90%] mt-5 m-auto">
                        {/* {registrationPackages.map((card, index) => ( */}
                        {registration.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-lg p-4 shadow-md text-center hover:shadow-2xl transition duration-300"
                            >
                                <h2
                                    className="text-2xl font-bold uppercase"
                                    dangerouslySetInnerHTML={{ __html: `${item.heading}` }}
                                />
                                {/* {card.type}</h2> */}
                                <p className="text-gray-500 mt-8 text-xl font-bold">
                                    {/* Registration fee */}
                                    {item.registrationFee}
                                </p>
                                <p className="line-through text-red-500 mt-2 text-xl font-bold">
                                    {/* 1000 Rs */}
                                    {/* {card.eventFee} */}
                                </p>
                                <p className="font-bold mt-4 text-gray-500 text-xl">Event fee</p>
                                {/* <p className="text-xl font-bold text-blue-400 mt-4">1500 Rs</p> */}
                                <p className=" text-gray-500 font-text-3 mt-4">
                                    {/* Early Bird Offer */}
                                    {/* {card.earlyBirdOffer} */}
                                </p>
                                <Link href={item.registrationLink}>
                                    <button
                                        className="text-md w-[80%] mt-12 mb-6 px-4 py-2 text-white transition duration-300 ease-in-out bg-[transparent] self-stretch hover:shadow-[0px_4px_4px_rgba(0,_0,_0,_0.25)] rounded-md  box-border font-text-3"
                                        style={{
                                            background: `linear-gradient(90deg, ${colors.primaryColor}, #022b43)`,
                                        }}
                                    >
                                        {/* Save My Seat */}
                                        Save My Seat
                                    </button>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Registration;
