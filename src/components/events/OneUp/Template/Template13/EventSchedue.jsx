    // import React, { useEffect, useRef, useState } from 'react';
    // import Image from 'next/image';

    // const EventSchedule = ({ eventData, colors, fontFamily }) => {
    //     const events = eventData.data;
    //     const [selectedEvent, setSelectedEvent] = useState(0);
    //     const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    //     const intervalRef = useRef(null);

    //     const formatDate = (timestamp) => {
    //         const options = { day: 'numeric', month: 'short', year: 'numeric' };
    //         const date = new Date(timestamp);
    //         return date.toLocaleDateString('en-US', options).toUpperCase();
    //     };

    //     const headingRefs = useRef([]);

    //     // Auto-change functionality
    //     useEffect(() => {
    //         if (isAutoPlaying && events && events.length > 1) {
    //             intervalRef.current = setInterval(() => {
    //                 setSelectedEvent((prevEvent) =>
    //                     prevEvent === events.length - 1 ? 0 : prevEvent + 1
    //                 );
    //             }, 4000); // Change every 4 seconds
    //         }

    //         return () => {
    //             if (intervalRef.current) {
    //                 clearInterval(intervalRef.current);
    //             }
    //         };
    //     }, [isAutoPlaying, events]);

    //     useEffect(() => {
    //         const updateRefsHeight = (refs) => {
    //             if (refs.current.length > 0) {
    //                 const maxHeight = Math.max(...refs.current.map((ref) => ref.clientHeight));
    //                 refs.current.forEach((ref) => {
    //                     if (ref) ref.style.height = `${maxHeight}px`;
    //                 });
    //             }
    //         };

    //         updateRefsHeight(headingRefs);
    //     }, []);

    //     // Function to handle manual date click
    //     const handleDateClick = (index) => {
    //         setSelectedEvent(index);
    //         setIsAutoPlaying(false); // Pause auto-play when user interacts

    //         // Resume auto-play after 8 seconds of inactivity
    //         setTimeout(() => {
    //             setIsAutoPlaying(true);
    //         }, 8000);
    //     };

    //     // Get current selected event for banner content
    //     const currentEvent = events?.[selectedEvent];

    //     // console.log("ScheduleData: ", eventData);

    //     return (
    //         <div
    //             className="relative w-full py-8 sm:py-12 lg:pb-[10px] lg:py-8 px-4"
    //             style={{
    //                 backgroundColor: `${colors.sixthColor}`
    //             }}
    //         >
    //             <section className="relative z-10 max-w-6xl mx-auto">
    //                 {/* Header with elegant script font */}
    //                 <div className="text-center mb-6 lg:mb-6">
    //                     <h2
    //                         className="
    //                                             text-3xl
    //                                             sm:text-3xl
    //                                             md:text-4xl
    //                                             lg:text-[50px]
    //                                             font-bold
    //                                             mb-3
    //                                         "
    //                         style={{
    //                             fontFamily: "Alumni Sans SC",
    //                             color: colors.primaryColor,
    //                         }}
    //                         dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
    //                     />

    //                     {/* Divider */}
    //                     <div className="flex justify-center">
    //                         <Image
    //                             src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1770703752444%3A0.013417219728037999.png"
    //                             alt="Title Divider"
    //                             width={330}
    //                             height={12}
    //                             className="object-contain w-[200px] lg:w-[330px]"
    //                         />
    //                     </div>
    //                 </div>


    //                 {eventData.description && (
    //                 <div className="max-w-5xl mx-auto mb-10 px-4">
    //                     <p
    //                         className="text-center text-sm sm:text-base md:text-lg font-semibold"
    //                         style={{
    //                             fontFamily: fontFamily.font,
    //                             color: colors.primaryColor,
    //                         }}
    //                         dangerouslySetInnerHTML={{ __html: eventData.description }}
    //                     />
    //                 </div>
    //             )}

    //                 {/* Date badges row - Now clickable with auto-play indicators */}
    //                 <div className="flex justify-center items-center gap-4 sm:gap-6 lg:gap-8 mb-4 sm:mb-6 lg:mb-8 flex-wrap">
    //                     {events?.map((event, idx) => {
    //                         const eventDate = formatDate(event.day);
    //                         const isHighlighted = idx === selectedEvent;

    //                         return (
    //                             <div
    //                                 key={idx}
    //                                 className={`relative px-4 sm:px-4 py-2 sm:py-2 rounded-full font-bold text-xs sm:text-sm transition-all duration-500 hover:scale-105 cursor-pointer`}
    //                                 style={{
    //                                     background: isHighlighted ? "#fff" : "transparent",
    //                                     color: isHighlighted ? "transparent" : "#fff",
    //                                     backgroundImage: isHighlighted
    //                                         ? `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`
    //                                         : "none",
    //                                     WebkitBackgroundClip: isHighlighted ? "text" : "unset",
    //                                     WebkitTextFillColor: isHighlighted ? "transparent" : "unset",
    //                                     boxShadow: isHighlighted
    //                                         ? "0 8px 25px rgba(251, 191, 36, 0.4)"
    //                                         : "none",
    //                                     transform: isHighlighted ? "scale(1.05)" : "scale(1)",
    //                                 }}
    //                                 onClick={() => handleDateClick(idx)}
    //                             >
    //                                 {eventDate}

    //                             </div>
    //                         );
    //                     })}
    //                 </div>



    //                 {/* Dynamic banner section - Fixed dimensions with smooth transitions */}
    //                 <div className="text-center mb-8 sm:mb-12 lg:mb-16">
    //                     <div
    //                         className="inline-block px-8 sm:px-16 lg:px-28 py-6 sm:py-4 lg:py-6 rounded-2xl sm:rounded-3xl lg:rounded-[40px] mx-auto w-full max-w-3xl transition-all duration-700 ease-in-out"
    //                         style={{
    //                             background: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
    //                             boxShadow: '0 25px 50px rgba(217, 119, 6, 0.4)',
    //                             minHeight: '160px'
    //                         }}
    //                     >
    //                         {/* Fixed height container for heading with fade transition */}
    //                         <div className="mb-2 sm:mb-4" style={{ minHeight: '60px' }}>
    //                             <h2
    //                                 key={`heading-${selectedEvent}`}
    //                                 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white transition-all duration-700 ease-in-out overflow-hidden flex items-center justify-center h-full animate-fade-in"
    //                                 style={{
    //                                     display: '-webkit-box',
    //                                     WebkitLineClamp: 2,
    //                                     WebkitBoxOrient: 'vertical',
    //                                     overflow: 'hidden',
    //                                     textOverflow: 'clip',
    //                                     lineHeight: '1.2',
    //                                     animation: 'fadeInUp 0.7s ease-out'
    //                                 }}
    //                                 dangerouslySetInnerHTML={{
    //                                     __html: currentEvent?.bannerHeading || currentEvent?.heading || 'Event Information'
    //                                 }}
    //                             />
    //                         </div>

    //                         {/* Fixed height container for paragraph with fade transition */}
    //                         <div style={{ minHeight: '48px' }}>
    //                             <p
    //                                 key={`paragraph-${selectedEvent}`}
    //                                 className="text-white text-sm sm:text-base leading-tight max-w-4xl mx-auto transition-all duration-700 ease-in-out overflow-hidden flex items-center justify-center h-full"
    //                                 style={{
    //                                     lineClamp: '2',
    //                                     lineHeight: '1.2',
    //                                     animation: 'fadeInUp 0.7s ease-out 0.2s both'
    //                                 }}
    //                                 dangerouslySetInnerHTML={{
    //                                     __html: currentEvent?.paragraph || 'Event details will appear here when you select a date above.'
    //                                 }}
    //                             />
    //                         </div>
    //                     </div>
    //                 </div>


    //             </section>

    //             {/* CSS Animations */}
    //
    //         </div>
    //     );
    // };

    // export default EventSchedule;



import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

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

    // Filter events that have heading content for benefit cards
    const eventsWithHeadings = events?.filter(event => {
        const heading = event?.bannerHeading || event?.heading;
        return heading && heading.trim() !== '';
    }) || [];

    // Auto-change functionality
    useEffect(() => {
        if (isAutoPlaying && events && events.length > 1) {
            intervalRef.current = setInterval(() => {
                setSelectedEvent((prevEvent) =>
                    prevEvent === events.length - 1 ? 0 : prevEvent + 1
                );
            }, 4000);
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isAutoPlaying, events]);

    // Function to handle manual date click
    const handleDateClick = (index) => {
        setSelectedEvent(index);
        setIsAutoPlaying(false);

        setTimeout(() => {
            setIsAutoPlaying(true);
        }, 8000);
    };

    // Get current selected event for banner content
    const currentEvent = events?.[selectedEvent];

    return (
        <div
            className="relative w-full py-8 sm:py-12 lg:py-16 px-4"
            style={{
                backgroundColor: colors.sixthColor
            }}
        >
            <section className="relative z-10 max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-6 lg:mb-8">
                    <h2
                        className="text-2xl sm:text-3xl md:text-4xl lg:text-[50px] font-bold mb-3"
                        style={{
                            fontFamily: "Alumni Sans SC",
                            color: colors.primaryColor,
                        }}
                        dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
                    />

                    {/* Divider */}
                    <div className="flex justify-center">
                        <Image
                            src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1770703752444%3A0.013417219728037999.png"
                            alt="Title Divider"
                            width={330}
                            height={12}
                            className="object-contain w-[200px] lg:w-[330px]"
                        />
                    </div>
                </div>

                {/* Description */}
                {eventData.description && (
                    <div className="max-w-4xl mx-auto mb-8 lg:mb-10 px-2 sm:px-4">
                        <p
                            className="text-center text-sm sm:text-base md:text-lg"
                            style={{
                                fontFamily: fontFamily.font,
                                color: colors.primaryColor,
                            }}
                            dangerouslySetInnerHTML={{ __html: eventData.description }}
                        />
                    </div>
                )}

                {/* Benefits Cards - Only render cards with heading content */}
                {eventsWithHeadings.length > 0 && (
                    <div className="flex flex-col lg:flex-row justify-center items-stretch gap-4 lg:gap-6 mb-8 lg:mb-12 px-2 sm:px-4 max-w-7xl mx-auto">
                        {eventsWithHeadings.map((event, idx) => (
                            <div
                                key={idx}
                                className="flex-1 p-4 sm:p-5 lg:p-6 transition-all duration-500"
                                style={{
                                    backgroundColor: 'rgba(200, 180, 160, 0.3)',
                                    borderLeft: `5px solid ${colors.tertiaryColor}`,
                                    minHeight: '80px'
                                }}
                            >
                                <p
                                    className="text-sm sm:text-base lg:text-lg font-medium leading-relaxed"
                                    style={{
                                        fontFamily: fontFamily.font,
                                        color: colors.primaryColor,
                                    }}
                                    dangerouslySetInnerHTML={{
                                        __html: event?.bannerHeading || event?.heading
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                )}

                {/* Key Dates Section */}
                <div className="text-center mb-6 lg:mb-8">
                    <h3
                        className="text-lg sm:text-xl lg:text-2xl font-semibold mb-4 lg:mb-6"
                        style={{
                            fontFamily: fontFamily.font,
                            color: colors.primaryColor,
                        }}
                    >
                        Key Dates:
                    </h3>

                    {/* Date badges row */}
                    <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 lg:gap-8 mb-6 lg:mb-8">
                        {events?.map((event, idx) => {
                            const eventDate = formatDate(event.day);
                            const isHighlighted = idx === selectedEvent;

                            return (
                                <button
                                    key={idx}
                                    className="px-3 sm:px-4 lg:px-5 py-2 rounded-full font-bold text-xs sm:text-sm transition-all duration-500 hover:scale-105 cursor-pointer border-none outline-none"
                                    style={{
                                        backgroundColor: isHighlighted ? colors.primaryColor : "transparent",
                                        color: isHighlighted ? colors.tertiaryColor : colors.primaryColor,
                                        boxShadow: isHighlighted
                                            ? "0 4px 15px rgba(0, 0, 0, 0.2)"
                                            : "none",
                                        transform: isHighlighted ? "scale(1.05)" : "scale(1)",
                                        fontFamily: fontFamily.font,
                                    }}
                                    onClick={() => handleDateClick(idx)}
                                >
                                    {eventDate}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Dynamic Banner Section - Fixed Size */}
                <div className="text-center px-2 sm:px-4">
                    <div
                        className="rounded-2xl sm:rounded-3xl lg:rounded-[40px] py-8 sm:py-10 lg:py-12 px-6 sm:px-12 lg:px-20 mx-auto max-w-4xl transition-all duration-700 ease-in-out flex items-center justify-center"
                        style={{
                            // backgroundColor: 'rgba(180, 160, 140, 0.6)',
                            backgroundColor: colors.tertiaryColor,
                            height: '120px',
                            minHeight: '120px',
                            maxHeight: '120px',
                        }}
                    >
                        <p
                            key={`paragraph-${selectedEvent}`}
                            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold transition-all duration-700 ease-in-out"
                            style={{
                                fontFamily: "Alumni Sans SC",
                                color: colors.primaryColor,
                                animation: 'fadeInUp 0.7s ease-out',
                                lineHeight: '1.3'
                            }}
                            dangerouslySetInnerHTML={{
                                __html: currentEvent?.paragraph || 'Event details will appear here when you select a date above.'
                            }}
                        />
                    </div>
                </div>
            </section>

            {/* CSS Animations */}
        </div>
    );
};

export default EventSchedule;