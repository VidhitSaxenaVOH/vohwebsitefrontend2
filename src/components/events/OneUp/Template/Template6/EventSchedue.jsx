import React, { useEffect, useRef, useState } from 'react';

const EventSchedule = ({ eventData, colors, fontFamily }) => {
    const events = eventData.data;
    const [selectedEvent, setSelectedEvent] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const intervalRef = useRef(null);

    const formatDate = (timestamp) => {
        const options = { day: 'numeric', month: 'short', year: 'numeric' };
        const date = new Date(timestamp);
        return date.toLocaleDateString('en-US', options).toUpperCase();
    };

    const headingRefs = useRef([]);

    // Auto-change functionality
    useEffect(() => {
        if (isAutoPlaying && events && events.length > 1) {
            intervalRef.current = setInterval(() => {
                setSelectedEvent((prevEvent) =>
                    prevEvent === events.length - 1 ? 0 : prevEvent + 1
                );
            }, 4000); // Change every 4 seconds
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isAutoPlaying, events]);

    useEffect(() => {
        const updateRefsHeight = (refs) => {
            if (refs.current.length > 0) {
                const maxHeight = Math.max(...refs.current.map((ref) => ref.clientHeight));
                refs.current.forEach((ref) => {
                    if (ref) ref.style.height = `${maxHeight}px`;
                });
            }
        };

        updateRefsHeight(headingRefs);
    }, []);

    // Function to handle manual date click
    const handleDateClick = (index) => {
        setSelectedEvent(index);
        setIsAutoPlaying(false); // Pause auto-play when user interacts

        // Resume auto-play after 8 seconds of inactivity
        setTimeout(() => {
            setIsAutoPlaying(true);
        }, 8000);
    };

    // Function to handle CTA functionality
    const handleScroll = (sectionId, offset) => {
        const section = document.getElementById(sectionId);
        if (section) {
            const scrollPosition = section.offsetTop - offset;
            window.scrollTo({
                top: scrollPosition,
                behavior: 'smooth',
            });
        }
    };

    const registerHandleScroll = () => handleScroll('registration', 70);

    // Get current selected event for banner content
    const currentEvent = events?.[selectedEvent];

    // console.log("ScheduleData: ", eventData);

    return (
        <div
            className="relative w-full py-8 sm:py-12 lg:pb-[10px] lg:py-8 px-4"
            style={{
                backgroundColor: `${colors.sixthColor}`
            }}
        >
            <section className="relative z-10 max-w-6xl mx-auto">
                {/* Header with elegant script font */}
                <div className="relative w-full flex justify-center items-center py-2 sm:py-4 lg:py-6 bg-transparent overflow-hidden mb-8 sm:mb-12">
                    {/* Background oversized text */}
                    <h1
                        className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.15em] whitespace-nowrap text-white py-2 hidden sm:block"
                        style={{
                            fontFamily: "Dancing Script",
                            WebkitTextStroke: "1px #ffffff",
                            color: "transparent",
                        }}
                        dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
                    />

                    {/* Center bold title */}
                    <h2
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px]
 font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-2 tracking-wider"
                        style={{
                            fontFamily: "Dancing Script",
                            backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                        dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
                    />
                </div>

                {/* Date badges row - Now clickable with auto-play indicators */}
                <div className="flex justify-center items-center gap-4 sm:gap-6 lg:gap-8 mb-4 sm:mb-6 lg:mb-8 flex-wrap">
                    {events?.map((event, idx) => {
                        const eventDate = formatDate(event.day);
                        const isHighlighted = idx === selectedEvent;

                        return (
                            <div
                                key={idx}
                                className={`relative px-4 sm:px-4 py-2 sm:py-2 rounded-full font-bold text-xs sm:text-sm transition-all duration-500 hover:scale-105 cursor-pointer`}
                                style={{
                                    background: isHighlighted ? "#fff" : "transparent",
                                    color: isHighlighted ? "transparent" : "#fff",
                                    backgroundImage: isHighlighted
                                        ? `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`
                                        : "none",
                                    WebkitBackgroundClip: isHighlighted ? "text" : "unset",
                                    WebkitTextFillColor: isHighlighted ? "transparent" : "unset",
                                    boxShadow: isHighlighted
                                        ? "0 8px 25px rgba(251, 191, 36, 0.4)"
                                        : "none",
                                    transform: isHighlighted ? "scale(1.05)" : "scale(1)",
                                }}
                                onClick={() => handleDateClick(idx)}
                            >
                                {eventDate}

                            </div>
                        );
                    })}
                </div>



                {/* Dynamic banner section - Fixed dimensions with smooth transitions */}
                <div className="text-center mb-8 sm:mb-12 lg:mb-16">
                    <div
                        className="inline-block px-8 sm:px-16 lg:px-28 py-6 sm:py-4 lg:py-6 rounded-2xl sm:rounded-3xl lg:rounded-[40px] mx-auto w-full max-w-3xl transition-all duration-700 ease-in-out"
                        style={{
                            background: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
                            boxShadow: '0 25px 50px rgba(217, 119, 6, 0.4)',
                            minHeight: '160px'
                        }}
                    >
                        {/* Fixed height container for heading with fade transition */}
                        <div className="mb-2 sm:mb-4" style={{ minHeight: '60px' }}>
                            <h2
                                key={`heading-${selectedEvent}`}
                                className="text-xl sm:text-2xl lg:text-3xl font-bold text-white transition-all duration-700 ease-in-out overflow-hidden flex items-center justify-center h-full animate-fade-in"
                                style={{
                                    display: '-webkit-box',
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden',
                                    textOverflow: 'clip',
                                    lineHeight: '1.2',
                                    animation: 'fadeInUp 0.7s ease-out'
                                }}
                                dangerouslySetInnerHTML={{
                                    __html: currentEvent?.bannerHeading || currentEvent?.heading || 'Event Information'
                                }}
                            />
                        </div>

                        {/* Fixed height container for paragraph with fade transition */}
                        <div style={{ minHeight: '48px' }}>
                            <p
                                key={`paragraph-${selectedEvent}`}
                                className="text-white text-sm sm:text-base leading-tight max-w-4xl mx-auto transition-all duration-700 ease-in-out overflow-hidden flex items-center justify-center h-full"
                                style={{
                                    lineClamp: '2',
                                    lineHeight: '1.2',
                                    animation: 'fadeInUp 0.7s ease-out 0.2s both'
                                }}
                                dangerouslySetInnerHTML={{
                                    __html: currentEvent?.paragraph || 'Event details will appear here when you select a date above.'
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Nominate Now button */}
                <div className="text-center mb-6 sm:mb-8">
                    <button
                        className="bg-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base hover:bg-gray-100 transition-all duration-300 hover:scale-105"
                        style={{
                            boxShadow: '0 15px 35px rgba(255, 255, 255, 0.3)',
                            color: colors.tertiaryColor
                        }}
                        onClick={registerHandleScroll}
                    >
                        NOMINATE NOW
                    </button>
                </div>

                {/* Golden Section Divider */}
                <div className="flex justify-center w-full pt-2 sm:pt-3">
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
                                        <linearGradient id="goldGradientSchedule" x1="0%" y1="0%" x2="100%" y2="0%">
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
                                        fill="url(#goldGradientSchedule)"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CSS Animations */}
        </div>
    );
};

export default EventSchedule;