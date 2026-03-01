import React, { useState, useCallback, useRef, useLayoutEffect } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AgendaDetail from './DetailAgenda';
import AgendaCircle from './assets/btn_circle.png';
import AgendaBookMark from './assets/bookmark.png';
// import { IoIosCloseCircle } from 'react-icons/io';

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
            <section
                className="self-stretch flex flex-row items-start justify-start pt-0 pb-7 pr-0 pl-0.5 box-border max-w-full text-17xl font-noto-sans"
                style={{
                    background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                }}
            >
                <div className="flex-1 flex flex-col items-center justify-start pt-[30px] px-5 pb-[90px] box-border gap-[40px] max-w-full mt-12">
                    {/* ******************* */}
                    <div className="w-auto max-w-[700px] ">
                        <h3
                            className="self-stretch relative m-auto text-center w-auto"
                            // style={{ color: `${colors.primaryColor}` }}
                            dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
                        />
                    </div>
                    {/* ******************* */}

                    <div className="self-stretch flex flex-row items-start justify-center py-0 px-2 box-border max-w-full border-[2px] m-auto w-[80%]">
                        <p
                            className="relative  whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${eventData.description}`,
                            }}
                        />
                    </div>
                    <div className="lg:w-[90%] md:w-[100%] flex flex-col items-start justify-start gap-[26px] text-xl font-text-3" >
                        {events?.map((event, idx) => {
                            const startTime = formatTime(event.startTime);
                            const endTime = formatTime(event.endTime);
                            const eventDate = formatDate(event.day);

                            return (
                                <div
                                    onClick={() => handleViewDetails(event)}
                                    key={idx}
                                    className="m-auto w-[85%] hover:w-[90%] transition duration-700 lg:py-2 hover:shadow-[0px_4px_4px_rgba(0,_0,_0,_0.25)] self-stretch flex flex-row flex-wrap items-center justify-center gap-4 h-auto text-xl font-text-3 rounded-md cursor-pointer"
                                    style={{
                                        background: `linear-gradient(180deg, ${colors.fourthColor}, ${colors.fifthColor})`,
                                        transitionProperty: 'height, width',
                                        transitionDelay: '50ms',
                                        fontFamily: `${fontFamily.font}`
                                    }}
                                >
                                    <div className="bg-primary lg:rounded-l-md w-full md:w-[30%] flex items-center justify-center box-border whitespace-nowrap text-white text-center">
                                        <div className="flex-1 relative whitespace-pre-wrap item-center justify-center mt-4 lg:mt-0 md:mt-4 bg-transparent">
                                            <p className="bg-transparent">{eventDate}</p>
                                            <p className="bg-transparent">{`${startTime} - ${endTime}`}</p>
                                        </div>
                                    </div>
                                    <div className="bg-white lg:rounded-md rounded-b-md w-full lg:w-[66%] flex items-start justify-start py-[25px] px-6 box-border shadow-[0px_4px_4px_rgba(0,_0,_0,_0.25)]">
                                        <div
                                            className="w-full relative inline-block max-w-full"
                                            dangerouslySetInnerHTML={{ __html: event.heading }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                        {/* Modal */}
                        {selectedAgenda && (
                            <div
                                ref={modalRef}
                                className="fixed w-[85%] lg:w-[70%] md:w-[90%] lg:h-[75vh] md:h-[60vh] h-[70vh] mt-36 m-auto inset-0 z-50  "
                            >
                                <div className="relative  rounded-md shadow-lg w-[100%] overflow-y-auto lg:h-[75vh] md:h-[60vh] h-[70vh]">
                                    {/* Close Button for Modal */}
                                    <div className="absolute top-4 right-4">
                                        <IconButton onClick={closeModal}>
                                            <CloseIcon className="text-black  rounded-full text-4xl" />
                                        </IconButton>
                                    </div>
                                    {/* <AgendaDetail agendaData={selectedAgenda ? [selectedAgenda] : null} colors={colors} /> */}
                                    <div>
                                        <AgendaDetail agendaData={selectedAgenda ? [selectedAgenda] : null} colors={colors} />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    {/* Agenda Button */}
                    <div className="flex items-center justify-end w-full max-w-[85%]">
                        <div className="relative cursor-pointer " onClick={handleAgenda}>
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



// import React, { useState, useCallback, useRef, useLayoutEffect } from 'react';
// import Image from 'next/image';
// import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
// import CloseIcon from '@mui/icons-material/Close';
// import AgendaDetail from './DetailAgenda';
// import AgendaCircle from './assets/btn_circle.png';
// import AgendaBookMark from './assets/bookmark.png';
// // import { IoIosCloseCircle } from 'react-icons/io';

// const Transition = React.forwardRef(function Transition(props, ref) {
//     return <Slide direction="up" ref={ref} {...props} />;
// });

// const EventSchedule = ({ eventData, colors, fontFamily }) => {
//     const events = eventData.data;
//     const [showSnackBar, setShowSnackBar] = useState(false);
//     const [selectedAgenda, setSelectedAgenda] = useState(null);

//     const formatTime = (timestamp) => {
//         let [hours, minutes] = timestamp.split(':').map(Number);
//         let period = hours >= 12 ? 'PM' : 'AM';
//         hours = hours % 12 || 12;
//         minutes = minutes < 10 ? '0' + minutes : minutes;
//         return hours + ':' + minutes + ' ' + period;
//     };

//     const formatDate = (timestamp) => {
//         const options = { year: 'numeric', month: 'long', day: 'numeric' };
//         const date = new Date(timestamp);
//         return date.toLocaleDateString('en-US', options);
//     };

//     const handleAgenda = useCallback(() => {
//         setShowSnackBar(true);
//     }, []);

//     const modalRef = useRef(null);

//     const closeModal = () => {
//         setSelectedAgenda(null);
//     };

//     useLayoutEffect(() => {
//         function handleClickOutside(event) {
//             if (modalRef.current && !modalRef.current.contains(event.target)) {
//                 closeModal();
//             }
//         }

//         document.addEventListener('mousedown', handleClickOutside);

//         return () => {
//             document.removeEventListener('mousedown', handleClickOutside);
//         };
//     }, [modalRef, closeModal]);

//     const handleViewDetails = (eventDetails) => {
//         setSelectedAgenda(eventDetails);
//     };

//     return (
//         <div>
//             <section
//                 className="self-stretch flex flex-row items-start justify-start pt-0 pb-7 pr-0 pl-0.5 box-border max-w-full text-17xl font-noto-sans"
//                 // style={{
//                 //     background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
//                 // }}
//                 style={{backgroundColor: `${colors.tertiaryColor}`}}
//             >
//                 <div className="flex-1 flex flex-col items-center justify-start pt-[30px] px-5 pb-[90px] box-border gap-[40px] max-w-full mt-12">
//                     {/* ******************* */}
//                     <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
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
//                                     dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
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
//                     {/* ******************* */}

//                     <div className="self-stretch flex flex-row items-start justify-center py-0 px-2 box-border max-w-full border-[2px] m-auto w-[80%]">
//                         <p
//                             className="relative  whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${eventData.description}`,
//                             }}
//                         />
//                     </div>
//                     <div className="lg:w-[90%] md:w-[100%] flex flex-col items-start justify-start gap-[26px] text-xl font-text-3" >
//                         {events?.map((event, idx) => {
//                             const startTime = formatTime(event.startTime);
//                             const endTime = formatTime(event.endTime);
//                             const eventDate = formatDate(event.day);

//                             return (
//                                 <div
//                                     onClick={() => handleViewDetails(event)}
//                                     key={idx}
//                                     className="m-auto w-[85%] hover:w-[90%] transition duration-700 lg:py-2 hover:shadow-[0px_4px_4px_rgba(0,_0,_0,_0.25)] self-stretch flex flex-row flex-wrap items-center justify-center gap-4 h-auto text-xl font-text-3 rounded-md cursor-pointer"
//                                     style={{
//                                         background: `linear-gradient(180deg, ${colors.fourthColor}, ${colors.fifthColor})`,
//                                         transitionProperty: 'height, width',
//                                         transitionDelay: '50ms',
//                                         fontFamily: `${fontFamily.font}`
//                                     }}
//                                 >
//                                     <div className="bg-primary lg:rounded-l-md w-full md:w-[30%] flex items-center justify-center box-border whitespace-nowrap text-white text-center">
//                                         <div className="flex-1 relative whitespace-pre-wrap item-center justify-center mt-4 lg:mt-0 md:mt-4 bg-transparent">
//                                             <p className="bg-transparent">{eventDate}</p>
//                                             <p className="bg-transparent">{`${startTime} - ${endTime}`}</p>
//                                         </div>
//                                     </div>
//                                     <div className="bg-white lg:rounded-md rounded-b-md w-full lg:w-[66%] flex items-start justify-start py-[25px] px-6 box-border shadow-[0px_4px_4px_rgba(0,_0,_0,_0.25)]">
//                                         <div
//                                             className="w-full relative inline-block max-w-full"
//                                             dangerouslySetInnerHTML={{ __html: event.heading }}
//                                         />
//                                     </div>
//                                 </div>
//                             );
//                         })}
//                         {/* Modal */}
//                         {selectedAgenda && (
//                             <div
//                                 ref={modalRef}
//                                 className="fixed w-[85%] lg:w-[70%] md:w-[90%] lg:h-[75vh] md:h-[60vh] h-[70vh] mt-36 m-auto inset-0 z-50  "
//                             >
//                                 <div className="relative  rounded-md shadow-lg w-[100%] overflow-y-auto lg:h-[75vh] md:h-[60vh] h-[70vh]">
//                                     {/* Close Button for Modal */}
//                                     <div className="absolute top-4 right-4">
//                                         <IconButton onClick={closeModal}>
//                                             <CloseIcon className="text-black  rounded-full text-4xl" />
//                                         </IconButton>
//                                     </div>
//                                     {/* <AgendaDetail agendaData={selectedAgenda ? [selectedAgenda] : null} colors={colors} /> */}
//                                     <div>
//                                         <AgendaDetail agendaData={selectedAgenda ? [selectedAgenda] : null} colors={colors} />
//                                     </div>
//                                 </div>
//                             </div>
//                         )}
//                     </div>
//                     {/* Agenda Button */}
//                     <div className="flex items-center justify-end w-full max-w-[85%]">
//                         <div className="relative cursor-pointer " onClick={handleAgenda}>
//                             <Image src={AgendaCircle} alt="AgendaCircle" width={80} height={80} />
//                             <div className="absolute inset-0 flex items-center justify-center">
//                                 <Image src={AgendaBookMark} alt="AgendaBookMark" width={40} height={40} />
//                             </div>
//                         </div>
//                     </div>
//                     {/* Snackbar Dialog */}
//                     <Dialog
//                         open={showSnackBar}
//                         onClose={() => setShowSnackBar(false)}
//                         fullScreen
//                         TransitionComponent={Transition}
//                     >
//                         <DialogContent>
//                             <AgendaDetail agendaData={events || null} colors={colors} />
//                         </DialogContent>
//                         <IconButton
//                             onClick={() => setShowSnackBar(false)}
//                             autoFocus
//                             sx={{ position: 'absolute', top: -8, right: -10, color: 'white' }}
//                         >
//                             <CloseIcon color="success" style={{ color: 'black' }} />
//                         </IconButton>
//                     </Dialog>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default EventSchedule;
