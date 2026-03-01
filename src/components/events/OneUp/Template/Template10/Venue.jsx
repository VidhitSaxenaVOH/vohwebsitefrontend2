import React from 'react';

const Venue = ({ venueData, colors, fontFamily }) => {
    // const data = venueData.data;
    const openGoogleMaps = (latitude, longitude) => {
        const url = `https://maps.google.com/maps?q=${latitude},${longitude}&t=&z=9&ie=UTF8&iwloc=&output=embed`;
        window.open(url, '_blank');
    };
    return (
        <div>
            <section className=" self-stretch flex flex-row items-start justify-center pt-0 pb-[51px] pr-5 pl-[23px] box-border max-w-full text-left text-17xl  font-noto-sans mq750:pb-[33px]  m-auto">
                <div className="w-[1263px] flex flex-col items-start justify-start gap-[47px] max-w-full mt-12">
                    {/* ******************* */}
                    {venueData.groupHeading && (
                        <div className=" self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6">
                            <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto">
                                <div className="flex flex-col items-center justify-center box-border min-w-[175px] max-w-[300px] md:flex-1">
                                    <div
                                        className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                        style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
                                    />
                                </div>
                                <div className="w-auto max-w-[700px] ">
                                    <h3
                                        className="self-stretch relative m-auto text-center w-auto"
                                        // style={{ color: `${colors.primaryColor}` }}
                                        dangerouslySetInnerHTML={{ __html: `${venueData.groupHeading}` }}
                                    />
                                </div>
                                <div className="flex flex-col items-center justify-center box-border min-w-[170px] max-w-[300px] md:flex-1">
                                    <div
                                        className="self-stretch h-px relative box-border border-t-[2px] border-solid"
                                        style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                    {/* ******************* */}
                    <div className="w-[70%] self-stretch flex flex-row items-start justify-center py-0 pr-5 pl-[21px] box-border max-w-full m-auto">
                        <p
                            className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${venueData.description}`,
                            }}
                        />
                    </div>

                    <div className="min-h-[500px] sm:min-h-[700px] md:min-h-[500px] h-auto w-full flex flex-col md:flex-row">
                        <div
                            className="w-full md:w-[50%] flex flex-col items-start justify-start pt-[33px] px-10 pb-4 md:pb-0 box-border md:min-w-[313px] text-white md:rounded-l-md"
                            style={{
                                background: `linear-gradient(90deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                            }}
                        >
                            <div className="self-stretch flex flex-col items-start justify-start gap-[41px] w-[90%]">
                                <div className="flex gap-10">
                                    <div className="mt-2">
                                        <div className="flex gap-5">
                                            <h2
                                                className="m-0 self-stretch relative whitespace-pre-wrap p-4"
                                                dangerouslySetInnerHTML={{
                                                    __html: `${venueData.description}`,
                                                }}
                                            />
                                            {/* <RichTextEditor value={venueData.description} /> */}
                                            {/* </h2> */}
                                        </div>
                                        <div className="self-stretch mt-4 p-4 ">
                                            {/* <FaLocationDot className="text-[#ea4336] md:w-10 md:h-10 w-10 h-10 md:mt-1 border" /> */}
                                            <div className="flex-1 relative text-white text-left text-xl">
                                                <p
                                                    dangerouslySetInnerHTML={{
                                                        __html: `${venueData.venue}`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-10 cursor-pointer py-2.5 px-11 bg-white rounded-3xl flex items-start justify-start whitespace-nowrap z-[1] hover:bg-gainsboro hover:text-black hover:shadow-2xl ml-4">
                                    <button
                                        className="relative text-xl font-medium font-noto-sans text-transparent !bg-clip-text !text-left inline-block min-w-[96px] z-[2] hover:bg-transparent"
                                        style={{
                                            background: `linear-gradient(180deg, ${colors.primaryColor}, ${colors.secondaryColor})`,
                                            fontFamily: `${fontFamily.font}`,
                                        }}
                                        onClick={() => openGoogleMaps(venueData.latitude, venueData.longitude)}
                                    >
                                        See Route
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="self-stretch flex flex-col items-end justify-start gap-[141px] w-full md:w-[50%]">
                            <iframe
                                title="Google Map"
                                src={`https://maps.google.com/maps?q=${venueData.latitude},${venueData.longitude}&t=&z=9&ie=UTF8&iwloc=&output=embed`}
                                className="w-full h-[250px] md:h-full md:rounded-r-md"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Venue;





// import React from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { Calendar, MapPin } from 'lucide-react';
// import DOMPurify from 'isomorphic-dompurify';
// import { enCodeEventLink } from '@/lib/events/utils';

// const Venue = ({ venueData, colors, fontFamily, eventsData }) => {
//     const openGoogleMaps = (latitude, longitude) => {
//         const url = `https://maps.google.com/maps?q=${latitude},${longitude}&t=&z=9&ie=UTF8&iwloc=&output=embed`;
//         window.open(url, '_blank');
//     };

//     // Enhanced debugging
//     console.log("Venue Component - eventsData:", eventsData);
//     console.log("Venue Component - eventsData type:", typeof eventsData);
//     console.log("Venue Component - Array.isArray(eventsData):", Array.isArray(eventsData));
//     console.log("Venue Component - eventsData length:", eventsData?.length);
    
//     // Debug individual event structure
//     if (Array.isArray(eventsData) && eventsData.length > 0) {
//         console.log("Venue Component - First event structure:", eventsData[0]);
//         console.log("Venue Component - First event keys:", Object.keys(eventsData[0] || {}));
//     }

//     // Ensure eventsData is an array and has valid data
//     const validEventsData = Array.isArray(eventsData) ? eventsData : [];
//     const hasValidEvents = validEventsData.length > 0;

//     console.log("Venue Component - hasValidEvents:", hasValidEvents);
//     console.log("Venue Component - validEventsData length:", validEventsData.length);

//     return (
//         <div className="relative p-4 sm:p-6 lg:p-8 pb-6 sm:pb-8 lg:pb-12 overflow-hidden" style={{backgroundColor: `${colors.tertiaryColor}`}}>
//             {/* Background decorative elements */}
//             <div className="absolute inset-0 opacity-5">
//                 <div className="absolute top-20 left-10 w-48 h-48 rounded-full bg-blue-300 blur-3xl animate-pulse"></div>
//                 <div className="absolute bottom-32 right-16 w-32 h-32 rounded-full bg-purple-300 blur-2xl animate-pulse delay-1000"></div>
//             </div>

//             <div>
//                 <link href="https://fonts.googleapis.com/css2?family=Libertinus+Sans:ital,wght@0,400;0,700;1,400&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Roboto:ital,wght@0,100..900;1,100..900&family=Rozha+One&display=swap" rel="stylesheet"></link>

//                 {/* Header Section */}
//                 <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                             {/* Background oversized text */}
//                             <h1
//                                 className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                                 style={{
//                                     fontFamily: "Playfair Display",
//                                     WebkitTextStroke: "1px #000000",
//                                     color: "transparent",
//                                 }}
//                                 dangerouslySetInnerHTML={{ __html: venueData.groupHeading }}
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
//                                     dangerouslySetInnerHTML={{ __html: venueData.groupHeading }}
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
//             <div className="flex flex-col lg:flex-row justify-center items-center gap-4 sm:gap-6 lg:gap-10 max-w-6xl mx-auto mt-2 sm:mt-3 lg:mt-4">

//                 {/* Map Section */}
//                 <div className="relative max-w-xs sm:max-w-sm lg:max-w-md w-full group focus-within:opacity-100" tabIndex={0}>
//                     <div className="relative rounded-md overflow-hidden bg-gray-100 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px]">
//                         <iframe
//                             title="Google Map"
//                             src={`https://maps.google.com/maps?q=${venueData.latitude},${venueData.longitude}&t=&z=9&ie=UTF8&iwloc=&output=embed`}
//                             className="w-full h-full border-0"
//                             allowFullScreen
//                             loading="lazy"
//                             style={{ filter: 'grayscale(0.1) contrast(1.1)' }}
//                         />
//                     </div>

//                     <div className="absolute inset-0 flex flex-col justify-center items-center text-white bg-black/70 rounded-md opacity-100 transition-opacity duration-500 group-hover:opacity-0 group-focus-within:opacity-0">
//                         <div className="text-center px-4">
//                             <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2">VENUE</h3>
//                             {venueData.venue && (
//                                 <div className="flex items-center justify-center mb-2">
//                                     <MapPin className="w-4 h-4 mr-2" />
//                                     <div
//                                         className="text-sm sm:text-base"
//                                         dangerouslySetInnerHTML={{ __html: venueData.venue }}
//                                     />
//                                 </div>
//                             )}
//                         </div>
//                     </div>

//                     <button
//                         onClick={() => openGoogleMaps(venueData.latitude, venueData.longitude)}
//                         className="absolute bottom-3 sm:bottom-4 lg:bottom-6 left-1/2 -translate-x-1/2 text-white px-3 sm:px-4 lg:px-6 py-1.5 sm:py-2 text-sm sm:text-base rounded-full transition font-semibold opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 duration-500 hover:scale-105"
//                         style={{
//                             backgroundColor: colors.fourthColor || "#A15B5B",
//                             fontFamily: fontFamily?.font
//                         }}
//                     >
//                         GET DIRECTIONS
//                     </button>
//                 </div>

//                 {/* Divider Shape */}
//                 <div className="hidden lg:block">
//                     <div
//                         className="h-40 sm:h-48 lg:h-60 rounded-full"
//                         style={{
//                             width: '6px',
//                             clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
//                             backgroundColor: colors.secondaryColor || "#A21B43"
//                         }}
//                     ></div>
//                 </div>

//                 {/* Mobile/Tablet Horizontal Divider */}
//                 <div className="block lg:hidden w-full">
//                     <div
//                         className="w-32 sm:w-40 mx-auto rounded-full"
//                         style={{
//                             height: '4px',
//                             backgroundColor: colors.secondaryColor || "#A21B43"
//                         }}
//                     ></div>
//                 </div>

//                 {/* Events Section */}
//                 <div className="w-full lg:w-auto">
//                     <div className="text-center mb-6">
//                         <h3 className="text-xl sm:text-2xl font-semibold mb-2"
//                             style={{
//                                 fontFamily: "Playfair Display",
//                                 color: colors.secondaryColor || "#012CDB"
//                             }}>
//                             Other Events
//                         </h3>
//                     </div>

//                     {/* Debug info - remove in production */}
//                     <div className="text-center mb-4 p-2 bg-gray-100 rounded text-sm">
//                         <p>Debug Info:</p>
//                         <p>Events Data: {hasValidEvents ? `${validEventsData.length} events` : 'No events'}</p>
//                         <p>Type: {typeof eventsData}</p>
//                         <p>Is Array: {Array.isArray(eventsData) ? 'Yes' : 'No'}</p>
//                     </div>

//                     {/* Event Banners Grid */}
//                     {hasValidEvents ? (
//                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 justify-center max-w-lg mx-auto">
//                             {validEventsData.slice(0, 4).map((event, idx) => {
//                                 // Debug individual event
//                                 console.log(`Event ${idx}:`, event);
                                
//                                 // Handle different possible property names
//                                 const eventName = event.eventName || event.name || event.title || 'Unnamed Event';
//                                 const eventId = event.eventId || event.id || `event-${idx}`;
//                                 const eventImage = event.eventBannerImage || event.bannerImage || event.image || '/default-event-image.jpg';
//                                 const eventDate = event.eventDate || event.date || '';
//                                 const eventLocation = event.eventLocation || event.location || event.venue || '';

//                                 return (
//                                     <Link
//                                         href={enCodeEventLink(eventName, eventId)}
//                                         target="_blank"
//                                         key={idx}
//                                         className="group"
//                                     >
//                                         <div
//                                             className="bg-transparent hover:scale-105 focus:scale-105 transition-transform duration-300 text-center"
//                                             tabIndex={0}
//                                         >
//                                             {/* Event Image */}
//                                             <div className="relative overflow-hidden rounded-md mb-3">
//                                                 <Image
//                                                     src={eventImage}
//                                                     width={300}
//                                                     height={200}
//                                                     className="w-full h-32 sm:h-40 object-cover shadow-lg rounded-md group-hover:opacity-90 transition-opacity"
//                                                     alt={eventName}
//                                                     onError={(e) => {
//                                                         console.error(`Image failed to load for event ${idx}:`, eventImage);
//                                                         e.currentTarget.src = '/default-event-image.jpg';
//                                                     }}
//                                                 />
//                                             </div>

//                                             {/* Event Details */}
//                                             <div className="space-y-1">
//                                                 {/* Event Name */}
//                                                 <h4
//                                                     className="font-bold text-sm sm:text-base text-left line-clamp-2"
//                                                     style={{ color: colors.primaryColor || "#A21B43" }}
//                                                     dangerouslySetInnerHTML={{
//                                                         __html: DOMPurify.sanitize(eventName),
//                                                     }}
//                                                 />

//                                                 {/* Event Date if available */}
//                                                 {eventDate && (
//                                                     <div className="flex items-center justify-start text-xs sm:text-sm text-gray-600">
//                                                         <Calendar className="w-3 h-3 mr-1" />
//                                                         {eventDate}
//                                                     </div>
//                                                 )}

//                                                 {/* Event Location if available */}
//                                                 {eventLocation && (
//                                                     <div className="flex items-center justify-start text-xs sm:text-sm text-gray-600">
//                                                         <MapPin className="w-3 h-3 mr-1" />
//                                                         {eventLocation}
//                                                     </div>
//                                                 )}
//                                             </div>
//                                         </div>
//                                     </Link>
//                                 );
//                             })}
//                         </div>
//                     ) : (
//                         <div className="text-center p-8 bg-gray-50 rounded-lg">
//                             <p className="text-gray-500">No related events available at the moment.</p>
//                             <p className="text-sm text-gray-400 mt-2">Events data: {JSON.stringify(eventsData)}</p>
//                         </div>
//                     )}
//                 </div>
//             </div>

//
//         </div>
//     );
// };

// export default Venue;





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
                
//                 console.log("Fetched events data:", events);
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

//     return (
//         <div className="relative p-4 sm:p-6 lg:p-8 pb-6 sm:pb-8 lg:pb-12 overflow-hidden" style={{backgroundColor: `${colors.tertiaryColor}`}}>
//             {/* Background decorative elements */}
//             <div className="absolute inset-0 opacity-5">
//                 <div className="absolute top-20 left-10 w-48 h-48 rounded-full bg-blue-300 blur-3xl animate-pulse"></div>
//                 <div className="absolute bottom-32 right-16 w-32 h-32 rounded-full bg-purple-300 blur-2xl animate-pulse delay-1000"></div>
//             </div>

//             <div>
//                 <link href="https://fonts.googleapis.com/css2?family=Libertinus+Sans:ital,wght@0,400;0,700;1,400&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Roboto:ital,wght@0,100..900;1,100..900&family=Rozha+One&display=swap" rel="stylesheet"></link>

//                 {/* Header Section */}
//                 <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent overflow-hidden">
//                     {/* Background oversized text */}
//                     <h1
//                         className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                         style={{
//                             fontFamily: "Playfair Display",
//                             WebkitTextStroke: "1px #000000",
//                             color: "transparent",
//                         }}
//                         dangerouslySetInnerHTML={{ __html: venueData.groupHeading }}
//                     />

//                     {/* Center bold blue title */}
//                     <div className="flex items-center z-10 px-4">
//                         {/* Left line */}
//                         <div className="relative mr-2 sm:mr-3">
//                             <div
//                                 className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
//                                 style={{
//                                     height: "4px",
//                                     clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
//                                     backgroundColor: `${colors.secondaryColor}`
//                                 }}
//                             ></div>
//                         </div>

//                         <h2
//                             className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold text-[#012CDB] text-center whitespace-nowrap"
//                             style={{ fontFamily: "Playfair Display" }}
//                             dangerouslySetInnerHTML={{ __html: venueData.groupHeading }}
//                         />

//                         {/* Right line */}
//                         <div className="relative ml-2 sm:ml-3">
//                             <div
//                                 className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
//                                 style={{
//                                     height: "4px",
//                                     clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
//                                     backgroundColor: `${colors.secondaryColor}`
//                                 }}
//                             ></div>
//                         </div>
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
//             <div className="flex flex-col lg:flex-row justify-center items-center gap-4 sm:gap-6 lg:gap-10 max-w-6xl mx-auto mt-2 sm:mt-3 lg:mt-4">

//                 {/* Map Section */}
//                 <div className="relative max-w-xs sm:max-w-sm lg:max-w-md w-full group focus-within:opacity-100" tabIndex={0}>
//                     <div className="relative rounded-md overflow-hidden bg-gray-100 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px]">
//                         <iframe
//                             title="Google Map"
//                             src={`https://maps.google.com/maps?q=${venueData.latitude},${venueData.longitude}&t=&z=9&ie=UTF8&iwloc=&output=embed`}
//                             className="w-full h-full border-0"
//                             allowFullScreen
//                             loading="lazy"
//                             style={{ filter: 'grayscale(0.1) contrast(1.1)' }}
//                         />
//                     </div>

//                     <div className="absolute inset-0 flex flex-col justify-center items-center text-white bg-black/70 rounded-md opacity-100 transition-opacity duration-500 group-hover:opacity-0 group-focus-within:opacity-0">
//                         <div className="text-center px-4">
//                             <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2">VENUE</h3>
//                             {venueData.venue && (
//                                 <div className="flex items-center justify-center mb-2">
//                                     <MapPin className="w-4 h-4 mr-2" />
//                                     <div
//                                         className="text-sm sm:text-base"
//                                         dangerouslySetInnerHTML={{ __html: venueData.venue }}
//                                     />
//                                 </div>
//                             )}
//                         </div>
//                     </div>

//                     <button
//                         onClick={() => openGoogleMaps(venueData.latitude, venueData.longitude)}
//                         className="absolute bottom-3 sm:bottom-4 lg:bottom-6 left-1/2 -translate-x-1/2 text-white px-3 sm:px-4 lg:px-6 py-1.5 sm:py-2 text-sm sm:text-base rounded-full transition font-semibold opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 duration-500 hover:scale-105"
//                         style={{
//                             backgroundColor: colors.fourthColor || "#A15B5B",
//                             fontFamily: fontFamily?.font
//                         }}
//                     >
//                         GET DIRECTIONS
//                     </button>
//                 </div>

//                 {/* Divider Shape */}
//                 <div className="hidden lg:block">
//                     <div
//                         className="h-40 sm:h-48 lg:h-60 rounded-full"
//                         style={{
//                             width: '6px',
//                             clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
//                             backgroundColor: colors.secondaryColor || "#A21B43"
//                         }}
//                     ></div>
//                 </div>

//                 {/* Mobile/Tablet Horizontal Divider */}
//                 <div className="block lg:hidden w-full">
//                     <div
//                         className="w-32 sm:w-40 mx-auto rounded-full"
//                         style={{
//                             height: '4px',
//                             backgroundColor: colors.secondaryColor || "#A21B43"
//                         }}
//                     ></div>
//                 </div>

//                 {/* Events Section */}
//                 <div className="w-full lg:w-auto">
//                     <div className="text-center mb-6">
//                         <h3 className="text-xl sm:text-2xl font-semibold mb-2"
//                             style={{
//                                 fontFamily: "Playfair Display",
//                                 color: colors.secondaryColor || "#012CDB"
//                             }}>
//                             Other Events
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

//                     {/* Event Banners Grid - Following Footer.tsx pattern */}
//                     {!loading && !error && hasValidEvents && (
//                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 justify-center max-w-lg mx-auto">
//                             {eventsData.slice(1, 3).map((event, idx) => (
//                                 <Link
//                                     href={`${enCodeEventLink(event?.eventName, event?.eventId)}`}
//                                     target="_blank"
//                                     key={idx}
//                                     className="group"
//                                 >
//                                     <div className="bg-transparent hover:scale-105 focus:scale-105 transition-transform duration-300 text-center">
//                                         {/* Event Image */}
//                                         <div className="relative overflow-hidden rounded-md mb-3">
//                                             <Image
//                                                 src={`${event.eventBannerImage}`}
//                                                 width={300}
//                                                 height={200}
//                                                 className="w-full h-32 sm:h-40 object-fill shadow-lg rounded-md group-hover:opacity-90 transition-opacity"
//                                                 alt={event?.eventName || "Event"}
//                                                 onError={(e) => {
//                                                     console.error(`Image failed to load for event ${idx}:`, event.eventBannerImage);
//                                                     // Hide the image container if image fails to load
//                                                     e.currentTarget.parentElement.style.display = 'none';
//                                                 }}
//                                             />
//                                         </div>

//                                         {/* Event Name */}
//                                         <p
//                                             className="font-bold text-sm sm:text-base text-left line-clamp-2 mt-1"
//                                             style={{ color: colors.secondaryColor || "#A21B43" }}
//                                             dangerouslySetInnerHTML={{
//                                                 __html: DOMPurify.sanitize(event.eventName),
//                                             }}
//                                         />

//                                         {/* Additional event details can be added here if available in your API response */}
//                                         {event.eventDate && (
//                                             <div className="flex items-center justify-start text-xs sm:text-sm text-gray-600 mt-1">
//                                                 <Calendar className="w-3 h-3 mr-1" />
//                                                 {event.eventDate}
//                                             </div>
//                                         )}

//                                         {event.eventLocation && (
//                                             <div className="flex items-center justify-start text-xs sm:text-sm text-gray-600 mt-1">
//                                                 <MapPin className="w-3 h-3 mr-1" />
//                                                 {event.eventLocation}
//                                             </div>
//                                         )}
//                                     </div>
//                                 </Link>
//                             ))}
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

//
//         </div>
//     );
// };

// export default Venue;