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
//                         <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent">
//                                 <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//                                     {/* Left sidebar element */}
//                                     <div
//                                         className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-4 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
//                                         style={{ backgroundColor: colors.secondaryColor }}
//                                     />

//                                     <h1
//                                         className="text-xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
//                                         style={{
//                                             fontFamily: "Cinzel",
//                                             color: colors.fourthColor
//                                         }}
//                                         dangerouslySetInnerHTML={{ __html: gallery.groupHeading }}
//                                     />
//                                 </div>
//                             </div>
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



// import React, { useState, useEffect, useRef } from 'react';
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

// const EventGallery = ({ gallery, colors, fontFamily }) => {
//     const data = gallery.data;
//     const [showSnackBar, setShowSnackBar] = useState(false);
//     const [img, setImg] = useState();
//     const [isPaused, setIsPaused] = useState(false);
//     const carouselRef = useRef(null);
//     const animationRef = useRef(null);

//     const handleImage = (img) => {
//         setImg(img);
//         setShowSnackBar(true);
//     };

//     useEffect(() => {
//         const carousel = carouselRef.current;
//         if (!carousel || isPaused) return;

//         let scrollAmount = 0;
//         const scrollSpeed = 0.25; // Adjust speed here (pixels per frame)
        
//         const scroll = () => {
//             if (!isPaused && carousel) {
//                 scrollAmount += scrollSpeed;
                
//                 // Reset scroll when reaching the middle point (where duplicated content starts)
//                 if (scrollAmount >= carousel.scrollWidth / 2) {
//                     scrollAmount = 0;
//                 }
                
//                 carousel.scrollLeft = scrollAmount;
//                 animationRef.current = requestAnimationFrame(scroll);
//             }
//         };

//         animationRef.current = requestAnimationFrame(scroll);

//         return () => {
//             if (animationRef.current) {
//                 cancelAnimationFrame(animationRef.current);
//             }
//         };
//     }, [isPaused]);

//     const handleMouseEnter = () => {
//         setIsPaused(true);
//     };

//     const handleMouseLeave = () => {
//         setIsPaused(false);
//     };

//     // Duplicate the data array for seamless infinite scroll
//     const duplicatedData = [...data, ...data, ...data];

//     return (
//         <div className="">
//             <section
//                 className="self-stretch flex flex-row items-center justify-center pb-16 pr-[21px] pl-5 box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto"
//                 aria-label="Event Gallery"
//                 style={{backgroundColor: `${colors.tertiaryColor}`}}
//             >
//                 <div className="w-full flex flex-col items-center justify-center gap-[10px] max-w-full center mt-16">
//                     {/* Heading */}
//                     {gallery.groupHeading && (
//                         <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-8 bg-transparent">
//                             <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//                                 {/* Left sidebar element */}
//                                 <div
//                                     className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-6 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
//                                     style={{ backgroundColor: colors.secondaryColor }}
//                                 />

//                                 <h1
//                                     className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
//                                     style={{
//                                         fontFamily: "Cinzel",
//                                         color: colors.fourthColor
//                                     }}
//                                     dangerouslySetInnerHTML={{ __html: gallery.groupHeading }}
//                                 />
//                             </div>
//                         </div>
//                     )}

//                     <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-center justify-center py-0 px-4 box-border max-w-full m-auto">
//                         <p
//                             className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${gallery.description}`,
//                             }}
//                         />
//                     </div>

//                     {/* Auto-Scrolling Carousel */}
//                     <div className="max-w-7xl mx-auto overflow-hidden mt-6 px-4">
//                         <div
//                             ref={carouselRef}
//                             className="flex gap-6 overflow-x-hidden"
//                             onMouseEnter={handleMouseEnter}
//                             onMouseLeave={handleMouseLeave}
//                             style={{
//                                 scrollBehavior: 'auto',
//                                 WebkitOverflowScrolling: 'touch'
//                             }}
//                         >
//                             {duplicatedData.map((item, index) => (
//                                 <div
//                                     key={index}
//                                     className="flex-shrink-0 relative overflow-hidden rounded-2xl cursor-pointer hover:opacity-90 transition-opacity"
//                                     style={{
//                                         width: 'clamp(200px, 25vw, 300px)',
//                                         aspectRatio: '4/3'
//                                     }}
//                                 >
//                                     {item.fileType === 'image' ? (
//                                         <Image
//                                             width={400}
//                                             height={300}
//                                             className="object-fit w-full h-full"
//                                             loading="lazy"
//                                             alt={`Gallery image ${(index % data.length) + 1}`}
//                                             src={item.image}
//                                             onClick={() => handleImage(item.image)}
//                                         />
//                                     ) : (
//                                         item.fileType === 'video' && (
//                                             <div className="relative w-full h-full">
//                                                 <LiteYouTubeEmbed id={getYouTubeID(item?.videoUrl)} title="" />
//                                             </div>
//                                         )
//                                     )}
//                                 </div>
//                             ))}
//                         </div>
//                     </div>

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
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default EventGallery;

import React, { useState, useEffect, useRef } from 'react';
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
    const [isPaused, setIsPaused] = useState(false);
    const carouselRef = useRef(null);
    const animationRef = useRef(null);

    const handleImage = (img) => {
        setImg(img);
        setShowSnackBar(true);
    };

    useEffect(() => {
        const carousel = carouselRef.current;
        if (!carousel || isPaused) return;

        let scrollAmount = carousel.scrollLeft || 0;
        const scrollSpeed = 0.25;
        
        const scroll = () => {
            if (!isPaused && carousel) {
                scrollAmount += scrollSpeed;
                
                if (scrollAmount >= carousel.scrollWidth / 2) {
                    scrollAmount = 0;
                }
                
                carousel.scrollLeft = scrollAmount;
                animationRef.current = requestAnimationFrame(scroll);
            }
        };

        animationRef.current = requestAnimationFrame(scroll);

        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [isPaused]);

    const handleMouseEnter = () => {
        setIsPaused(true);
    };

    const handleMouseLeave = () => {
        setIsPaused(false);
    };

    // Handle touch events for mobile
    const handleTouchStart = () => {
        setIsPaused(true);
    };

    const handleTouchEnd = () => {
        // Small delay before resuming to allow for scroll momentum
        setTimeout(() => setIsPaused(false), 2000);
    };

    // Duplicate the data array for seamless infinite scroll
    const duplicatedData = [...data, ...data, ...data];

    return (
        <div className="overflow-x-hidden">
            <section
                className="self-stretch flex flex-row items-center justify-center pb-10 sm:pb-16 px-0 box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto overflow-hidden"
                aria-label="Event Gallery"
                style={{ backgroundColor: `${colors.tertiaryColor}` }}
            >
                <div className="w-full flex flex-col items-center justify-center gap-[10px] max-w-full center mt-8 sm:mt-16">
                    {/* Heading */}
                    {gallery.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-4 sm:py-10 lg:py-8 bg-transparent px-4">
                            <div className="flex items-center gap-2 sm:gap-4 md:gap-5 lg:gap-6">
                                {/* Left sidebar element */}
                                <div
                                    className="w-1 sm:w-2 md:w-1.5 lg:w-2 h-5 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
                                    style={{ backgroundColor: colors.secondaryColor }}
                                />

                                <h1
                                    className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
                                    style={{
                                        fontFamily: "Cinzel",
                                        color: colors.fourthColor
                                    }}
                                    dangerouslySetInnerHTML={{ __html: gallery.groupHeading }}
                                />
                            </div>
                        </div>
                    )}

                    <div className="w-full lg:w-[70%] self-stretch flex flex-row items-center justify-center py-0 px-4 sm:px-6 box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold text-sm sm:text-base"
                            dangerouslySetInnerHTML={{
                                __html: `${gallery.description}`,
                            }}
                        />
                    </div>

                    {/* Auto-Scrolling Carousel */}
                    <div className="w-full sm:max-w-6xl sm:mx-auto overflow-hidden mt-4 sm:mt-6">
                        <div
                            ref={carouselRef}
                            className="flex gap-3 sm:gap-6 overflow-x-hidden pl-3 sm:pl-4"
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}
                            onTouchStart={handleTouchStart}
                            onTouchEnd={handleTouchEnd}
                            style={{
                                scrollBehavior: 'auto',
                                WebkitOverflowScrolling: 'touch'
                            }}
                        >
                            {duplicatedData.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex-shrink-0 relative overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer hover:opacity-90 transition-opacity"
                                    style={{
                                        width: 'clamp(140px, 40vw, 300px)',
                                        aspectRatio: '4/3'
                                    }}
                                >
                                    {item.fileType === 'image' ? (
                                        <Image
                                            width={400}
                                            height={300}
                                            className="object-cover w-full h-full"
                                            loading="lazy"
                                            alt={`Gallery image ${(index % data.length) + 1}`}
                                            src={item.image}
                                            onClick={() => handleImage(item.image)}
                                        />
                                    ) : (
                                        item.fileType === 'video' && (
                                            <div className="relative w-full h-full">
                                                <LiteYouTubeEmbed id={getYouTubeID(item?.videoUrl)} title="" />
                                            </div>
                                        )
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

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
                                top: 8,
                                right: 8,
                                color: 'white',
                                backgroundColor: 'rgba(0,0,0,0.5)',
                                '&:hover': {
                                    backgroundColor: 'rgba(0,0,0,0.7)',
                                }
                            }}
                        >
                            <CloseIcon style={{ color: 'white' }} />
                        </IconButton>
                    </Dialog>
                </div>
            </section>
        </div>
    );
};

export default EventGallery;