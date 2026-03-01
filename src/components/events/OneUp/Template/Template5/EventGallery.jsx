// import React, { useState } from 'react';
// import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
// import CloseIcon from '@mui/icons-material/Close';
// import ImageViewer from './ImageViewer';
// import Image from 'next/image';
// // Removed unused import: import { EventGalleryBreakPoint } from '@/constants/home';
// import getYouTubeID from 'get-youtube-id';
// import LiteYouTubeEmbed from 'react-lite-youtube-embed';
// import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

// const Transition = React.forwardRef(function Transition(props, ref) {
//     return <Slide direction="up" ref={ref} {...props} />;
// });

// const EventGallery = ({ gallery, colors, fontFamily }) => {
//     const data = gallery.data;
//     // console.log(data);

//     const [showSnackBar, setShowSnackBar] = useState(false);
//     const [img, setImg] = useState();

//     const handleImage = (img) => {
//         setImg(img);
//         setShowSnackBar(true);
//     };

//     return (
//         <div className="">
//             <section
//                 className=" self-stretch flex flex-row items-center justify-center pb-16 pr-[21px] pl-5 box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto"
//                 aria-label="Event Gallery"
//                 style={{backgroundColor: `${colors.tertiaryColor}`}}
//             >
//                 <div className="w-full flex flex-col items-center justify-center gap-[17px] max-w-full center mt-16">
//                     {/* Heading */}
//                     {/* ******************* */}
//                     {gallery.groupHeading && (
//                        <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: gallery.groupHeading }}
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
//                                     dangerouslySetInnerHTML={{ __html: gallery.groupHeading }}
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
//                     )}
//                     {/* ******************* */}
//                     <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-center justify-center py-0 px-4 box-border max-w-full m-auto">
//                         <p
//                             className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${gallery.description}`,
//                             }}
//                         />
//                     </div>

//                     {/* <div className="gap-10 max-w-full text-center text-base text-white w-full m-auto"> */}
//                     <div className="flex flex-wrap justify-center w-full mt-6 gap-8">
//                         {data.slice(0, 3).map((item, index1) => (
//                             <div
//                                 key={index1}
//                                 className="relative flex flex-col items-center justify-center overflow-hidden w-[80%] cursor-pointer"
//                             >
//                                 {item.fileType === 'image' ? (
//                                     <Image
//                                         width={1000}
//                                         height={1000}
//                                         className="object-cover w-full h-full"
//                                         loading="lazy"
//                                         alt={`Image ${index1 + 1}`}
//                                         src={item.image}
//                                         onClick={() => handleImage(item.image)}
//                                     />
//                                 ) : (
//                                     <div className="relative w-full h-full">
//                                         {item.fileType === 'video' && (
//                                             <div className="relative w-full h-full">
//                                                 <LiteYouTubeEmbed id={getYouTubeID(item?.videoUrl)} title="" />
//                                             </div>
//                                         )}
//                                     </div>
//                                 )}
//                             </div>
//                         ))}
//                     </div>

//                     {/* ******************************** */}

//                     <div className="flex flex-wrap justify-center w-full mt-6 gap-8">
//                         {data.slice(3).map((item, index2) => (
//                             <div
//                                 key={index2}
//                                 className="relative flex flex-col items-center justify-center overflow-hidden  w-[30%] cursor-pointer"
//                             >
//                                 {item.fileType === 'image' ? (
//                                     <Image
//                                         width={1000}
//                                         height={1000}
//                                         className="object-cover w-full h-auto"
//                                         loading="lazy"
//                                         alt={`Image ${index2 + 3}`}
//                                         src={item.image}
//                                         onClick={() => handleImage(item.image)}
//                                     />
//                                 ) : (
//                                     <div className="relative w-full h-full">
//                                         {item.fileType === 'video' && (
//                                             <div className="relative w-full h-full">
//                                                 <LiteYouTubeEmbed id={getYouTubeID(item?.videoUrl)} title="" />
//                                             </div>
//                                         )}
//                                     </div>
//                                 )}
//                             </div>
//                         ))}
//                     </div>

//                     {/* ********************************* */}

//                     <Dialog
//                         open={showSnackBar}
//                         onClose={() => setShowSnackBar(false)}
//                         fullScreen
//                         TransitionComponent={Transition}
//                     >
//                         <DialogContent>
//                             <ImageViewer image={img} data={data} />
//                         </DialogContent>

//                         <IconButton
//                             onClick={() => setShowSnackBar(false)}
//                             autoFocus
//                             sx={{
//                                 position: 'absolute',
//                                 top: -8,
//                                 right: -10,
//                                 color: 'white',
//                             }}
//                         >
//                             <CloseIcon color="success" style={{ color: 'black' }} />
//                         </IconButton>
//                     </Dialog>
//                     {/* </div> */}
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default EventGallery;


import React, { useState } from 'react';
import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ImageViewer from './ImageViewer';
import Image from 'next/image';
import getYouTubeID from 'get-youtube-id';
import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const EventGallery = ({ gallery, colors, fontFamily }) => {
    const data = gallery.data;

    const [showSnackBar, setShowSnackBar] = useState(false);
    const [img, setImg] = useState();

    const handleImage = (img) => {
        setImg(img);
        setShowSnackBar(true);
    };

    return (
        <div className="">
            <section
                className="self-stretch flex flex-row items-center justify-center pb-8 sm:pb-12 md:pb-16 px-3 sm:px-5 md:px-6 lg:px-8 box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto"
                aria-label="Event Gallery"
                style={{backgroundColor: `${colors.tertiaryColor}`}}
            >
                <div className="w-full flex flex-col items-center justify-center gap-3 sm:gap-4 md:gap-[10px] max-w-full center mt-8 sm:mt-12 md:mt-16">
                    {/* Heading */}
                    {gallery.groupHeading && (
                       <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
                            {/* Background oversized text */}
                            <h1
                                className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
                                style={{
                                    fontFamily: "Playfair Display",
                                    WebkitTextStroke: "1px #000000",
                                    color: "transparent",
                                }}
                                dangerouslySetInnerHTML={{ __html: gallery.groupHeading }}
                            />

                            {/* Center bold blue title */}
                            <div className="flex items-center z-10 px-4">
                                {/* Left line */}
                                <div className="relative mr-2 sm:mr-3">
                                    <div
                                        className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                        style={{
                                            height: "4px",
                                            clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
                                            backgroundColor: `${colors.secondaryColor}`
                                        }}
                                    ></div>
                                </div>

                                <h2
                                    className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold text-[#012CDB] text-center whitespace-nowrap"
                                    style={{ fontFamily: "Playfair Display" }}
                                    dangerouslySetInnerHTML={{ __html: gallery.groupHeading }}
                                />

                                {/* Right line */}
                                <div className="relative ml-2 sm:ml-3">
                                    <div
                                        className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                        style={{
                                            height: "4px",
                                            clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
                                            backgroundColor: `${colors.secondaryColor}`
                                        }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    <div className="w-full lg:w-[80%] xl:w-[70%] self-stretch flex flex-row items-center justify-center py-0 px-3 sm:px-4 md:px-6 box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold text-xs sm:text-sm md:text-base leading-relaxed"
                            dangerouslySetInnerHTML={{
                                __html: `${gallery.description}`,
                            }}
                        />
                    </div>

                    {/* Gallery Grid */}
                    <div className="w-full max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mt-4 sm:mt-6 md:mt-8">
                        <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-3 sm:gap-4 md:gap-2 lg:gap-2">
                            {data.map((item, index) => (
                                <div
                                    key={index}
                                    className="relative flex flex-col items-center justify-center overflow-hidden aspect-video cursor-pointer shadow-sm hover:shadow-lg md:hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] bg-gray-100"
                                >
                                    {item.fileType === 'image' ? (
                                        <Image
                                            width={1000}
                                            height={1000}
                                            className="object-cover w-full h-full"
                                            loading="lazy"
                                            alt={`Gallery Image ${index + 1}`}
                                            src={item.image}
                                            onClick={() => handleImage(item.image)}
                                        />
                                    ) : (
                                        <div className="relative w-full h-full">
                                            {item.fileType === 'video' && (
                                                <div className="relative w-full h-full">
                                                    <LiteYouTubeEmbed 
                                                        id={getYouTubeID(item?.videoUrl)} 
                                                        title={`Video ${index + 1}`} 
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Image Viewer Dialog */}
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
                </div>
            </section>
        </div>
    );
};

export default EventGallery;