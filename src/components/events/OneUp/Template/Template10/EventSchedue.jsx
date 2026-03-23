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
//                 style={{
//                     background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
//                 }}
//             >
//                 <div className="flex-1 flex flex-col items-center justify-start pt-[30px] px-5 pb-[90px] box-border gap-[40px] max-w-full mt-12">
//                     {/* ******************* */}
//                     <div className="w-auto max-w-[700px] ">
//                         <h3
//                             className="self-stretch relative m-auto text-center w-auto"
//                             // style={{ color: `${colors.primaryColor}` }}
//                             dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
//                         />
//                     </div>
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



import React, { useState } from 'react';
import Image from 'next/image';

const EventSchedule = ({ eventData, colors, fontFamily }) => {

    const events = eventData.data;

    const [hoveredSpeaker, setHoveredSpeaker] = useState(null);
    const [expandedCards, setExpandedCards] = useState({});

    const formatTime = (timestamp) => {
        let [hours, minutes] = timestamp.split(':').map(Number);
        let period = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        return hours + ':' + minutes + ' ' + period;
    };

    const formatDate = (timestamp) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(timestamp).toLocaleDateString('en-US', options);
    };

    const toggleDescription = (idx, e) => {
        e.stopPropagation();

        setExpandedCards(prev => ({
            ...prev,
            [idx]: !prev[idx]
        }));
    };

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    return (
        <section
            className="self-stretch flex flex-row justify-start pt-6 pb-6 max-w-full"
            style={{ backgroundColor: "white" }}
        >
            <div className="flex-1 flex flex-col items-center px-5 gap-[10px] max-w-full">

                {/* Heading */}

                <div className="self-stretch flex flex-col items-center justify-center box-border gap-[8px] max-w-full md:px-6 md:mb-4">
                    <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto">
                        <div className="flex flex-col items-center justify-center box-border min-w-[175px] max-w-[300px] md:flex-1">
                            <div className="relative mr-2 sm:mr-3">
                                <div
                                    className="w-8 sm:w-16 md:w-20 lg:w-56 rounded-full"
                                    style={{
                                        height: '4px',
                                        clipPath: 'polygon(0 50%, 100% 0, 100% 100%, 0 50%)',
                                        backgroundColor: `${colors.secondaryColor || '#deeppink'}`
                                    }}
                                />
                            </div>
                        </div>
                        <div className="w-auto max-w-[700px]">
                            <h3
                                className="self-stretch relative m-auto mx-0 text-center w-auto mt-0 mb-0"
                                style={{ color: `${colors.primaryColor || '#deeppink'}` }}
                                dangerouslySetInnerHTML={{ __html: `${eventData.groupHeading}` }}
                            />
                        </div>
                        <div className="flex flex-col items-center justify-center px-0 pb-0 box-border min-w-[170px] max-w-[300px] md:flex-1">
                            <div className="relative ml-2 sm:ml-3">
                                <div
                                    className="w-8 sm:w-16 md:w-20 lg:w-56 rounded-full"
                                    style={{
                                        height: '4px',
                                        clipPath: 'polygon(0 0, 100% 50%, 0 100%, 0 0)',
                                        backgroundColor: `${colors.secondaryColor || '#deeppink'}`
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>


                {/* Cards */}

                <div className="lg:w-[80%] md:w-[90%] w-full flex flex-col gap-[13px]">

                    {events?.map((event, idx) => {

                        const startTime = formatTime(event.startTime);
                        const endTime = formatTime(event.endTime);
                        const eventDate = formatDate(event.day);
                        const isExpanded = expandedCards[idx];

                        return (

                            <div
                                key={idx}
                                className="rounded-3xl transition duration-500 cursor-pointer"
                                style={{
                                    background: colors.secondaryColor,
                                    fontFamily: fontFamily.font
                                }}
                            >

                                <div className="p-5 md:p-8">

                                    {/* DATE + TIME */}

                                    <div className="flex flex-wrap items-center gap-4 text-white/90 mb-3">

                                        {/* DATE */}

                                        <div className="flex items-center gap-2">

                                            <svg
                                                className="w-4 h-4"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path d="M6 2a1 1 0 000 2h8a1 1 0 100-2H6z" />
                                                <path
                                                    fillRule="evenodd"
                                                    d="M5 4a3 3 0 00-3 3v6a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H5zm0 3a1 1 0 000 2h10a1 1 0 100-2H5z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>

                                            <span className="text-sm font-semibold">
                                                {eventDate}
                                            </span>

                                        </div>


                                        {/* TIME */}

                                        <div className="flex items-center gap-2">

                                            <svg
                                                className="w-4 h-4"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>

                                            <span className="text-sm font-semibold">
                                                {startTime} - {endTime}
                                            </span>

                                        </div>

                                    </div>


                                    {/* TITLE */}

                                    <h3
                                        className="text-base sm:text-lg md:text-xl font-bold text-white mb-3"
                                        dangerouslySetInnerHTML={{
                                            __html: removeFontFamily(event.heading)
                                        }}
                                        style={{fontFamily: fontFamily.font}}
                                    />


                                    {/* SPEAKERS */}

                                    {event.speakers?.length > 0 && (

                                        <div className="flex gap-4 mb-3 flex-wrap">

                                            {event.speakers.map((speaker, speakerIdx) => (

                                                <div
                                                    key={speakerIdx}
                                                    className="relative flex flex-col items-center"
                                                    onMouseEnter={() =>
                                                        setHoveredSpeaker(`${idx}-${speakerIdx}`)
                                                    }
                                                    onMouseLeave={() =>
                                                        setHoveredSpeaker(null)
                                                    }
                                                >

                                                    <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-black/50 hover:border-black transition hover:scale-110">

                                                        <Image
                                                            src={speaker.image}
                                                            alt={speaker.name}
                                                            fill
                                                            className="object-cover"
                                                        />

                                                    </div>

                                                    <p className="text-white text-xs md:text-sm text-center mt-1 line-clamp-2">

                                                        {speaker.name}

                                                    </p>


                                                    {/* hover popup */}

                                                    {hoveredSpeaker === `${idx}-${speakerIdx}` && (

                                                        <div className="hidden sm:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-10">

                                                            <div className="bg-white rounded-lg shadow-xl p-2 min-w-[220px]">

                                                                <p className="font-semibold text-gray-900 text-sm">

                                                                    {speaker.name}

                                                                </p>

                                                                <p className="text-gray-700 text-xs mt-1">

                                                                    {speaker.designation}

                                                                </p>

                                                                {speaker.linkdinUrl && (

                                                                    <a
                                                                        href={speaker.linkdinUrl}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="text-blue-600 text-xs mt-2 inline-block hover:underline"
                                                                    >

                                                                        View LinkedIn

                                                                    </a>

                                                                )}

                                                            </div>

                                                        </div>

                                                    )}

                                                </div>

                                            ))}

                                        </div>

                                    )}


                                    {/* DESCRIPTION TOGGLE */}

                                    {event.paragraph && (

                                        <div>

                                            <div className="flex justify-end">

                                                <button
                                                    onClick={(e) =>
                                                        toggleDescription(idx, e)
                                                    }
                                                    className="text-white text-xs sm:text-sm"
                                                >

                                                    {isExpanded
                                                        ? "Hide Details"
                                                        : "View Details"}

                                                </button>

                                            </div>


                                            <div
                                                className={`transition-all duration-300 overflow-hidden ${isExpanded
                                                        ? "max-h-96 mt-3 opacity-100"
                                                        : "max-h-0 opacity-0"
                                                    }`}
                                            >

                                                <div
                                                    className="text-white/80 text-sm md:text-base"
                                                    dangerouslySetInnerHTML={{
                                                        __html: event.paragraph
                                                    }}
                                                />

                                            </div>

                                        </div>

                                    )}

                                </div>

                            </div>

                        );

                    })}

                </div>

            </div>

        </section>
    );

};

export default EventSchedule;