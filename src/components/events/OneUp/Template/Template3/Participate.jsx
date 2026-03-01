// import React, { useState } from 'react';
// import { LiaNotesMedicalSolid } from 'react-icons/lia';

// const Participate = ({ participate, colors }) => {
//     return (
//         <>
//             <section className="px-4 pt-8 pb-16 md:px-24 md:py-11 relative flex flex-col items-center justify-center md:max-w-full text-black font-noto-sans">
//                 <div
//                     className="w-full h-full absolute !m-[0] top-[0px] right-[0px] bottom-[0px] left-[0px] z-[1] "
//                     style={{ background: `${colors.tertiaryColor || '#deeppink'}` }}
//                 />
//                 <div className="w-[1000px] flex flex-row items-center justify-center max-w-full">
//                     <h1
//                         className="m-0 w-[500px] relative text-inherit uppercase font-semibold font-inherit inline-block shrink-0 max-w-full z-[2] text-4xl text-center"
//                         dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
//                     />
//                 </div>
//                 <div className=" self-stretch flex flex-col items-start justify-start gap-[55px] max-w-full text-darkslategray-100 mq750:gap-[27px] m-auto lg:w-[90%] sm:w-full mt-4 text-justify">
//                     <h2
//                         className="self-stretch relative z-[2] text-2xl "
//                         dangerouslySetInnerHTML={{ __html: participate.heading }}
//                     />

//                     <div className="md:w-full sm:w-full flex flex-row items-center justify-center py-0 px-2 box-border max-w-full text-md text-black z-[2] ">
//                         <div className="w-full flex flex-col items-center justify-center gap-4 max-w-full m-auto ">
//                             <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 items-center justify-center gap-5 w-[100%] m-auto">
//                                 {participate.data.map((item, index) => (
//                                     <div key={index} className="lg:w-[70%] m-auto">
//                                         <div className="flex gap-4  border-2 border-solid p-2">
//                                             <div>
//                                                 <LiaNotesMedicalSolid className="text-4xl" />
//                                             </div>

//                                             <div className="w-full">
//                                                 <p
//                                                     className="line-clamp-4 relative font-medium text-md text-justify"
//                                                     dangerouslySetInnerHTML={{ __html: item }}
//                                                 />
//                                                 <button
//                                                     className="mt-2 text-red-500"
//                                                     onClick={() => handleReadMore(item)}
//                                                 >
//                                                     Read More
//                                                 </button>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>
//         </>
//     );
// };

// export default Participate;

import React, { useState } from 'react';
import { LiaNotesMedicalSolid } from 'react-icons/lia';

const Participate = ({ participate, colors }) => {
    const [expanded, setExpanded] = useState(Array(participate.data.length).fill(false));

    const handleReadMore = (index) => {
        setExpanded((prevExpanded) => {
            const newExpanded = [...prevExpanded];
            newExpanded[index] = !newExpanded[index];
            return newExpanded;
        });
    };

    return (
        <>
            <section className="px-4 pt-8 pb-16 md:px-24 md:py-11 relative flex flex-col items-center justify-center md:max-w-full text-black font-noto-sans">
                <div
                    className="w-full h-full absolute top-0 right-0 bottom-0 left-0 z-1"
                    style={{ background: colors.tertiaryColor || '#deeppink' }}
                />
                <div className="w-[1000px] flex flex-row items-center justify-center max-w-full">
                    <h1
                        className="m-0 w-[500px] relative text-inherit uppercase font-semibold inline-block shrink-0 max-w-full z-2 text-4xl text-center"
                        dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
                    />
                </div>
                <div className="self-stretch flex flex-col items-start justify-start gap-14 max-w-full text-darkslategray-100  m-auto lg:w-[90%] sm:w-full mt-4 text-justify">
                    <h2
                        className="self-stretch relative z-2 text-2xl"
                        dangerouslySetInnerHTML={{ __html: participate.heading }}
                    />
                    <div className="md:w-full sm:w-full flex flex-row items-center justify-center py-0 px-2 box-border max-w-full text-md text-black z-2">
                        <div className="lg:w-[70%] flex flex-col items-center justify-center gap-4 max-w-full m-auto">
                            <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 items-center justify-center gap-10 w-full m-auto ">
                                {participate.data.map((item, index) => (
                                    <div key={index} className="lg:w-full m-auto">
                                        <div
                                            className="flex gap-4 rounded-lg p-4 shadow-lg scale-105 h-full"
                                            style={{
                                                background: `linear-gradient(180deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                                            }}
                                        >
                                            <div className="w-full ">
                                                <div className="flex items-center justify-center mb-4">
                                                    <LiaNotesMedicalSolid className="text-4xl text-center" />
                                                </div>
                                                <p
                                                    className={`relative font-medium text-sm text-justify text-white ${
                                                        expanded[index] ? '' : 'line-clamp-4'
                                                    }`}
                                                    dangerouslySetInnerHTML={{ __html: item }}
                                                />
                                                <button
                                                    className="mt-2 text-red-600 hover:text-red-700 hover:underline  transition-colors duration-300 text-sm"
                                                    onClick={() => handleReadMore(index)}
                                                    // style={{
                                                    //     color: `linear-gradient(180deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                                                    // }}
                                                >
                                                    {expanded[index] ? 'Show Less' : 'Read More'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Participate;
