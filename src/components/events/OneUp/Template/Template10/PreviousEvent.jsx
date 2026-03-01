// import React, { useState } from 'react';
// import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
// import CloseIcon from '@mui/icons-material/Close';
// import ImageViewer from './ImageViewer';
// import Image from 'next/image';
// import getYouTubeID from 'get-youtube-id';
// import LiteYouTubeEmbed from 'react-lite-youtube-embed';
// import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

// const Transition = React.forwardRef(function Transition(props, ref) {
//     return <Slide direction="up" ref={ref} {...props} />;
// });

// const PreviousEvent = ({ events, colors }) => {
//     const data = events.data;
//     const [showSnackBar, setShowSnackBar] = useState(false);
//     const [img, setImg] = useState();

//     const handleImage = (img) => {
//         setImg(img);
//         setShowSnackBar(true);
//     };

//     return (
//         <div>
//             <section
//                 className=" self-stretch flex flex-row items-center justify-center pb-16 pr-[21px] pl-5 box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto"
//                 aria-label="Event Gallery"
//             >
//                 <div className="w-full flex flex-col items-center justify-center gap-[17px] max-w-full center mt-16">
//                     {/* Heading */}
//                     {/* ******************* */}
//                     {events.groupHeading && (
//                         <div className="self-stretch flex flex-col items-center justify-center pt-0 px-0 pb-[11px] box-border gap-[22px] max-w-full">
//                             <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-start md:justify-center lg:w-full lg:max-w-full lg:flex-wrap ">
//                                 <div className="hidden md:flex flex-col items-center justify-center mt-4 box-border min-w-[175px] max-w-[300px] md:flex-1">
//                                     {' '}
//                                     <div
//                                         className="self-stretch h-px relative box-border border-t-[2px] border-solid"
//                                         style={{
//                                             borderColor: `${colors.primaryColor || '#deeppink'}`,
//                                         }}
//                                     />
//                                 </div>
//                                 <div className="w-auto max-w-[700px]">
//                                     <h3
//                                         className="self-stretch relative   m-auto text-center w-auto "
//                                         // style={{ color: `${colors.primaryColor}` }}
//                                         dangerouslySetInnerHTML={{ __html: `${events.groupHeading}` }}
//                                     />
//                                 </div>
//                                 <div className="hidden md:flex flex-col items-center justify-center mt-4 box-border min-w-[170px] max-w-[300px] md:flex-1">
//                                     <div
//                                         className="self-stretch h-px relative box-border border-t-[2px] border-solid"
//                                         style={{
//                                             borderColor: `${colors.primaryColor || '#deeppink'}`,
//                                         }}
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     )}
//                     {/* ******************* */}

//                     <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-center justify-center py-0 px-4 box-border max-w-full m-auto">
//                         <p
//                             className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${events.description}`,
//                             }}
//                         />
//                     </div>
//                     <div className="self-stretch flex flex-wrap items-center justify-center gap-[2rem] max-w-full text-center text-base text-white w-full m-auto">
//                         <div className="self-stretch grid grid-cols-2 sm:grid-cols-3 items-center justify-center gap-[2%] md:gap-[2%] max-w-full lg:w-[90%] m-auto">
//                             {data.slice(0, 3).map((item, index1) => (
//                                 <div
//                                     key={index1}
//                                     className="relative rounded-sm self-stretch flex-1 rounded-8xs cursor-pointer overflow-hidden lg:h-auto "
//                                     aria-label={`Image ${index1 + 1}`}
//                                 >
//                                     {item.fileType === 'image' ? (
//                                         <Image
//                                             width={1000}
//                                             height={1000}
//                                             className="object-cover w-full h-full"
//                                             loading="lazy"
//                                             alt={`Image ${index1 + 1}`}
//                                             src={item.image}
//                                             onClick={() => handleImage(item.image)}
//                                         />
//                                     ) : (
//                                         <div className="relative w-full h-full">
//                                             {item.fileType === 'video' && (
//                                                 <div className="relative w-full h-full">
//                                                     <LiteYouTubeEmbed id={getYouTubeID(item?.videoUrl)} title="" />
//                                                 </div>
//                                             )}
//                                         </div>
//                                     )}
//                                 </div>
//                             ))}
//                         </div>

//                         {/* ******************************** */}
//                         <div className="self-stretch grid grid-cols-2 sm:grid-cols-3 items-center justify-center gap-[2%] md:gap-[1%] md:max-w-full m-auto lg:w-[90%]">
//                             {data.slice(2).map((item, index2) => (
//                                 <div
//                                     key={index2}
//                                     // className="rounded-sm self-stretch relative cursor-pointer
//                                     //     max-w-full max-h-full lg:h-auto"
//                                     className="relative rounded-sm self-stretch flex-1 rounded-8xs cursor-pointer overflow-hidden lg:h-auto border-2 border-solid border-red-700"
//                                     aria-label={`Image ${index2 + 3}`}
//                                 >
//                                     {item.fileType === 'image' ? (
//                                         <Image
//                                             width={1000}
//                                             height={1000}
//                                             className="object-cover w-full h-auto"
//                                             loading="lazy"
//                                             alt={`Image ${index2 + 3}`}
//                                             src={item.image}
//                                             onClick={() => handleImage(item.image)}
//                                         />
//                                     ) : (
//                                         <div className="relative w-full h-full ">
//                                             {item.fileType === 'video' && (
//                                                 <div className="relative w-full h-full">
//                                                     <LiteYouTubeEmbed id={getYouTubeID(item?.videoUrl)} title="" />
//                                                 </div>
//                                             )}
//                                         </div>
//                                     )}
//                                 </div>
//                             ))}
//                         </div>

//                         {/* ********************************* */}
//                         <Dialog
//                             open={showSnackBar}
//                             onClose={() => setShowSnackBar(false)}
//                             fullScreen
//                             TransitionComponent={Transition}
//                         >
//                             <DialogContent>
//                                 <ImageViewer image={img} data={data} />
//                             </DialogContent>

//                             <IconButton
//                                 onClick={() => setShowSnackBar(false)}
//                                 autoFocus
//                                 sx={{
//                                     position: 'absolute',
//                                     top: -8,
//                                     right: -10,
//                                     color: 'white',
//                                 }}
//                             >
//                                 <CloseIcon color="success" style={{ color: 'black' }} />
//                             </IconButton>
//                         </Dialog>
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default PreviousEvent;


import React from 'react';
import Image from 'next/image';
import getYouTubeID from 'get-youtube-id';
import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

const PreviousEvent = ({ events, colors }) => {
    const data = events.data;

    return (
        <section
            className="self-stretch flex flex-row items-center justify-center pb-10 px-5 max-w-full m-auto"
            aria-label="Previous Events"
        >
            <div className="w-full flex flex-col items-center gap-6 mt-4">

                {/* ===== Heading ===== */}
                {events.groupHeading && (
                    <div className="self-stretch flex flex-col items-center justify-center pt-0 px-0 pb-[11px] box-border gap-[22px] max-w-full">
                        <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-start md:justify-center lg:w-full lg:max-w-full lg:flex-wrap ">
                            <div className="hidden md:flex flex-col items-center justify-center mt-4 box-border min-w-[175px] max-w-[300px] md:flex-1">
                                {' '}
                                <div
                                    className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                    style={{
                                        borderColor: `${colors.primaryColor || '#deeppink'}`,
                                    }}
                                />
                            </div>
                            <div className="w-auto max-w-[700px]">
                                <h3
                                    className="self-stretch relative   m-auto text-center w-auto "
                                    // style={{ color: `${colors.primaryColor}` }}
                                    dangerouslySetInnerHTML={{ __html: `${events.groupHeading}` }}
                                />
                            </div>
                            <div className="hidden md:flex flex-col items-center justify-center mt-4 box-border min-w-[170px] max-w-[300px] md:flex-1">
                                <div
                                    className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                    style={{
                                        borderColor: `${colors.primaryColor || '#deeppink'}`,
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* ===== Description ===== */}
                <div className="lg:w-[70%] w-full px-4">
                    <p
                        className="font-semibold text-justify"
                        dangerouslySetInnerHTML={{ __html: events.description }}
                    />
                </div>

                {/* ===== Grid ===== */}
                <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-6 lg:w-[90%]">

                    {data.map((item, index) => (
                        <div
                            key={index}
                            className="relative overflow-hidden cursor-pointer group rounded-sm"
                        >
                            {/* ===== IMAGE ===== */}
                            {item.fileType === 'image' ? (
                                <>
                                    <div className='aspect-video'>
                                        <Image
                                        src={item.image}
                                        alt={`Event ${index + 1}`}
                                        width={1000}
                                        height={1000}
                                        className="w-full h-full object-fit transition duration-300 group-hover:blur-sm"
                                        loading="lazy"
                                    />
                                    </div>

                                    {/* ===== Hover Overlay ===== */}
                                    <div
                                        className="absolute inset-0 flex items-center justify-center
                                        bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300"
                                    >
                                        <button
                                            onClick={() => window.open(item.eventLink, '_blank')}
                                            className="text-white text-lg font-semibold px-6 py-2
                                            border border-white hover:bg-white hover:text-black transition"
                                        >
                                            Listen Now
                                        </button>
                                    </div>
                                </>
                            ) : (
                                /* ===== VIDEO ===== */
                                <LiteYouTubeEmbed
                                    id={getYouTubeID(item.videoUrl)}
                                    title="Event Video"
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PreviousEvent;

