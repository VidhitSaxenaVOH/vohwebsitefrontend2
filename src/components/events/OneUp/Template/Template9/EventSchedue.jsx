// import React, { useState, useCallback, useRef, useLayoutEffect } from 'react';
// import Image from 'next/image';
// import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
// import CloseIcon from '@mui/icons-material/Close';
// import AgendaDetail from './DetailAgenda';
// import AgendaCircle from './assets/btn_circle.png';
// import AgendaBookMark from './assets/bookmark.png';

// const Transition = React.forwardRef(function Transition(props, ref) {
//     return <Slide direction="up" ref={ref} {...props} />;
// });

// const EventSchedule = ({ eventData, colors, fontFamily }) => {
//     const events = eventData.data;
//     const [showSnackBar, setShowSnackBar] = useState(false);
//     const [selectedAgenda, setSelectedAgenda] = useState(null);
//     const [hoveredSpeaker, setHoveredSpeaker] = useState(null);
//     const [expandedCards, setExpandedCards] = useState({});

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
//     }, [modalRef]);

//     const handleViewDetails = (eventDetails) => {
//         setSelectedAgenda(eventDetails);
//     };

//     const toggleDescription = (idx, e) => {
//         e.stopPropagation();
//         setExpandedCards(prev => ({
//             ...prev,
//             [idx]: !prev[idx]
//         }));
//     };

//     const removeFontFamily = (htmlString) => {
//         return htmlString.replace(/font-family:[^;"]*;?/gi, "");
//     };

//     // console.log("Schedule data: ", eventData);

//     return (
//         <div>
//             <section
//                 className="self-stretch flex flex-row items-start justify-start pt-0 pb-0 pr-0 pl-0.5 box-border max-w-full text-17xl font-noto-sans"
//                 style={{ backgroundColor: `${colors.tertiaryColor}` }}
//             >
//                 <div className="flex-1 flex flex-col items-center justify-start pt-[10px] px-5 md:pb-[30px] box-border gap-[40px] max-w-full mt-8">
//                     {/* Header Section */}
//                     <div className="relative w-full flex justify-center items-center py-2 sm:py-10 lg:py-12 bg-transparent">
//                         <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//                             {/* Left sidebar element */}
//                             <div
//                                 className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-6 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
//                                 style={{ backgroundColor: colors.secondaryColor }}
//                             />

//                             <h1
//                                 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
//                                 style={{
//                                     fontFamily: "Cinzel",
//                                     color: colors.fourthColor
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
//                             />
//                         </div>
//                     </div>

//                     {/* Description */}
//                     {/* <div className="self-stretch flex flex-row items-start justify-center py-0 px-2 box-border max-w-full border-[2px] m-auto w-[80%]">
//                         <p
//                             className="relative whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${eventData.description}`,
//                             }}
//                         />
//                     </div> */}

//                     {/* Event Cards */}
//                     <div className="lg:w-[80%] md:w-[80%] flex flex-col items-start justify-start gap-[26px] text-xl font-text-3">
//                         {events?.map((event, idx) => {
//                             const startTime = formatTime(event.startTime);
//                             const endTime = formatTime(event.endTime);
//                             const eventDate = formatDate(event.day);
//                             const isExpanded = expandedCards[idx];

//                             return (
//                                 <div
//                                     onClick={() => handleViewDetails(event)}
//                                     key={idx}
//                                     className="
//         m-auto
//         w-full 
//         sm:w-[100%] 
//         md:w-[100%] 
//         lg:w-[85%] 
//         xl:w-[85%]
//         transition 
//         duration-500 
//         self-stretch 
//         rounded-3xl 
//         cursor-pointer 
//         overflow-hidden
//     "
//                                     style={{
//                                         background: `linear-gradient(135deg, ${colors.secondaryColor}, ${colors.fifthColor})`,
//                                         transitionProperty: 'all',
//                                         fontFamily: `${fontFamily.font}`
//                                     }}
//                                 >
//                                     {/* Card Content */}
//                                     <div className="p-6 py-3 md:p-12 md:py-6 md:px-8">
//                                         {/* Time and Title Section */}
//                                         <div className="flex items-start gap-4 mb-2">
//                                             <div className="flex items-center gap-2 text-white/90">
//                                                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                                                     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
//                                                 </svg>
//                                                 <span className="text-sm font-semibold">{`${startTime} - ${endTime}`}</span>
//                                             </div>
//                                         </div>

//                                         {/* Heading */}
//                                         <h3
//                                             className="text-base sm:text-lg md:text-xl font-bold text-white mb-2 leading-tight"
//                                             // dangerouslySetInnerHTML={{ __html: event.heading }}
//                                             style={{ fontFamily: fontFamily.font}}
//                                             dangerouslySetInnerHTML={{ __html: removeFontFamily(event.heading) }}
//                                         />

//                                         {/* Speakers Section */}
//                                         {event.speakers && event.speakers.length > 0 && (
//                                             <div className="flex items-start gap-3 pt-0 border-t border-white/20">
//                                                 {/* <span className="text-white/70 text-sm font-medium mt-3">By</span> */}
//                                                 <div className="flex items-start gap-4">
//                                                     {event.speakers.map((speaker, speakerIdx) => (
//                                                         <div
//                                                             key={speakerIdx}
//                                                             className="relative flex flex-col items-center"
//                                                             onMouseEnter={() => setHoveredSpeaker(`${idx}-${speakerIdx}`)}
//                                                             onMouseLeave={() => setHoveredSpeaker(null)}
//                                                         >
//                                                             {/* Speaker Image */}
//                                                             <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-black/50 hover:border-black transition-all duration-300 hover:scale-110">
//                                                                 <Image
//                                                                     src={speaker.image}
//                                                                     alt={speaker.name}
//                                                                     fill
//                                                                     className="object-cover"
//                                                                 />
//                                                             </div>

//                                                             {/* Speaker Name */}
//                                                             <p className="text-white text-xs md:text-sm font-medium mt-0 text-center max-w-[80px] line-clamp-2">
//                                                                 {speaker.name}
//                                                             </p>

//                                                             {/* Hover Card */}
//                                                             {hoveredSpeaker === `${idx}-${speakerIdx}` && (
//                                                                 <div className="absolute bottom-full left-full transform -translate-x-1/2 mb-1 z-10 pointer-events-none">
//                                                                     <div className="bg-white rounded-lg shadow-xl p-1 min-w-[250px]">
//                                                                         <p className="font-semibold text-gray-900 text-sm">{speaker.name}</p>
//                                                                         <p className="text-gray-800 text-xs mt-1">{speaker.designation}</p>
//                                                                         {speaker.linkdinUrl && (
//                                                                             <a
//                                                                                 href={speaker.linkdinUrl}
//                                                                                 target="_blank"
//                                                                                 rel="noopener noreferrer"
//                                                                                 className="text-blue-600 text-xs mt-2 inline-block hover:underline pointer-events-auto"
//                                                                                 onClick={(e) => e.stopPropagation()}
//                                                                             >
//                                                                                 View LinkedIn
//                                                                             </a>
//                                                                         )}
//                                                                         {/* Arrow pointer */}
//                                                                         <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-2">
//                                                                             <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-white"></div>
//                                                                         </div>
//                                                                     </div>
//                                                                 </div>
//                                                             )}
//                                                         </div>
//                                                     ))}
//                                                 </div>
//                                             </div>
//                                         )}

//                                         {/* Toggle Button for Description */}
//                                         {event.paragraph && (
//                                             <div className="mt-2 mr-6">
//                                                 <div className="flex justify-end">
//                                                     <button
//                                                         onClick={(e) => toggleDescription(idx, e)}
//                                                         className="flex items-center gap-2 text-white/90 hover:text-white transition-colors duration-200"
//                                                     >
//                                                         <span className="text-xs sm:text-sm font-medium">
//                                                             {isExpanded ? 'Hide Details' : 'View Details'}
//                                                         </span>
//                                                         <svg
//                                                             className={`w-3 h-3 sm:w-5 sm:h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
//                                                             fill="none"
//                                                             stroke="currentColor"
//                                                             viewBox="0 0 24 24"
//                                                         >
//                                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                                                         </svg>
//                                                     </button>
//                                                 </div>

//                                                 {/* Paragraph/Description - Collapsible */}
//                                                 <div
//                                                     className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'
//                                                         }`}
//                                                 >
//                                                     <div
//                                                         className="text-white/80 text-sm md:text-base leading-relaxed"
//                                                         dangerouslySetInnerHTML={{ __html: event.paragraph }}
//                                                     />
//                                                 </div>
//                                             </div>
//                                         )}
//                                     </div>
//                                 </div>
//                             );
//                         })}

//                         {/* Modal */}
//                         {/* {selectedAgenda && (
//                             <div
//                                 ref={modalRef}
//                                 className="fixed w-[85%] lg:w-[70%] md:w-[90%] lg:h-[75vh] md:h-[60vh] h-[70vh] mt-36 m-auto inset-0 z-50"
//                             >
//                                 <div className="relative rounded-md shadow-lg w-[100%] overflow-y-auto lg:h-[75vh] md:h-[60vh] h-[70vh]">
//                                     <div className="absolute top-4 right-4">
//                                         <IconButton onClick={closeModal}>
//                                             <CloseIcon className="text-black rounded-full text-4xl" />
//                                         </IconButton>
//                                     </div>
//                                     <div>
//                                         <AgendaDetail agendaData={selectedAgenda ? [selectedAgenda] : null} colors={colors} />
//                                     </div>
//                                 </div>
//                             </div>
//                         )} */}
//                     </div>

//                     {/* Agenda Button */}
//                     {/* <div className="flex items-center justify-end w-full max-w-[85%]">
//                         <div className="relative cursor-pointer" onClick={handleAgenda}>
//                             <Image src={AgendaCircle} alt="AgendaCircle" width={80} height={80} />
//                             <div className="absolute inset-0 flex items-center justify-center">
//                                 <Image src={AgendaBookMark} alt="AgendaBookMark" width={40} height={40} />
//                             </div>
//                         </div>
//                     </div> */}

//                     {/* Snackbar Dialog */}
//                     {/* <Dialog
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
//                     </Dialog> */}
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default EventSchedule;


import React, { useState, useCallback, useRef, useLayoutEffect } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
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
    const [hoveredSpeaker, setHoveredSpeaker] = useState(null);
    const [tappedSpeaker, setTappedSpeaker] = useState(null);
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
    }, [modalRef]);

    const handleViewDetails = (eventDetails) => {
        setSelectedAgenda(eventDetails);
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

    // Handle speaker tap for mobile devices
    const handleSpeakerInteraction = (idx, speakerIdx, e) => {
        e.stopPropagation();
        const key = `${idx}-${speakerIdx}`;
        if (tappedSpeaker === key) {
            setTappedSpeaker(null);
        } else {
            setTappedSpeaker(key);
        }
    };

    // Close speaker card when tapping outside
    useLayoutEffect(() => {
        function handleTapOutside(event) {
            if (tappedSpeaker && !event.target.closest('.speaker-card-container')) {
                setTappedSpeaker(null);
            }
        }

        document.addEventListener('touchstart', handleTapOutside);
        document.addEventListener('mousedown', handleTapOutside);

        return () => {
            document.removeEventListener('touchstart', handleTapOutside);
            document.removeEventListener('mousedown', handleTapOutside);
        };
    }, [tappedSpeaker]);

    console.log("Events scheduel data: ", eventData)
    return (
        <div>
            <section
                className="self-stretch flex flex-row items-start justify-start pt-0 pb-0 pr-0 pl-0.5 box-border max-w-full text-17xl font-noto-sans"
                style={{ backgroundColor: `${colors.tertiaryColor}` }}
            >
                <div className="flex-1 flex flex-col items-center justify-start pt-[10px] px-3 sm:px-5 pb-6 md:pb-[30px] box-border gap-6 sm:gap-[40px] max-w-full mt-4 sm:mt-8">
                    {/* Header Section */}
                    <div className="relative w-full flex justify-center items-center py-4 sm:py-10 lg:py-12 bg-transparent">
                        <div className="flex items-center gap-2 sm:gap-4 md:gap-5 lg:gap-6">
                            {/* Left sidebar element */}
                            <div
                                className="w-1 sm:w-2 md:w-1.5 lg:w-2 h-5 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
                                style={{ backgroundColor: colors.secondaryColor }}
                            />

                            <h1
                                className="text-xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
                                style={{
                                    fontFamily: "Cinzel",
                                    color: colors.fourthColor
                                }}
                                dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
                            />
                        </div>
                    </div>

                    {/* <div className="max-w-4xl text-center text-base sm:text-lg mb-2 leading-relaxed -mt-10">
                        <p
                            className="relative whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${eventData.day}`,
                            }}
                            style={{fontFamily: `${fontFamily.font}` }}
                        />
                    </div> */}

                    {/* Event Cards */}
                    <div className="w-full lg:w-[80%] md:w-[80%] flex flex-col items-start justify-start gap-4 sm:gap-[26px] text-xl font-text-3">
                        {events?.map((event, idx) => {
                            const startTime = formatTime(event.startTime);
                            const endTime = formatTime(event.endTime);
                            const eventDate = formatDate(event.day);
                            const isExpanded = expandedCards[idx];

                            return (
                                <div
                                    onClick={() => handleViewDetails(event)}
                                    key={idx}
                                    className="
                                        m-auto
                                        w-full 
                                        sm:w-[100%] 
                                        md:w-[100%] 
                                        lg:w-[85%] 
                                        xl:w-[85%]
                                        transition 
                                        duration-500 
                                        self-stretch 
                                        rounded-2xl
                                        sm:rounded-3xl 
                                        cursor-pointer 
                                        overflow-visible
                                    "
                                    style={{
                                        background: `linear-gradient(135deg, ${colors.secondaryColor}, ${colors.fifthColor})`,
                                        transitionProperty: 'all',
                                        fontFamily: `${fontFamily.font}`
                                    }}
                                >
                                    {/* Card Content */}
                                    <div className="p-4 py-3 sm:p-6 sm:py-4 md:p-12 md:py-6 md:px-8">
                                        {/* Time and Title Section */}
                                        <div className="flex items-start gap-2 sm:gap-4 mb-1.5 sm:mb-2">
                                            <div className="flex items-center gap-1.5 sm:gap-2 text-white/90">
                                                <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">{`${startTime} - ${endTime}`}</span>
                                            </div>
                                        </div>

                                        {/* Heading */}
                                        <h3
                                            className="text-sm sm:text-lg md:text-xl font-bold text-white mb-2 leading-snug sm:leading-tight"
                                            style={{ fontFamily: fontFamily.font }}
                                            dangerouslySetInnerHTML={{ __html: removeFontFamily(event.heading) }}
                                        />

                                        {/* Speakers Section */}
                                        {event.speakers && event.speakers.length > 0 && (
                                            <div className="flex items-start gap-2 sm:gap-3 pt-0 border-t border-white/20">
                                                <div className="flex items-start gap-2 sm:gap-4 flex-wrap">
                                                    {event.speakers.map((speaker, speakerIdx) => (
                                                        <div
                                                            key={speakerIdx}
                                                            className="relative flex flex-col items-center speaker-card-container"
                                                            onMouseEnter={() => setHoveredSpeaker(`${idx}-${speakerIdx}`)}
                                                            onMouseLeave={() => setHoveredSpeaker(null)}
                                                            onClick={(e) => handleSpeakerInteraction(idx, speakerIdx, e)}
                                                        >
                                                            {/* Speaker Image */}
                                                            <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-black/50 hover:border-black transition-all duration-300 hover:scale-110">
                                                                <Image
                                                                    src={speaker.image}
                                                                    alt={speaker.name}
                                                                    fill
                                                                    className="object-cover"
                                                                />
                                                            </div>

                                                            {/* Speaker Name */}
                                                            <p className="text-white text-[10px] sm:text-xs md:text-sm font-medium mt-0.5 sm:mt-0 text-center max-w-[60px] sm:max-w-[80px] line-clamp-2 leading-tight">
                                                                {speaker.name}
                                                            </p>

                                                            {/* Hover/Tap Card */}
                                                            {(hoveredSpeaker === `${idx}-${speakerIdx}` || tappedSpeaker === `${idx}-${speakerIdx}`) && (
                                                                <div className="hidden sm:block absolute bottom-full left-1/2 transform -translate-x-1/2 sm:left-full sm:translate-x-0 sm:-translate-x-1/2 mb-1 z-20">
                                                                    <div className="bg-white rounded-lg shadow-xl p-2 sm:p-1 min-w-[180px] sm:min-w-[250px]">
                                                                        <p className="font-semibold text-gray-900 text-xs sm:text-sm">{speaker.name}</p>
                                                                        <p className="text-gray-800 text-[10px] sm:text-xs mt-1">{speaker.designation}</p>
                                                                        {speaker.linkdinUrl && (
                                                                            <a
                                                                                href={speaker.linkdinUrl}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                className="text-blue-600 text-[10px] sm:text-xs mt-2 inline-block hover:underline pointer-events-auto"
                                                                                onClick={(e) => e.stopPropagation()}
                                                                            >
                                                                                View LinkedIn
                                                                            </a>
                                                                        )}
                                                                        {/* Arrow pointer */}
                                                                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-2">
                                                                            <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-white"></div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Toggle Button for Description */}
                                        {event.paragraph && (
                                            <div className="mt-2 mr-2 sm:mr-6">
                                                <div className="flex justify-end">
                                                    <button
                                                        onClick={(e) => toggleDescription(idx, e)}
                                                        className="flex items-center gap-1.5 sm:gap-2 text-white/90 hover:text-white transition-colors duration-200 active:scale-95"
                                                    >
                                                        <span className="text-[11px] sm:text-sm font-medium">
                                                            {isExpanded ? 'Hide Details' : 'View Details'}
                                                        </span>
                                                        <svg
                                                            className={`w-3 h-3 sm:w-5 sm:h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                        </svg>
                                                    </button>
                                                </div>

                                                {/* Paragraph/Description - Collapsible */}
                                                <div
                                                    className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[500px] opacity-100 mt-2 sm:mt-3' : 'max-h-0 opacity-0'
                                                        }`}
                                                >
                                                    <div
                                                        className="text-white/80 text-xs sm:text-sm md:text-base leading-relaxed"
                                                        dangerouslySetInnerHTML={{ __html: event.paragraph }}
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
        </div>
    );
};

export default EventSchedule;


// import React, { useState, useCallback, useRef, useLayoutEffect } from 'react';
// import Image from 'next/image';
// import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
// import CloseIcon from '@mui/icons-material/Close';
// import AgendaDetail from './DetailAgenda';

// const Transition = React.forwardRef(function Transition(props, ref) {
//     return <Slide direction="up" ref={ref} {...props} />;
// });

// const EventSchedule = ({ eventData, colors, fontFamily }) => {
//     const events = eventData?.data || [];

//     const [selectedAgenda, setSelectedAgenda] = useState(null);
//     const [hoveredSpeaker, setHoveredSpeaker] = useState(null);
//     const [tappedSpeaker, setTappedSpeaker] = useState(null);
//     const [expandedCards, setExpandedCards] = useState({});

//     /* -------------------- Helpers -------------------- */

//     const formatTime = (timestamp) => {
//         let [hours, minutes] = timestamp.split(':').map(Number);
//         const period = hours >= 12 ? 'PM' : 'AM';
//         hours = hours % 12 || 12;
//         return `${hours}:${minutes.toString().padStart(2, '0')} ${period}`;
//     };

//     const formatDate = (timestamp) => {
//         return new Date(timestamp).toLocaleDateString('en-US', {
//             year: 'numeric',
//             month: 'long',
//             day: 'numeric'
//         });
//     };

//     const removeFontFamily = (htmlString) => {
//         return htmlString?.replace(/font-family:[^;"]*;?/gi, "");
//     };

//     /* -------------------- Group Events by Day -------------------- */

//     const groupedEvents = events.reduce((acc, event) => {
//         const dayKey = event.day;
//         if (!acc[dayKey]) acc[dayKey] = [];
//         acc[dayKey].push(event);
//         return acc;
//     }, {});

//     /* -------------------- Handlers -------------------- */

//     const handleViewDetails = (eventDetails) => {
//         setSelectedAgenda(eventDetails);
//     };

//     const toggleDescription = (key, e) => {
//         e.stopPropagation();
//         setExpandedCards(prev => ({
//             ...prev,
//             [key]: !prev[key]
//         }));
//     };

//     const handleSpeakerInteraction = (key, e) => {
//         e.stopPropagation();
//         setTappedSpeaker(prev => (prev === key ? null : key));
//     };

//     /* Close speaker card on outside click */
//     useLayoutEffect(() => {
//         function handleOutside(event) {
//             if (tappedSpeaker && !event.target.closest('.speaker-card-container')) {
//                 setTappedSpeaker(null);
//             }
//         }
//         document.addEventListener('mousedown', handleOutside);
//         document.addEventListener('touchstart', handleOutside);
//         return () => {
//             document.removeEventListener('mousedown', handleOutside);
//             document.removeEventListener('touchstart', handleOutside);
//         };
//     }, [tappedSpeaker]);

//     /* -------------------- Render -------------------- */

//     return (
//         <section
//             className="w-full py-6"
//             style={{ backgroundColor: colors.tertiaryColor }}
//         >
//             <div className="max-w-6xl mx-auto px-4 flex flex-col gap-10">

//                 {/* Section Heading */}
//                 <h1
//                     className="text-center text-3xl md:text-4xl font-bold"
//                     style={{ color: colors.fourthColor, fontFamily: 'Cinzel' }}
//                     dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
//                 />

//                 {/* Grouped Days */}
//                 {Object.entries(groupedEvents).map(([day, dayEvents], dayIdx) => (
//                     <div key={dayIdx} className="flex flex-col gap-6">

//                         {/* Day Heading */}
//                         <h2
//                             className="text-center text-xl md:text-2xl font-bold mt-6"
//                             style={{ color: colors.fourthColor, fontFamily: fontFamily.font }}
//                         >
//                             {formatDate(day)}
//                         </h2>

//                         {/* Events for this day */}
//                         {dayEvents.map((event, idx) => {
//                             const cardKey = `${dayIdx}-${idx}`;
//                             const isExpanded = expandedCards[cardKey];

//                             return (
//                                 <div
//                                     key={idx}
//                                     onClick={() => handleViewDetails(event)}
//                                     className="cursor-pointer rounded-3xl transition-all duration-500"
//                                     style={{
//                                         background: `linear-gradient(135deg, ${colors.secondaryColor}, ${colors.fifthColor})`,
//                                         fontFamily: fontFamily.font
//                                     }}
//                                 >
//                                     <div className="p-5 md:p-8 text-white">

//                                         {/* Time */}
//                                         <div className="flex items-center gap-2 mb-2 text-sm font-semibold">
//                                             <span>
//                                                 {formatTime(event.startTime)} – {formatTime(event.endTime)}
//                                             </span>
//                                         </div>

//                                         {/* Heading */}
//                                         <h3
//                                             className="text-lg md:text-xl font-bold mb-2"
//                                             dangerouslySetInnerHTML={{
//                                                 __html: removeFontFamily(event.heading)
//                                             }}
//                                         />

//                                         {/* Speakers */}
//                                         {event.speakers?.length > 0 && (
//                                             <div className="flex gap-3 flex-wrap mt-2">
//                                                 {event.speakers.map((speaker, sIdx) => {
//                                                     const speakerKey = `${cardKey}-${sIdx}`;
//                                                     return (
//                                                         <div
//                                                             key={sIdx}
//                                                             className="relative speaker-card-container"
//                                                             onClick={(e) => handleSpeakerInteraction(speakerKey, e)}
//                                                         >
//                                                             <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-black">
//                                                                 <Image
//                                                                     src={speaker.image}
//                                                                     alt={speaker.name}
//                                                                     fill
//                                                                     className="object-cover"
//                                                                 />
//                                                             </div>

//                                                             {(tappedSpeaker === speakerKey) && (
//                                                                 <div className="absolute z-20 bg-white text-black p-3 rounded-lg shadow-lg mt-2 w-52">
//                                                                     <p className="font-semibold">{speaker.name}</p>
//                                                                     <p className="text-sm">{speaker.designation}</p>
//                                                                     {speaker.linkdinUrl && (
//                                                                         <a
//                                                                             href={speaker.linkdinUrl}
//                                                                             target="_blank"
//                                                                             rel="noreferrer"
//                                                                             className="text-blue-600 text-sm underline"
//                                                                         >
//                                                                             View LinkedIn
//                                                                         </a>
//                                                                     )}
//                                                                 </div>
//                                                             )}
//                                                         </div>
//                                                     );
//                                                 })}
//                                             </div>
//                                         )}

//                                         {/* Description Toggle */}
//                                         {event.paragraph && (
//                                             <div className="mt-4 text-right">
//                                                 <button
//                                                     onClick={(e) => toggleDescription(cardKey, e)}
//                                                     className="text-sm font-semibold"
//                                                 >
//                                                     {isExpanded ? 'Hide Details' : 'View Details'}
//                                                 </button>

//                                                 <div
//                                                     className={`overflow-hidden transition-all duration-300 ${
//                                                         isExpanded ? 'max-h-[500px] mt-3' : 'max-h-0'
//                                                     }`}
//                                                 >
//                                                     <div
//                                                         className="text-sm leading-relaxed mt-2"
//                                                         dangerouslySetInnerHTML={{ __html: event.paragraph }}
//                                                     />
//                                                 </div>
//                                             </div>
//                                         )}
//                                     </div>
//                                 </div>
//                             );
//                         })}
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// };

// export default EventSchedule;
