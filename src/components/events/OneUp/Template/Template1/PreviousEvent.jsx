import React, { useState } from 'react';
import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ImageViewer from './ImageViewer';
import Image from 'next/image';
// import ReUsableSlider from '@/components/ReUsables/ReUsableSlider';
// import { EventGalleryBreakPoint } from '@/lib/events/constants';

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
            <section className=" self-stretch flex flex-row items-start justify-center pt-0 pb-16 pr-[21px] pl-5 box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto mt-6">
                <div className="w-full flex flex-col items-start justify-start gap-[17px] max-w-full center">
                    {/* Heading */}
                    <div className="self-stretch flex flex-row items-start justify-center py-0 pr-[22px] pl-5 box-border max-w-full">
                        <div className="w-full flex flex-col items-center justify-start gap-4 md:flex-row md:items-start md:justify-start md:gap-4 lg:w-[746px] lg:max-w-full lg:flex-wrap center">


                            <h2
                                className="mt-1 self-stretch relative text-inherit uppercase font-semibold font-inherit text-4xl m-auto text-center"
                                style={{ color: `${colors.primaryColor}` }}
                                dangerouslySetInnerHTML={{ __html: `${events.groupHeading}` }}
                            />


                        </div>
                    </div>
                    <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${speakersData.description}`,
                            }}
                        />
                    </div>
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
                </div>
            </section>
        </div>
    );
};

export default PreviousEvent;
