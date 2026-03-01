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

const EventGallery = ({ gallery, colors }) => {
    const data = gallery?.data || [];

    const [showSnackBar, setShowSnackBar] = useState(false);
    const [img, setImg] = useState();

    const handleImage = (img) => {
        setImg(img);
        setShowSnackBar(true);
    };

    if (!gallery) {
        return null;
    }

    return (
        <div>
            <section
                className="w-full py-8 sm:py-10 lg:py-12"
                aria-label="Event Gallery"
                style={{ backgroundColor: `${colors?.sixthColor || '#1a1a2e'}` }}
            >
                <div className="w-full flex flex-col items-center justify-center gap-[12px] max-w-full center mt-4">
                    {/* Heading */}
                   <div className="text-center mb-6 lg:mb-6">
                                       <h2
                                           className="
                                               text-3xl
                                               sm:text-3xl
                                               md:text-4xl
                                               lg:text-[50px]
                                               font-bold
                                               mb-3
                                           "
                                           style={{
                                               fontFamily: "Alumni Sans SC",
                                               color: colors.primaryColor,
                                           }}
                                           dangerouslySetInnerHTML={{ __html: gallery.groupHeading }}
                                       />
                   
                                       {/* Divider */}
                                       <div className="flex justify-center">
                                           <Image
                                               src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1770703752444%3A0.013417219728037999.png"
                                               alt="Title Divider"
                                               width={330}
                                               height={12}
                                               className="object-contain w-[200px] lg:w-[330px]"
                                           />
                                       </div>
                                   </div>

                    {/* Gallery Flex Layout */}
                    <div className="w-full max-w-5xl mx-auto px-2 sm:px-2 lg:px-4">
                        <div className="flex flex-wrap justify-center">
                            {data.map((item, index) => (
                                <div
                                    key={index}
                                    className="
                                        relative overflow-hidden cursor-pointer group
                                        w-[calc(50%-10px)] 
                                        sm:w-[calc(33.333%-8px)] 
                                        md:w-[calc(33.333%-12px)] 
                                        lg:w-[calc(20%-16px)]
                                        m-[2px]
                                        sm:m-1
                                        lg:m-2
                                    "
                                >
                                    {/* Aspect ratio container */}
                                    <div className="relative w-full pb-[100%]">
                                        {item.fileType === 'image' ? (
                                            <div className="absolute inset-0 overflow-hidden">
                                                <Image
                                                    width={500}
                                                    height={500}
                                                    quality={90}
                                                    className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-110"
                                                    loading="lazy"
                                                    alt={`Image ${index + 1}`}
                                                    src={item.image}
                                                    onClick={() => handleImage(item.image)}
                                                />
                                            </div>
                                        ) : item.fileType === 'video' ? (
                                            <div className="absolute inset-0 overflow-hidden transition-transform duration-500 ease-in-out group-hover:scale-105">
                                                <LiteYouTubeEmbed 
                                                    id={getYouTubeID(item?.videoUrl)} 
                                                    title="" 
                                                />
                                            </div>
                                        ) : null}
                                    </div>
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