import React, { useState, useCallback } from 'react';
import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import Image from 'next/image';
// import { convert } from 'html-to-text';
import AgendaDetail from './DetailAgenda';
// import style from './style/event-schedule.module.css';
import AgendaCircle from './assets/btn_circle.png';
import AgendaBookMark from './assets/bookmark.png';

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const EventSchedule = ({ eventData, colors }) => {
    const events = eventData.data;
    const [showSnackBar, setShowSnackBar] = useState(false);

    const formatTime = (timestamp) => {
        let date = new Date(timestamp);
        let hours = date.getHours();
        let minutes = date.getMinutes();
        let ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        return hours + ':' + minutes + ' ' + ampm;
    };

    const formatDate = (timestamp) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        const date = new Date(timestamp);
        return date.toLocaleDateString('en-US', options);
    };

    const handleAgenda = useCallback(() => {
        setShowSnackBar(true);
    }, []);
    return (
        <>
            <section className="self-stretch flex flex-row items-start justify-start pt-0 px-0 pb-[62px] box-border max-w-full text-left text-17xl text-white font-noto-sans mq800:pb-10 mq800:box-border">
                <div
                    className="flex-1 flex flex-col items-start justify-start pt-[33px]  pb-[50px] box-border relative gap-[60px] max-w-full w-full"
                    style={{
                        background: `linear-gradient(90deg, ${colors.primaryColor},  ${colors.secondaryColor})`,
                    }}
                >
                    <div className="self-stretch flex flex-row items-center justify-center">
                        <h2
                            className="m-0 relative text-inherit uppercase font-semibold font-inherit z-[1] text-center text-4xl p-2"
                            dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
                        />
                    </div>

                    <div className="self-stretch grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-1 items-start justify-center text-center text-base font-text-3 border-2 lg:w-full gap-10 m-auto pb-10 h-auto">
                        {events?.map((event, idx) => {
                            const startTime = formatTime(event.startTime);
                            const endTime = formatTime(event.endTime);
                            const eventDate = formatDate(event.startTime);
                            // const isLastEvent = idx === events.length - 1; // Check if current event is the last one
                            return (
                                <div
                                    key={idx}
                                    className="flex-1 box-border flex flex-col items-start justify-start pt-[23px] px-0 pb-0 relative gap-[20px] min-w-[191px] w-[220px] z-[2] text-center text-base text-white font-text-3 border-[2px] border-solid border-red-700 rounded-md m-auto mt-6"
                                >
                                    <div className="self-stretch flex flex-row items-center justify-center py-0">
                                        <div className="flex-1 relative leading-[28px] z-[1] text-2xl ">
                                            <p className="m-0 "> {`${eventDate}`}</p>
                                            <p className="m-0 ">{`${startTime} - ${endTime}`}</p>
                                        </div>
                                    </div>

                                    <button className="cursor-pointer [border:none] pt-[18px] px-[19px] pb-[11px] self-stretch flex flex-row items-start justify-start whitespace-nowrap z-[3] bg-red-500 rounded-md">
                                        <div
                                            className="h-[53px] flex-1 relative text-xl font-semibold font-text-3 text-whitesmoke-100 text-center inline-block z-[4]"
                                            style={{ whiteSpace: 'pre-line' }}
                                            dangerouslySetInnerHTML={{ __html: event.heading }}
                                        />
                                    </button>

                                    <div className="absolute right-[-25px] bottom-[70px] z-1 border-2 border-solid border-t-[15px] border-t-transparent border-l-[20px] border-l-red-500 border-b-[15px] border-b-transparent border-r-transparent" />
                                </div>
                            );
                        })}
                    </div>
                    {/* Agenda Button */}
                    <div className="flex items-center justify-end w-full max-w-[85%] ml-20" onClick={handleAgenda}>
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
                            <AgendaDetail agendaData={events || null} />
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
        </>
    );
};

export default EventSchedule;
