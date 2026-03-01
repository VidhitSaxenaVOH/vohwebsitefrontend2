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

// const EventGallery = ({ gallery, colors, fontFamily }) => {
//     const data = gallery.data;

//     const [showSnackBar, setShowSnackBar] = useState(false);
//     const [img, setImg] = useState();

//     const handleImage = (img) => {
//         setImg(img);
//         setShowSnackBar(true);
//     };

//     const removeFontFamily = (htmlString) => {
//   return htmlString.replace(/font-family:[^;"]*;?/gi, "");
// };



//     return (
//         <div className="">
//             <section
//                 className="self-stretch flex flex-row items-center justify-center pb-6 sm:pb-8 md:pb-6 px-3 sm:px-5 md:px-6 lg:px-8 box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto"
//                 aria-label="Event Gallery"
//                 style={{backgroundColor: `${colors.sixthColor}`}}
//             >
//                 <div className="w-full flex flex-col items-center justify-center gap-3 sm:gap-4 md:gap-[10px] max-w-full center mt-8 sm:mt-12 md:mt-16">
//                     {/* Heading */}
//                     {gallery.groupHeading && (
//                        <div className="relative w-full flex justify-center items-center bg-transparent overflow-hidden">
//                         <div className="flex items-center z-10 px-2 sm:px-4">
//                             {/* Left line */}
//                             <div className="relative mr-2 sm:mr-3">
//                                 <div
//                                     className="w-6 sm:w-12 md:w-16 lg:w-24 rounded-full"
//                                     style={{
//                                         height: "3px",
//                                         clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
//                                         backgroundColor: colors.secondaryColor
//                                     }}
//                                 ></div>
//                             </div>

//                             <h2
//                                 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[32px] font-bold text-center leading-tight"
//                                 style={{ 
//                                     fontFamily: "Abril Fatface", 
//                                     color: colors.primaryColor 
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: removeFontFamily(gallery.groupHeading) }}
//                             />

//                             {/* Right line */}
//                             <div className="relative ml-2 sm:ml-3">
//                                 <div
//                                     className="w-6 sm:w-12 md:w-16 lg:w-24 rounded-full"
//                                     style={{
//                                         height: "3px",
//                                         clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
//                                         backgroundColor: colors.secondaryColor
//                                     }}
//                                 ></div>
//                             </div>
//                         </div>
//                     </div>
//                     )}

//                     {/* Description */}
//                     <div className="w-full lg:w-[80%] xl:w-[70%] self-stretch flex flex-row items-center justify-center py-0 px-3 sm:px-4 md:px-6 box-border max-w-full m-auto">
//                         <p
//                             className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold text-xs sm:text-sm md:text-base leading-relaxed"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${gallery.description}`,
//                             }}
//                         />
//                     </div>

//                     {/* Gallery Grid */}
//                     <div className="w-full max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mt-4 sm:mt-6 md:mt-8">
//                         <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-3 sm:gap-4 md:gap-2 lg:gap-2">
//                             {data.map((item, index) => (
//                                 <div
//                                     key={index}
//                                     className="relative flex flex-col items-center justify-center overflow-hidden aspect-video cursor-pointer shadow-sm hover:shadow-lg md:hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] bg-gray-100"
//                                 >
//                                     {item.fileType === 'image' ? (
//                                         <Image
//                                             width={1000}
//                                             height={1000}
//                                             className="object-cover w-full h-full"
//                                             loading="lazy"
//                                             alt={`Gallery Image ${index + 1}`}
//                                             src={item.image}
//                                             onClick={() => handleImage(item.image)}
//                                         />
//                                     ) : (
//                                         <div className="relative w-full h-full">
//                                             {item.fileType === 'video' && (
//                                                 <div className="relative w-full h-full">
//                                                     <LiteYouTubeEmbed 
//                                                         id={getYouTubeID(item?.videoUrl)} 
//                                                         title={`Video ${index + 1}`} 
//                                                     />
//                                                 </div>
//                                             )}
//                                         </div>
//                                     )}
//                                 </div>
//                             ))}
//                         </div>
//                     </div>

//                     {/* Image Viewer Dialog */}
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


    const removeFontFamily = (htmlString) => {
  return htmlString.replace(/font-family:[^;"]*;?/gi, "");
};


    return (
        <div className="overflow-x-hidden">
            <section
                className="self-stretch flex flex-row items-center justify-center pb-4 sm:pb-6 px-0 box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto overflow-hidden"
                aria-label="Event Gallery"
                style={{ backgroundColor: `${colors.sixthColor}` }}
            >
                <div className="w-full flex flex-col items-center justify-center gap-[10px] max-w-full center mt-4 sm:mt-10">
                    {/* Heading */}
                    {gallery.groupHeading && (
                        <div className="relative w-full flex justify-center items-center bg-transparent overflow-hidden">
                        <div className="flex items-center z-10 px-2 sm:px-4">
                            {/* Left line */}
                            <div className="relative mr-2 sm:mr-3">
                                <div
                                    className="w-6 sm:w-12 md:w-16 lg:w-24 rounded-full"
                                    style={{
                                        height: "3px",
                                        clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
                                        backgroundColor: colors.secondaryColor
                                    }}
                                ></div>
                            </div>

                            <h2
                                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[32px] font-bold text-center leading-tight"
                                style={{ 
                                    fontFamily: "Abril Fatface", 
                                    color: colors.primaryColor 
                                }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(gallery.groupHeading) }}
                            />

                            {/* Right line */}
                            <div className="relative ml-2 sm:ml-3">
                                <div
                                    className="w-6 sm:w-12 md:w-16 lg:w-24 rounded-full"
                                    style={{
                                        height: "3px",
                                        clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
                                        backgroundColor: colors.secondaryColor
                                    }}
                                ></div>
                            </div>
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
                    <div className="w-full sm:max-w-full sm:mx-auto overflow-hidden mt-4 sm:mt-6">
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