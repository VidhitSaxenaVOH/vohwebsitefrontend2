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
                        <div className="w-full flex justify-center py-2 sm:py-4 lg:py-8">
                        <div className="inline-flex flex-col items-center text-center">
                            {/* Heading */}
                            <h2
                                className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold line-clamp-2 sm:line-clamp-none"
                                style={{
                                    fontFamily: "Oswald",
                                    color: colors.primaryColor,
                                }}
                                dangerouslySetInnerHTML={{ __html: gallery.groupHeading }}
                            />

                            {/* Underline */}
                            <span
                                className="mt-2 sm:mt-3 h-[3px] rounded-full transition-all duration-300"
                                style={{
                                    backgroundColor: colors.secondaryColor,
                                    width: "60%",          // auto-looking width
                                    maxWidth: "140px",     // prevents too long lines
                                }}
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