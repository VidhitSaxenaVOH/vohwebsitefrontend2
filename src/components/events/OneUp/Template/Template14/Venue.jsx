// import React, { useState, useEffect } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { Calendar, MapPin } from 'lucide-react';
// import DOMPurify from 'isomorphic-dompurify';
// import { enCodeEventLink } from '@/lib/events/utils';

// const Venue = ({ venueData, colors, fontFamily }) => {
//     const [eventsData, setEventsData] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);

//     // Check if venue has valid coordinates
//     const hasValidCoordinates = venueData.latitude && venueData.longitude &&
//         !isNaN(parseFloat(venueData.latitude)) &&
//         !isNaN(parseFloat(venueData.longitude));

//     // Determine number of events to display based on venue data
//     const numberOfEventsToShow = hasValidCoordinates ? 2 : 4;

//     // Fetch events data using your existing API structure
//     useEffect(() => {
//         const fetchEventsData = async () => {
//             try {
//                 setLoading(true);
//                 setError(null);

//                 const requestOptions = {
//                     method: 'GET',
//                     headers: {
//                         'Content-Type': 'application/json',
//                         'api-key': '7wpty85e739cvohb40e615b0e23e9er7',
//                     },
//                     next: { revalidate: 0 },
//                 };

//                 const response = await fetch(
//                     `${process.env.NEXT_PUBLIC_EVENTS_API_URL}/events`,
//                     requestOptions
//                 );

//                 if (!response.ok) {
//                     throw new Error(`HTTP error! status: ${response.status}`);
//                 }

//                 const data = await response.json();

//                 // Handle the response structure - assuming it returns an array or object with events
//                 const events = Array.isArray(data) ? data : (data.events || data.data || []);

//                 // console.log("Fetched events data:", events);
//                 setEventsData(events);

//             } catch (err) {
//                 console.error('Error fetching events:', err);
//                 setError(err.message);
//                 setEventsData([]);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchEventsData();
//     }, []);

//     const openGoogleMaps = (latitude, longitude) => {
//         const url = `https://maps.google.com/maps?q=${latitude},${longitude}&t=&z=9&ie=UTF8&iwloc=&output=embed`;
//         window.open(url, '_blank');
//     };

//     const hasValidEvents = Array.isArray(eventsData) && eventsData.length > 0;

//     const removeFontFamily = (htmlString) => {
//   return htmlString.replace(/font-family:[^;"]*;?/gi, "");
// };


//     return (
//         <div className="relative p-4 sm:p-6 lg:p-8 pb-6 sm:pb-8 lg:pb-12 overflow-hidden" style={{ backgroundColor: `${colors.sixthColor}` }}>
//             {/* Background decorative elements */}
//             <div className="absolute inset-0 opacity-5">
//                 <div className="absolute top-20 left-10 w-48 h-48 rounded-full bg-blue-300 blur-3xl animate-pulse"></div>
//                 <div className="absolute bottom-32 right-16 w-32 h-32 rounded-full bg-purple-300 blur-2xl animate-pulse delay-1000"></div>
//             </div>

//             <div>
//                <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@200..700&display=swap" rel="stylesheet"></link>
                

//                 {/* Header Section */}
//                 <div className="relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-10 bg-transparent overflow-hidden">


//                     {/* Center bold blue title */}
//                     <div className="flex items-center z-10 px-4">

//                         <h2
//                             className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold text-center whitespace-nowrap"
//                             style={{ fontFamily: "Oswald", color: colors.primaryColor }}
//                             dangerouslySetInnerHTML={{ __html: venueData.groupHeading }}
//                         />

//                     </div>
//                 </div>

//                 {/* Description */}
//                 {venueData.description && (
//                     <div className="text-center mb-8 sm:mb-12">
//                         <div className="max-w-4xl mx-auto">
//                             <p
//                                 className="text-base sm:text-lg text-gray-700 leading-relaxed font-medium"
//                                 dangerouslySetInnerHTML={{ __html: venueData.description }}
//                             />
//                         </div>
//                     </div>
//                 )}
//             </div>

//             {/* Main Content */}
//             <div className={`flex flex-col ${hasValidCoordinates ? 'lg:flex-row' : ''} justify-center items-center gap-4 sm:gap-6 lg:gap-10 max-w-6xl mx-auto mt-2 sm:mt-0 lg:mt-0`}>

//                 {/* Map Section - Only display if coordinates are valid */}
//                 {hasValidCoordinates && (
//                     <>
//                         <div className="relative max-w-xs sm:max-w-sm lg:max-w-md w-full group focus-within:opacity-100" tabIndex={0}>
//                             <div className="relative rounded-md overflow-hidden bg-gray-100 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px]">
//                                 <iframe
//                                     title="Google Map"
//                                     src={`https://maps.google.com/maps?q=${venueData.latitude},${venueData.longitude}&t=&z=9&ie=UTF8&iwloc=&output=embed`}
//                                     className="w-full h-full border-0"
//                                     allowFullScreen
//                                     loading="lazy"
//                                     style={{ filter: 'grayscale(0.1) contrast(1.1)' }}
//                                 />
//                             </div>

//                             <div className="absolute inset-0 flex flex-col justify-center items-center text-white bg-black/70 rounded-md opacity-100 transition-opacity duration-500 group-hover:opacity-0 group-focus-within:opacity-0">
//                                 <div className="text-center px-4">
//                                     <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2">VENUE</h3>
//                                     {venueData.venue && (
//                                         <div className="flex items-center justify-center mb-2">
//                                             <MapPin className="w-4 h-4 mr-2" />
//                                             <div
//                                                 className="text-sm sm:text-base"
//                                                 dangerouslySetInnerHTML={{ __html: venueData.venue }}
//                                             />
//                                         </div>
//                                     )}
//                                 </div>
//                             </div>

//                             <button
//                                 onClick={() => openGoogleMaps(venueData.latitude, venueData.longitude)}
//                                 className="absolute bottom-3 sm:bottom-4 lg:bottom-6 left-1/2 -translate-x-1/2 text-white px-3 sm:px-4 lg:px-6 py-1.5 sm:py-2 text-sm sm:text-base rounded-full transition font-semibold opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 duration-500 hover:scale-105"
//                                 style={{
//                                     backgroundColor: colors.fourthColor || "#A15B5B",
//                                     fontFamily: fontFamily?.font
//                                 }}
//                             >
//                                 GET DIRECTIONS
//                             </button>
//                         </div>

//                         {/* Divider Shape - Only show on desktop when venue is displayed */}
//                         <div className="hidden lg:block">
//                             <div
//                                 className="h-40 sm:h-48 lg:h-60 rounded-full"
//                                 style={{
//                                     width: '6px',
//                                     clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
//                                     backgroundColor: colors.fourthColor || "#A21B43"
//                                 }}
//                             ></div>
//                         </div>

//                         {/* Mobile/Tablet Horizontal Divider - Only show when venue is displayed */}
//                         <div className="block lg:hidden w-full">
//                             <div
//                                 className="w-32 sm:w-40 mx-auto rounded-full"
//                                 style={{
//                                     height: '4px',
//                                     backgroundColor: colors.fourthColor || "#A21B43"
//                                 }}
//                             ></div>
//                         </div>
//                     </>
//                 )}

//                 {/* Events Section */}
//                 <div className="w-full lg:w-auto">
//                     <div className="text-center mb-6">
//                         <h3 className="text-lg sm:text-2xl font-semibold mb-2"
//                             style={{
//                                 fontFamily: "Oswald",
//                                 color: colors.primaryColor || "#012CDB"
//                             }}>
//                             {hasValidCoordinates ? 'Other Events' : 'Events'}
//                         </h3>
//                     </div>

//                     {/* Loading State */}
//                     {loading && (
//                         <div className="text-center p-8">
//                             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
//                             <p className="mt-4 text-gray-600">Loading events...</p>
//                         </div>
//                     )}

//                     {/* Error State */}
//                     {error && !loading && (
//                         <div className="text-center p-8 bg-red-50 rounded-lg border border-red-200">
//                             <div className="text-red-600 mb-2">
//                                 <svg className="w-6 h-6 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
//                                 </svg>
//                                 Unable to load events
//                             </div>
//                             <p className="text-sm text-gray-600">{error}</p>
//                         </div>
//                     )}

//                     {/* Event Banners Grid - Adjusted grid for different event counts */}
//                     {!loading && !error && hasValidEvents && (
//                         <div
//                             className={`grid ${numberOfEventsToShow === 4
//                                 ? 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4'
//                                 : 'grid-cols-2 sm:grid-cols-2'
//                                 } gap-1 sm:gap-6 justify-center ${numberOfEventsToShow === 4 ? 'max-w-6xl' : 'max-w-lg'
//                                 } mx-0 sm:mx-auto px-0 sm:px-8`}
//                         >
//                             {eventsData
//                                 .slice(hasValidCoordinates ? 1 : 0, hasValidCoordinates ? 3 : 4)
//                                 .map((event, idx) => (
//                                     <Link
//                                         href={`${enCodeEventLink(event?.eventName, event?.eventId)}`}
//                                         target="_blank"
//                                         key={idx}
//                                         className="group"
//                                     >
//                                         <div className="bg-transparent hover:scale-105 focus:scale-105 transition-transform duration-300 text-center px-2 sm:px-0">

//                                             {/* Event Image */}
//                                             <div className="relative overflow-hidden rounded-md mb-1 sm:mb-3">
//                                                 <Image
//                                                     src={`${event.eventBannerImage}`}
//                                                     width={300}
//                                                     height={200}
//                                                     className="w-full h-32 sm:h-40 object-fill shadow-lg rounded-md group-hover:opacity-90 transition-opacity"
//                                                     alt={event?.eventName || 'Event'}
//                                                     onError={(e) => {
//                                                         e.currentTarget.parentElement.style.display = 'none';
//                                                     }}
//                                                 />
//                                             </div>

//                                             {/* Event Name */}
//                                             <p
//                                                 className="font-bold text-[10px] sm:text-sm md:text-sm text-left line-clamp-2 mt-1"
//                                                 style={{ color: colors.primaryColor || '#A21B43' }}
//                                                 dangerouslySetInnerHTML={{
//                                                     __html: DOMPurify.sanitize(event.eventName),
//                                                 }}
//                                             />
//                                         </div>
//                                     </Link>
//                                 ))}
//                         </div>

//                     )}

//                     {/* No Events State */}
//                     {!loading && !error && !hasValidEvents && (
//                         <div className="text-center p-8 bg-gray-50 rounded-lg border border-gray-200">
//                             <div className="text-gray-500 mb-2">
//                                 <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                                 </svg>
//                                 No events available at the moment
//                             </div>
//                             <p className="text-sm text-gray-400">Check back later for upcoming events.</p>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Venue;



'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, MapPin } from 'lucide-react';
import DOMPurify from 'isomorphic-dompurify';
import { enCodeEventLink } from '@/lib/events/utils';

const Venue = ({ venueData, colors, fontFamily }) => {
    const [eventsData, setEventsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- Scroll animation refs & state ---
    const headingRef = useRef(null);
    const descRef = useRef(null);
    const mapRef = useRef(null);
    const eventsRef = useRef(null);
    const [headingVisible, setHeadingVisible] = useState(false);
    const [descVisible, setDescVisible] = useState(false);
    const [mapVisible, setMapVisible] = useState(false);
    const [eventsVisible, setEventsVisible] = useState(false);

    const hasValidCoordinates = venueData.latitude && venueData.longitude &&
        !isNaN(parseFloat(venueData.latitude)) &&
        !isNaN(parseFloat(venueData.longitude));

    const numberOfEventsToShow = hasValidCoordinates ? 2 : 4;

    useEffect(() => {
        const fetchEventsData = async () => {
            try {
                setLoading(true);
                setError(null);
                const requestOptions = {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'api-key': '7wpty85e739cvohb40e615b0e23e9er7',
                    },
                    next: { revalidate: 0 },
                };
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_EVENTS_API_URL}/events`,
                    requestOptions
                );
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                const data = await response.json();
                const events = Array.isArray(data) ? data : (data.events || data.data || []);
                setEventsData(events);
            } catch (err) {
                console.error('Error fetching events:', err);
                setError(err.message);
                setEventsData([]);
            } finally {
                setLoading(false);
            }
        };
        fetchEventsData();
    }, []);

    // Intersection observers
    useEffect(() => {
        const options = { threshold: 0.15, rootMargin: '0px 0px -30px 0px' };

        const observe = (ref, onVisible) => {
            if (!ref.current) return null;
            const obs = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting) { onVisible(); obs.disconnect(); }
            }, options);
            obs.observe(ref.current);
            return obs;
        };

        const o1 = observe(headingRef, () => setHeadingVisible(true));
        const o2 = observe(descRef, () => setDescVisible(true));
        const o3 = observe(mapRef, () => setMapVisible(true));
        const o4 = observe(eventsRef, () => setEventsVisible(true));

        return () => { o1?.disconnect(); o2?.disconnect(); o3?.disconnect(); o4?.disconnect(); };
    }, []);

    const openGoogleMaps = (latitude, longitude) => {
        const url = `https://maps.google.com/maps?q=${latitude},${longitude}&t=&z=9&ie=UTF8&iwloc=&output=embed`;
        window.open(url, '_blank');
    };

    const hasValidEvents = Array.isArray(eventsData) && eventsData.length > 0;

    const removeFontFamily = (htmlString) => {
        return htmlString.replace(/font-family:[^;"]*;?/gi, "");
    };

    const base = 'transition-all duration-700 ease-out';
    const hidden = 'opacity-0 translate-y-12';
    const visible = 'opacity-100 translate-y-0';

    return (
        <div
            className="relative p-4 sm:p-6 lg:p-8 pb-6 sm:pb-8 lg:pb-12 overflow-hidden"
            style={{ backgroundColor: `${colors.sixthColor}` }}
        >
            {/* Background decorative elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-20 left-10 w-48 h-48 rounded-full bg-blue-300 blur-3xl animate-pulse"></div>
                <div className="absolute bottom-32 right-16 w-32 h-32 rounded-full bg-purple-300 blur-2xl animate-pulse delay-1000"></div>
            </div>

            <div>
                <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@200..700&display=swap" rel="stylesheet" />

                {/* Heading */}
                <div
                    ref={headingRef}
                    className={`relative w-full flex justify-center items-center py-4 sm:py-6 lg:py-10 bg-transparent overflow-hidden ${base} ${headingVisible ? visible : hidden}`}
                >
                    <div className="flex items-center z-10 px-4">
                        <h2
                            className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold text-center whitespace-nowrap"
                            style={{ fontFamily: "Oswald", color: colors.primaryColor }}
                            dangerouslySetInnerHTML={{ __html: venueData.groupHeading }}
                        />
                    </div>
                </div>

                {/* Description */}
                {venueData.description && (
                    <div
                        ref={descRef}
                        className={`text-center mb-8 sm:mb-12 ${base} ${descVisible ? visible : hidden}`}
                        style={{ transitionDelay: '100ms' }}
                    >
                        <div className="max-w-4xl mx-auto">
                            <p
                                className="text-base sm:text-lg text-gray-700 leading-relaxed font-medium"
                                dangerouslySetInnerHTML={{ __html: venueData.description }}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Main Content */}
            <div className={`flex flex-col ${hasValidCoordinates ? 'lg:flex-row' : ''} justify-center items-center gap-4 sm:gap-6 lg:gap-10 max-w-6xl mx-auto mt-2 sm:mt-0 lg:mt-0`}>

                {/* Map Section */}
                {hasValidCoordinates && (
                    <>
                        <div
                            ref={mapRef}
                            className={`relative max-w-xs sm:max-w-sm lg:max-w-md w-full group focus-within:opacity-100 ${base} ${mapVisible ? visible : hidden}`}
                            style={{ transitionDelay: '150ms' }}
                            tabIndex={0}
                        >
                            <div className="relative rounded-md overflow-hidden bg-gray-100 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px]">
                                <iframe
                                    title="Google Map"
                                    src={`https://maps.google.com/maps?q=${venueData.latitude},${venueData.longitude}&t=&z=9&ie=UTF8&iwloc=&output=embed`}
                                    className="w-full h-full border-0"
                                    allowFullScreen
                                    loading="lazy"
                                    style={{ filter: 'grayscale(0.1) contrast(1.1)' }}
                                />
                            </div>

                            <div className="absolute inset-0 flex flex-col justify-center items-center text-white bg-black/70 rounded-md opacity-100 transition-opacity duration-500 group-hover:opacity-0 group-focus-within:opacity-0">
                                <div className="text-center px-4">
                                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2">VENUE</h3>
                                    {venueData.venue && (
                                        <div className="flex items-center justify-center mb-2">
                                            <MapPin className="w-4 h-4 mr-2" />
                                            <div
                                                className="text-sm sm:text-base"
                                                dangerouslySetInnerHTML={{ __html: venueData.venue }}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <button
                                onClick={() => openGoogleMaps(venueData.latitude, venueData.longitude)}
                                className="absolute bottom-3 sm:bottom-4 lg:bottom-6 left-1/2 -translate-x-1/2 text-white px-3 sm:px-4 lg:px-6 py-1.5 sm:py-2 text-sm sm:text-base rounded-full transition font-semibold opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 duration-500 hover:scale-105"
                                style={{ backgroundColor: colors.fourthColor || "#A15B5B", fontFamily: fontFamily?.font }}
                            >
                                GET DIRECTIONS
                            </button>
                        </div>

                        {/* Desktop Divider */}
                        <div className="hidden lg:block">
                            <div
                                className="h-40 sm:h-48 lg:h-60 rounded-full"
                                style={{
                                    width: '6px',
                                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                                    backgroundColor: colors.fourthColor || "#A21B43"
                                }}
                            />
                        </div>

                        {/* Mobile Divider */}
                        <div className="block lg:hidden w-full">
                            <div
                                className="w-32 sm:w-40 mx-auto rounded-full"
                                style={{ height: '4px', backgroundColor: colors.fourthColor || "#A21B43" }}
                            />
                        </div>
                    </>
                )}

                {/* Events Section */}
                <div
                    ref={eventsRef}
                    className={`w-full lg:w-auto ${base} ${eventsVisible ? visible : hidden}`}
                    style={{ transitionDelay: hasValidCoordinates ? '250ms' : '150ms' }}
                >
                    <div className="text-center mb-6">
                        <h3
                            className="text-lg sm:text-2xl font-semibold mb-2"
                            style={{ fontFamily: "Oswald", color: colors.primaryColor || "#012CDB" }}
                        >
                            {hasValidCoordinates ? 'Other Events' : 'Events'}
                        </h3>
                    </div>

                    {/* Loading State */}
                    {loading && (
                        <div className="text-center p-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
                            <p className="mt-4 text-gray-600">Loading events...</p>
                        </div>
                    )}

                    {/* Error State */}
                    {error && !loading && (
                        <div className="text-center p-8 bg-red-50 rounded-lg border border-red-200">
                            <div className="text-red-600 mb-2">
                                <svg className="w-6 h-6 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                </svg>
                                Unable to load events
                            </div>
                            <p className="text-sm text-gray-600">{error}</p>
                        </div>
                    )}

                    {/* Events Grid */}
                    {!loading && !error && hasValidEvents && (
                        <div
                            className={`grid ${numberOfEventsToShow === 4
                                ? 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4'
                                : 'grid-cols-2 sm:grid-cols-2'
                                } gap-1 sm:gap-6 justify-center ${numberOfEventsToShow === 4 ? 'max-w-6xl' : 'max-w-lg'
                                } mx-0 sm:mx-auto px-0 sm:px-8`}
                        >
                            {eventsData
                                .slice(hasValidCoordinates ? 1 : 0, hasValidCoordinates ? 3 : 4)
                                .map((event, idx) => (
                                    <Link
                                        href={`${enCodeEventLink(event?.eventName, event?.eventId)}`}
                                        target="_blank"
                                        key={idx}
                                        className="group"
                                    >
                                        <div className="bg-transparent hover:scale-105 focus:scale-105 transition-transform duration-300 text-center px-2 sm:px-0">
                                            <div className="relative overflow-hidden rounded-md mb-1 sm:mb-3">
                                                <Image
                                                    src={`${event.eventBannerImage}`}
                                                    width={300}
                                                    height={200}
                                                    className="w-full h-32 sm:h-40 object-fill shadow-lg rounded-md group-hover:opacity-90 transition-opacity"
                                                    alt={event?.eventName || 'Event'}
                                                    onError={(e) => { e.currentTarget.parentElement.style.display = 'none'; }}
                                                />
                                            </div>
                                            <p
                                                className="font-bold text-[10px] sm:text-sm md:text-sm text-left line-clamp-2 mt-1"
                                                style={{ color: colors.primaryColor || '#A21B43' }}
                                                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(event.eventName) }}
                                            />
                                        </div>
                                    </Link>
                                ))}
                        </div>
                    )}

                    {/* No Events State */}
                    {!loading && !error && !hasValidEvents && (
                        <div className="text-center p-8 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="text-gray-500 mb-2">
                                <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                No events available at the moment
                            </div>
                            <p className="text-sm text-gray-400">Check back later for upcoming events.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Venue;