import React, { useState, useCallback, useRef, useLayoutEffect } from 'react';
import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import Image from 'next/image';
import AgendaDetail from './DetailAgenda';
import AgendaCircle from './assets/btn_circle.png';
import AgendaBookMark from './assets/bookmark.png';


const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const EventSchedule = ({ eventData, colors, fontFamily }) => {
    const events = eventData.data;
    const [showSnackBar, setShowSnackBar] = useState(false);
    const [selectedAgenda, setSelectedAgenda] = useState(null);

    const formatTime = (timestamp) => {
        let [hours, minutes] = timestamp.split(':').map(Number);
        let period = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        return hours + ':' + minutes + ' ' + period;
    };

    const formatDate = (timestamp) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        const date = new Date(timestamp);
        return date.toLocaleDateString('en-US', options);
    };

    const handleAgenda = useCallback(() => {
        setShowSnackBar(true);
    }, []);

    const BgColors = {
        BgColor1: '#323134',
        BgColor2: '#cde6f7',
        BgColor3: '#f4a005',
        textColor1: '#ffffff',
    };
    const textColors = {
        textColor1: '#ffffff',
        defaultColor: '#000',
    };

    const modalRef = useRef(null);

    const closeModal = () => {
        setSelectedAgenda(null);
    };

    useLayoutEffect(() => {
        function handleClickOutside(event) {
            if (modalRef.current && !modalRef.current.contains(event.target)) {
                closeModal();
            }
        }

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [modalRef, closeModal]);

    const handleViewDetails = (eventDetails) => {
        setSelectedAgenda(eventDetails);
    };


    return (
        <div>
            <section className=" self-stretch flex flex-row items-center justify-center pt-0 px-0 pb-[62px] box-border max-w-full  font-noto-sans">
                <div
                    className="flex-1 flex flex-col items-center justify-center pt-[33px] pb-[20px] box-border relative gap-[60px] max-w-full w-[80%] mt-12"
                    style={{
                        background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                    }}
                >
                    {/* ******************* */}
                    <div className="w-auto max-w-[700px] ">
                        <h3
                            className="self-stretch relative m-auto text-center w-auto"
                            // style={{ color: `${colors.primaryColor}` }}
                            dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
                        />
                    </div>
                    <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-4 box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${eventData.description}`,
                            }}
                        />
                    </div>
                    {/* ******************* */}
                    <div className="w-full flex flex-col items-center justify-center gap-[69px] max-w-full text-center text-base text-darkslategray-100 font-text-3 ">
                        <div className="relative lg:w-full md:w-full self-stretch items-center justify-center gap-[18px] max-w-full">
                            <div className="self-stretch items-center justify-center py-0 pr-0.5 pl-0 [row-gap:20px] grid lg:grid-cols-3 md:grid-cols-2">
                                {events?.map((event, index) => {
                                    const eventDate = formatDate(event.day);
                                    const startTime = formatTime(event.startTime);
                                    const endTime = formatTime(event.endTime);
                                    // Determine text color based on column position
                                    const getBgColor = (index) => {
                                        if (index % 3 === 0) return BgColors.BgColor1;
                                        if (index % 3 === 1) return BgColors.BgColor2;
                                        if (index === 1) return BgColors.BgColor2;
                                        return BgColors.BgColor3;
                                    };

                                    const getTextColors = (index) => {
                                        if (index % 3 === 0) {
                                            return textColors.textColor1;
                                        } else {
                                            return textColors.defaultColor;
                                        }
                                    };

                                    return (
                                        <div key={index} className="relative">
                                            {index % 6 !== 3 &&
                                                index % 6 !== 4 &&
                                                index % 6 !== 5 &&
                                                index % 6 !== 0 && (
                                                    <div className="absolute top-[50%] left-0 -translate-y-[90%] text-5xl text-white -ml-6 mt-4 hidden  md:hidden lg:block">
                                                        →
                                                    </div>
                                                )}
                                            {index % 6 !== 3 &&
                                                index % 6 !== 1 &&
                                                index % 6 !== 2 &&
                                                index % 6 !== 0 && (
                                                    <div className="absolute top-[50%] left-0 -translate-y-[90%] text-5xl text-white -ml-6 mt-4 hidden  md:hidden lg:block">
                                                        ←
                                                    </div>
                                                )}
                                            <div
                                                onClick={() => handleViewDetails(event)}
                                                className="rounded-3xs bg-darkslategray-100 items-center justify-center pt-[9px] pb-2 pr-3.5 pl-[15px] box-border min-w-[131px] z-[1] gap-20  cursor-pointer"
                                            >
                                                <div className="w-[300px] flex-1 relative leading-[28px] z-[2] m-auto">
                                                    <div
                                                        className="py-2 rounded-md text-2xl h-full"
                                                        style={{
                                                            background: `${getBgColor(index)}`,
                                                            color: `${getTextColors(index)}`,
                                                            fontFamily: `${fontFamily}`,
                                                        }}
                                                    >
                                                        <p className="m-0" style={{ fontFamily: `${fontFamily}` }}>{`${eventDate}`}</p>
                                                        <p className="m-0">{`${startTime} - ${endTime}`}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}

                            </div>
                        </div>
                        {selectedAgenda && (
                            <div
                                ref={modalRef}
                                className="fixed w-[85%] lg:w-[70%] md:w-[90%] lg:h-[75vh] md:h-[60vh] h-[70vh] mt-36 m-auto inset-0 z-50  "
                            >
                                <div className="relative  rounded-md w-[100%] overflow-y-auto lg:h-[75vh] md:h-[60vh] h-[70vh]">
                                    {/* Close Button for Modal */}
                                    <div className="absolute top-4 right-4">
                                        <IconButton onClick={closeModal}>
                                            <CloseIcon className="text-black  rounded-full text-4xl" />
                                        </IconButton>
                                    </div>
                                    <div>
                                        <AgendaDetail agendaData={selectedAgenda ? [selectedAgenda] : null} colors={colors} />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    {/* Agenda Button */}
                    <div className="flex items-center justify-end w-full max-w-[85%]" onClick={handleAgenda}>
                        <div className="relative cursor-pointer">
                            <Image src={AgendaCircle} alt="AgendaCircle" width={80} height={80} />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Image src={AgendaBookMark} alt="AgendaBookMark" width={40} height={40} />
                            </div>
                        </div>
                    </div>
                    {/* Snackbar Dialog */}
                    <Dialog
                        open={showSnackBar}
                        onClose={() => setShowSnackBar(false)}
                        fullScreen
                        TransitionComponent={Transition}
                    >
                        <DialogContent>
                            <AgendaDetail agendaData={events || null} colors={colors} />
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
            </section>
        </div>
    );
};

export default EventSchedule;

{
    /* <MdOutlineArrowForwardIos className="absolute mt-12 sm:block text-white" /> */
}
