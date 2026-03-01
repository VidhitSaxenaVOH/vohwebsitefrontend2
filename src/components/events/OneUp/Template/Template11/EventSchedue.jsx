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

    // console.log("Schedule data: ", eventData);

    return (
        <div>
            <section
                className="self-stretch flex flex-row items-start justify-start pt-0 pb-0 pr-0 pl-0.5 box-border max-w-full"
                style={{ backgroundColor: `${colors.sixthColor}` }}
            >
                <div className="flex-1 flex flex-col items-center justify-start pt-[10px] px-5 md:pb-[10px] box-border gap-[10px] max-w-full mt-0">
                    {/* Header Section */}
                  <div className="relative w-full flex justify-center items-center bg-transparent overflow-hidden mb-6 sm:mb-10">
                        <div className="flex items-center z-10 px-2 sm:px-4">
                            {/* Left line */}
                            <div className="relative mr-2 sm:mr-3">
                                <div
                                    className="w-6 sm:w-12 md:w-16 lg:w-24 rounded-full"
                                    style={{
                                        height: "3px",
                                        clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
                                        backgroundColor: colors.secondaryColor
                                    }}
                                ></div>
                            </div>

                            <h2
                                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[32px] font-bold text-center leading-tight"
                                style={{ 
                                    fontFamily: "Abril Fatface", 
                                    color: colors.primaryColor 
                                }}
                                dangerouslySetInnerHTML={{ __html: removeFontFamily(eventData.groupHeading) }}
                            />

                            {/* Right line */}
                            <div className="relative ml-2 sm:ml-3">
                                <div
                                    className="w-6 sm:w-12 md:w-16 lg:w-24 rounded-full"
                                    style={{
                                        height: "3px",
                                        clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
                                        backgroundColor: colors.secondaryColor
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    {/* <div className="self-stretch flex flex-row items-start justify-center py-0 px-2 box-border max-w-full border-[2px] m-auto w-[80%]">
                        <p
                            className="relative whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${eventData.description}`,
                            }}
                        />
                    </div> */}

                    {/* Event Cards */}
                    <div className="lg:w-[80%] md:w-[80%] flex flex-col items-start justify-start gap-[13px] sm:gap-[12px] text-xl font-text-3">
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
        w-[100%] 
        sm:w-[100%] 
        md:w-[100%] 
        lg:w-[85%] 
        xl:w-[85%]
        transition 
        duration-500 
        self-stretch 
        rounded-3xl 
        cursor-pointer 
        overflow-visible
    "
                                    style={{
                                        background: `${colors.primaryColor}`,
                                        // background: `linear-gradient(135deg, ${colors.fifthColor}, ${colors.primaryColor})`,
                                        transitionProperty: 'all',
                                        fontFamily: `${fontFamily.font}`
                                    }}
                                >
                                    {/* Card Content */}
                                    <div className="p-6 py-3 md:p-12 md:py-6 md:px-8">
                                        {/* Time and Title Section */}
                                        <div className="flex items-start gap-4 mb-2">
                                            <div className="flex items-center gap-2 text-white/90">
                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-sm font-semibold">{`${startTime} - ${endTime}`}</span>
                                            </div>
                                        </div>

                                        {/* Heading */}
                                        <h3
                                            className="text-base sm:text-lg md:text-xl font-bold text-white mb-2 leading-tight"
                                            // dangerouslySetInnerHTML={{ __html: event.heading }}
                                            style={{ fontFamily: fontFamily.font}}
                                            dangerouslySetInnerHTML={{ __html: removeFontFamily(event.heading) }}
                                        />

                                        {/* Speakers Section */}
                                        {event.speakers && event.speakers.length > 0 && (
                                            <div className="flex items-start gap-3 pt-0 border-t border-white/20">
                                                {/* <span className="text-white/70 text-sm font-medium mt-3">By</span> */}
                                                <div className="flex items-start gap-4">
                                                    {event.speakers.map((speaker, speakerIdx) => (
                                                        <div
                                                            key={speakerIdx}
                                                            className="relative flex flex-col items-center"
                                                            onMouseEnter={() => setHoveredSpeaker(`${idx}-${speakerIdx}`)}
                                                            onMouseLeave={() => setHoveredSpeaker(null)}
                                                        >
                                                            {/* Speaker Image */}
                                                            <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-black/50 hover:border-black transition-all duration-300 hover:scale-110">
                                                                <Image
                                                                    src={speaker.image}
                                                                    alt={speaker.name}
                                                                    fill
                                                                    className="object-cover"
                                                                />
                                                            </div>

                                                            {/* Speaker Name */}
                                                            <p className="text-white text-xs md:text-sm font-medium mt-0 text-center max-w-[80px] line-clamp-2">
                                                                {speaker.name}
                                                            </p>

                                                            {/* Hover Card */}
                                                            {hoveredSpeaker === `${idx}-${speakerIdx}` && (
                                                                <div className="hidden sm:block absolute bottom-full left-full transform -translate-x-1/2 mb-1 z-10 pointer-events-none">
                                                                    <div className="bg-white rounded-lg shadow-xl p-1 min-w-[250px]">
                                                                        <p className="font-semibold text-gray-900 text-sm">{speaker.name}</p>
                                                                        <p className="text-gray-800 text-xs mt-1">{speaker.designation}</p>
                                                                        {speaker.linkdinUrl && (
                                                                            <a
                                                                                href={speaker.linkdinUrl}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                className="text-blue-600 text-xs mt-2 inline-block hover:underline pointer-events-auto"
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
                                            <div className="mt-2 mr-6">
                                                <div className="flex justify-end">
                                                    <button
                                                        onClick={(e) => toggleDescription(idx, e)}
                                                        className="flex items-center gap-2 text-white/90 hover:text-white transition-colors duration-200"
                                                    >
                                                        <span className="text-xs sm:text-sm font-medium">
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
                                                    className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'
                                                        }`}
                                                >
                                                    <div
                                                        className="text-white/80 text-sm md:text-base leading-relaxed"
                                                        dangerouslySetInnerHTML={{ __html: event.paragraph }}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}

                        {/* Modal */}
                        {/* {selectedAgenda && (
                            <div
                                ref={modalRef}
                                className="fixed w-[85%] lg:w-[70%] md:w-[90%] lg:h-[75vh] md:h-[60vh] h-[70vh] mt-36 m-auto inset-0 z-50"
                            >
                                <div className="relative rounded-md shadow-lg w-[100%] overflow-y-auto lg:h-[75vh] md:h-[60vh] h-[70vh]">
                                    <div className="absolute top-4 right-4">
                                        <IconButton onClick={closeModal}>
                                            <CloseIcon className="text-black rounded-full text-4xl" />
                                        </IconButton>
                                    </div>
                                    <div>
                                        <AgendaDetail agendaData={selectedAgenda ? [selectedAgenda] : null} colors={colors} />
                                    </div>
                                </div>
                            </div>
                        )} */}
                    </div>

                    {/* Agenda Button */}
                    {/* <div className="flex items-center justify-end w-full max-w-[85%]">
                        <div className="relative cursor-pointer" onClick={handleAgenda}>
                            <Image src={AgendaCircle} alt="AgendaCircle" width={80} height={80} />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Image src={AgendaBookMark} alt="AgendaBookMark" width={40} height={40} />
                            </div>
                        </div>
                    </div> */}

                    {/* Snackbar Dialog */}
                    {/* <Dialog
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
                    </Dialog> */}
                </div>
            </section>
        </div>
    );
};

export default EventSchedule;