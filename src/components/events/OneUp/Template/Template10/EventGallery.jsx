import React, { useState } from 'react';
import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ImageViewer from './ImageViewer';
import Image from 'next/image';
// Removed unused import: import { EventGalleryBreakPoint } from '@/constants/home';
import getYouTubeID from 'get-youtube-id';
import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const EventGallery = ({ gallery, colors }) => {
    const data = gallery.data;
    // console.log(data);

    const [showSnackBar, setShowSnackBar] = useState(false);
    const [img, setImg] = useState();

    const handleImage = (img) => {
        setImg(img);
        setShowSnackBar(true);
    };

    return (
        <div className="">
            <section
                className=" self-stretch flex flex-row items-center justify-center pb-16 pr-[21px] pl-5 box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto"
                aria-label="Event Gallery"
            >
                <div className="w-full flex flex-col items-center justify-center gap-[17px] max-w-full center mt-16">
                    {/* Heading */}
                    {/* ******************* */}
                    {gallery.groupHeading && (
                        <div className="self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6">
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
                                        dangerouslySetInnerHTML={{ __html: `${gallery.groupHeading}` }}
                                    />
                                </div>
                                <div className="flex flex-col items-center justify-center box-border min-w-[170px] max-w-[300px] md:flex-1">
                                    <div
                                        className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                        style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                    {/* ******************* */}
                    <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-center justify-center py-0 px-4 box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${gallery.description}`,
                            }}
                        />
                    </div>

                    {/* <div className="gap-10 max-w-full text-center text-base text-white w-full m-auto"> */}
                    <div className="flex flex-wrap justify-center w-full mt-6 gap-8">
                        {data.slice(0, 3).map((item, index1) => (
                            <div
                                key={index1}
                                className="relative flex flex-col items-center justify-center overflow-hidden w-[30%] cursor-pointer"
                            >
                                {item.fileType === 'image' ? (
                                    <Image
                                        width={1000}
                                        height={1000}
                                        className="object-cover w-full h-full"
                                        loading="lazy"
                                        alt={`Image ${index1 + 1}`}
                                        src={item.image}
                                        onClick={() => handleImage(item.image)}
                                    />
                                ) : (
                                    <div className="relative w-full h-full">
                                        {item.fileType === 'video' && (
                                            <div className="relative w-full h-full">
                                                <LiteYouTubeEmbed id={getYouTubeID(item?.videoUrl)} title="" />
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* ******************************** */}

                    <div className="flex flex-wrap justify-center w-full mt-6 gap-8">
                        {data.slice(3).map((item, index2) => (
                            <div
                                key={index2}
                                className="relative flex flex-col items-center justify-center overflow-hidden  w-[30%] cursor-pointer"
                            >
                                {item.fileType === 'image' ? (
                                    <Image
                                        width={1000}
                                        height={1000}
                                        className="object-cover w-full h-auto"
                                        loading="lazy"
                                        alt={`Image ${index2 + 3}`}
                                        src={item.image}
                                        onClick={() => handleImage(item.image)}
                                    />
                                ) : (
                                    <div className="relative w-full h-full">
                                        {item.fileType === 'video' && (
                                            <div className="relative w-full h-full">
                                                <LiteYouTubeEmbed id={getYouTubeID(item?.videoUrl)} title="" />
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* ********************************* */}

                    <Dialog
                        open={showSnackBar}
                        onClose={() => setShowSnackBar(false)}
                        fullScreen
                        TransitionComponent={Transition}
                    >
                        <DialogContent>
                            <ImageViewer image={img} data={data} />
                        </DialogContent>

                        <IconButton
                            onClick={() => setShowSnackBar(false)}
                            autoFocus
                            sx={{
                                position: 'absolute',
                                top: -8,
                                right: -10,
                                color: 'white',
                            }}
                        >
                            <CloseIcon color="success" style={{ color: 'black' }} />
                        </IconButton>
                    </Dialog>
                    {/* </div> */}
                </div>
            </section>
        </div>
    );
};

export default EventGallery;



// import React from 'react';
// import Image from 'next/image';
// import getYouTubeID from 'get-youtube-id';
// import LiteYouTubeEmbed from 'react-lite-youtube-embed';
// import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

// const EventGallery = ({ gallery, colors }) => {
//     const data = gallery.data;

//     return (
//         <section
//             className="self-stretch flex flex-row items-center justify-center pb-16 px-5 max-w-full m-auto"
//             aria-label="Event Gallery"
//         >
//             <div className="w-full flex flex-col items-center gap-6 mt-16">

//                 {/* ===== Heading ===== */}
//                 {gallery.groupHeading && (
//                     <div className="self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6">
//                         <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto">
//                             <div className="flex flex-col items-center justify-center box-border min-w-[175px] max-w-[300px] md:flex-1">
//                                 <div
//                                     className="self-stretch h-px relative box-border border-t-[2px] border-solid"
//                                     style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
//                                 />
//                             </div>
//                             <div className="w-auto max-w-[700px] ">
//                                 <h3
//                                     className="self-stretch relative m-auto text-center w-auto"
//                                     // style={{ color: `${colors.primaryColor}` }}
//                                     dangerouslySetInnerHTML={{ __html: `${gallery.groupHeading}` }}
//                                 />
//                             </div>
//                             <div className="flex flex-col items-center justify-center box-border min-w-[170px] max-w-[300px] md:flex-1">
//                                 <div
//                                     className="self-stretch h-px relative box-border border-t-[2px] border-solid"
//                                     style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
//                                 />
//                             </div>
//                         </div>
//                     </div>
//                 )}

//                 {/* ===== Description ===== */}
//                 <div className="lg:w-[70%] w-full px-4">
//                     <p
//                         className="font-semibold text-justify"
//                         dangerouslySetInnerHTML={{ __html: gallery.description }}
//                     />
//                 </div>

//                 {/* ===== Gallery Grid ===== */}
//                 <div className="flex flex-wrap justify-center w-full gap-8 mt-6">
//                     {data.map((item, index) => (
//                         <div
//                             key={index}
//                             className="relative w-[30%] overflow-hidden group cursor-pointer"
//                         >
//                             {/* ===== IMAGE ===== */}
//                             {item.fileType === 'image' ? (
//                                 <>
//                                     <Image
//                                         src={item.image}
//                                         alt={`Gallery Image ${index + 1}`}
//                                         width={1000}
//                                         height={1000}
//                                         className="w-full h-full object-cover transition duration-300 group-hover:blur-sm"
//                                     />

//                                     {/* ===== Hover Overlay ===== */}
//                                     <div className="absolute inset-0 flex items-center justify-center
//                                         bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300"
//                                     >
//                                         <button
//                                             onClick={() => window.open(item.eventLink, '_blank')}
//                                             className="text-white text-lg font-semibold px-6 py-2
//                                             border border-white hover:bg-white hover:text-black transition"
//                                         >
//                                             Listen Now
//                                         </button>
//                                     </div>
//                                 </>
//                             ) : (
//                                 /* ===== VIDEO ===== */
//                                 <LiteYouTubeEmbed
//                                     id={getYouTubeID(item.videoUrl)}
//                                     title="Event Video"
//                                 />
//                             )}
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default EventGallery;
