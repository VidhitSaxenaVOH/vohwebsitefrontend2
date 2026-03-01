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

const PreviousEvent = ({ events, colors, fontFamily }) => {
    const data = events.data;
    const [showSnackBar, setShowSnackBar] = useState(false);
    const [img, setImg] = useState();

    const handleImage = (img) => {
        setImg(img);
        setShowSnackBar(true);
    };

    return (
        <div>
            <section
                className=" self-stretch flex flex-row items-center justify-center pb-16 pr-[21px] pl-5 box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto"
                aria-label="Event Gallery"
                style={{backgroundColor: `${colors.tertiaryColor}`}}
            >
                <div className="w-full flex flex-col items-center justify-center gap-[17px] max-w-full center mt-16">
                    {/* Heading */}
                    {/* ******************* */}
                    {events.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent">
                                <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                                    {/* Left sidebar element */}
                                    <div
                                        className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-4 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
                                        style={{ backgroundColor: colors.secondaryColor }}
                                    />

                                    <h1
                                        className="text-xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
                                        style={{
                                            fontFamily: "Cinzel",
                                            color: colors.fourthColor
                                        }}
                                        dangerouslySetInnerHTML={{ __html: events.groupHeading }}
                                    />
                                </div>
                            </div>
                    )}
                    {/* ******************* */}

                    <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-center justify-center py-0 px-4 box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${events.description}`,
                            }}
                        />
                    </div>
                    <div className="self-stretch flex flex-wrap items-center justify-center gap-[2rem] max-w-full text-center text-base text-white w-full m-auto">
                        <div className="self-stretch grid grid-cols-2 sm:grid-cols-3 items-center justify-center gap-[2%] md:gap-[2%] max-w-full lg:w-[90%] m-auto">
                            {data.slice(0, 3).map((item, index1) => (
                                <div
                                    key={index1}
                                    className="relative rounded-sm self-stretch flex-1 rounded-8xs cursor-pointer overflow-hidden lg:h-auto "
                                    aria-label={`Image ${index1 + 1}`}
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
                        <div className="self-stretch grid grid-cols-2 sm:grid-cols-3 items-center justify-center gap-[2%] md:gap-[1%] md:max-w-full m-auto lg:w-[90%]">
                            {data.slice(2).map((item, index2) => (
                                <div
                                    key={index2}
                                    // className="rounded-sm self-stretch relative cursor-pointer
                                    //     max-w-full max-h-full lg:h-auto"
                                    className="relative rounded-sm self-stretch flex-1 rounded-8xs cursor-pointer overflow-hidden lg:h-auto border-2 border-solid border-red-700"
                                    aria-label={`Image ${index2 + 3}`}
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
                                        <div className="relative w-full h-full ">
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
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PreviousEvent;
