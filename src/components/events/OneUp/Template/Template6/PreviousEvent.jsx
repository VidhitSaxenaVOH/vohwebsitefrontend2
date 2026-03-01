import React, { useState } from 'react';
import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ImageViewer from './ImageViewer';
import Image from 'next/image';
// import ReUsableSlider from '@/components/ReUsables/ReUsableSlider';
// import { EventGalleryBreakPoint } from '@/constants/home';

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const PreviousEvent = ({ events, colors }) => {
    const data = events.data;
    const [showSnackBar, setShowSnackBar] = useState(false);
    const [img, setImg] = useState();

    const handleImage = (img) => {
        setImg(img);
        setShowSnackBar(true);
    };
    return (
        <div>
            <section className=" self-stretch flex flex-row items-start justify-center pt-0 pb-[0px] pr-5 pl-5 box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto" style={{ backgroundColor: `${colors.sixthColor || "#EDDEBA"}` }}>
                <div className="w-full flex flex-col items-start justify-start gap-[17px] max-w-full center">
                    {/* Heading */}
                    {/* Header Section */}
                    <div className="relative w-full flex justify-center items-center py-2 sm:py-2 lg:py-6 bg-transparent overflow-hidden z-10">
                        {/* Background oversized text */}
                        <h1
                            className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-white hidden sm:block"
                            style={{
                                fontFamily: "Dancing Script",
                                WebkitTextStroke: "1px #ffffff",
                                color: "transparent",
                            }}
                            dangerouslySetInnerHTML={{ __html: events.groupHeading }}
                        />

                        {/* Center bold title */}
                        <h2
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-2 tracking-wide"
                            style={{
                                fontFamily: "Dancing Script",
                                backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                            dangerouslySetInnerHTML={{ __html: events.groupHeading }}
                        />
                    </div>
                    {events.description && ( // Check if description data is not null
                        <div className="w-[90%] sm:w-[75%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2 text-sm sm:text-base">
                            <p
                                dangerouslySetInnerHTML={{
                                    __html: `${events.description}`,
                                }}
                            />
                        </div>
                    )}
                    <div className="self-stretch flex flex-col items-start justify-start gap-[36px] max-w-full text-center text-base text-white mq750:gap-[18px] w-full m-auto">
                        <div
                            className="self-stretch flex flex-row flex-wrap items-start justify-center gap-[42px] max-w-full lg:w-[80%] m-auto"
                        // breakpoints={EventGalleryBreakPoint}
                        >
                            {data.slice(0, 2).map((item, index1) => (
                                <Image
                                    key={index1}
                                    className="rounded-sm self-stretch flex-1 relative rounded-8xs md:max-w-full overflow-hidden md:max-h-full object-cover md:min-w-[350px] md:min-h-[400px] cursor-pointer"
                                    loading="lazy"
                                    alt=""
                                    src={item.image}
                                    onClick={() => handleImage(item.image)}
                                />
                            ))}
                        </div>

                        {/* ******************************** */}
                        <div
                            className="self-stretch grid grid-cols-2 sm:grid-cols-3 items-center justify-center gap-[17.7px] md:max-w-full m-auto"
                        // breakpoints={EventGalleryBreakPoint}
                        >
                            {data.slice(2).map((item, index2) => (
                                <Image
                                    key={index2}
                                    className="rounded-sm self-stretch md:w-[400px] relative rounded-8xs max-h-full object-cover md:min-h-[300px] max-w-full cursor-pointer"
                                    loading="lazy"
                                    alt=""
                                    src={item.image}
                                    onClick={() => handleImage(item.image)}
                                />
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
                                sx={{ position: 'absolute', top: -8, right: -10, color: 'white' }}
                            >
                                <CloseIcon color="success" style={{ color: 'black' }} />
                            </IconButton>
                        </Dialog>
                    </div>

                    {/* Decorative Line */}
                    <div className="flex justify-center w-full pb-8">
                        <div className="w-full max-w-lg">
                            <div className="relative flex items-center">
                                <div className="w-full relative">
                                    <svg
                                        width="100%"
                                        height="3"
                                        viewBox="0 0 400 8"
                                        className="w-full"
                                        preserveAspectRatio="none"
                                    >
                                        <defs>
                                            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.1" />
                                                <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.6" />
                                                <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
                                                <stop offset="80%" stopColor="#f59e0b" stopOpacity="0.6" />
                                                <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
                                            </linearGradient>
                                        </defs>
                                        <ellipse
                                            cx="200"
                                            cy="4"
                                            rx="200"
                                            ry="4"
                                            fill="url(#goldGradient)"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PreviousEvent;
