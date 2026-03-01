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
//     console.log("Schedule data: ", eventData)
//     return (
//         <div>
//             <section
//                 className="self-stretch flex flex-row items-start justify-start pt-0 pb-7 pr-0 pl-0.5 box-border max-w-full text-17xl font-noto-sans"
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

//     console.log("Schedule data: ", eventData);

//     return (
//         <div>
//             <section
//                 className="self-stretch flex flex-row items-start justify-start pt-0 pb-0 pr-0 pl-0.5 box-border max-w-full text-17xl font-noto-sans"
//                 style={{backgroundColor: `${colors.tertiaryColor}`}}
//             >
//                 <div className="flex-1 flex flex-col items-center justify-start pt-[10px] px-5 pb-[0px] box-border gap-[40px] max-w-full mt-8">
//                     {/* Header Section */}
//                     <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-8 bg-transparent overflow-hidden">
//                         <h1
//                             className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                             style={{
//                                 fontFamily: "Playfair Display",
//                                 WebkitTextStroke: "1px #000000",
//                                 color: "transparent",
//                             }}
//                             dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
//                         />

//                         <div className="flex items-center z-10 px-4">
//                             <div className="relative mr-2 sm:mr-3">
//                                 <div
//                                     className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
//                                     style={{
//                                         height: "4px",
//                                         clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
//                                         backgroundColor: `${colors.secondaryColor}`
//                                     }}
//                                 ></div>
//                             </div>

//                             <h2
//                                 className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold text-[#012CDB] text-center whitespace-nowrap"
//                                 style={{ fontFamily: "Playfair Display" }}
//                                 dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
//                             />

//                             <div className="relative ml-2 sm:ml-3">
//                                 <div
//                                     className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
//                                     style={{
//                                         height: "4px",
//                                         clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
//                                         backgroundColor: `${colors.secondaryColor}`
//                                     }}
//                                 ></div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Description */}
//                     <div className="self-stretch flex flex-row items-start justify-center py-0 px-2 box-border max-w-full border-[2px] m-auto w-[80%]">
//                         <p
//                             className="relative whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${eventData.description}`,
//                             }}
//                         />
//                     </div>

//                     {/* Event Cards */}
//                     <div className="lg:w-[80%] md:w-[80%] flex flex-col items-start justify-start gap-[26px] text-xl font-text-3">
//                         {events?.map((event, idx) => {
//                             const startTime = formatTime(event.startTime);
//                             const endTime = formatTime(event.endTime);
//                             const eventDate = formatDate(event.day);

//                             return (
//                                 <div
//                                     onClick={() => handleViewDetails(event)}
//                                     key={idx}
//                                     className="m-auto w-[85%] hover:w-[88%] transition duration-500 self-stretch rounded-[59px] cursor-pointer overflow-hidden"
//                                     // className="m-auto w-[85%] hover:w-[90%] transition duration-700 hover:shadow-[0px_8px_16px_rgba(0,_0,_0,_0.15)] self-stretch rounded-[59px] cursor-pointer overflow-hidden"
//                                     style={{
//                                         background: `${colors.fourthColor}`,
//                                         // background: `linear-gradient(135deg, ${colors.fourthColor || '#5b4a99'}, ${colors.fifthColor || '#4a3880'})`,
//                                         transitionProperty: 'all',
//                                         fontFamily: `${fontFamily.font}`
//                                     }}
//                                 >
//                                     {/* Card Content */}
//                                     <div className="bg-white/10 backdrop-blur-sm p-6 md:p-8 md:py-4">
//                                         {/* Time and Title Section */}
//                                         <div className="flex items-start gap-4 mb-2">
//                                             <div className="flex items-center gap-2 text-white/90">
//                                                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                                                     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
//                                                 </svg>
//                                                 <span className="text-sm font-medium">{`${startTime} - ${endTime}`}</span>
//                                             </div>
//                                         </div>

//                                         {/* Heading */}
//                                         <h3
//                                             className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight"
//                                             dangerouslySetInnerHTML={{ __html: event.heading }}
//                                         />



//                                         {/* Speakers Section */}
//                                         {event.speakers && event.speakers.length > 0 && (
//                                             <div className="flex items-center gap-3 pt-0 border-t border-white/20">
//                                                 <span className="text-white/70 text-sm font-medium">By</span>
//                                                 <div className="flex items-center gap-3">
//                                                     {event.speakers.map((speaker, speakerIdx) => (
//                                                         <div
//                                                             key={speakerIdx}
//                                                             className="relative"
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

//                                                             {/* Hover Card */}
//                                                             {hoveredSpeaker === `${idx}-${speakerIdx}` && (
//                                                                 <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-10 pointer-events-none">
//                                                                     <div className="bg-white rounded-lg shadow-xl p-4 min-w-[200px]">
//                                                                         <p className="font-semibold text-gray-900 text-sm">{speaker.name}</p>
//                                                                         <p className="text-gray-600 text-xs mt-1">{speaker.designation}</p>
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
//                                                     {event.speakers.length > 1 && (
//                                                         <span className="text-white/70 text-2xl">+</span>
//                                                     )}
//                                                 </div>
//                                             </div>
//                                         )}

//                                         {/* Paragraph/Description */}
//                                         <div
//                                             className="text-white/80 text-sm md:text-base leading-relaxed mb-0"
//                                             dangerouslySetInnerHTML={{ __html: event.paragraph }}
//                                         />
//                                     </div>
//                                 </div>
//                             );
//                         })}

//                         {/* Modal */}
//                         {selectedAgenda && (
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
//                         )}
//                     </div>

//                     {/* Agenda Button */}
//                     <div className="flex items-center justify-end w-full max-w-[85%]">
//                         <div className="relative cursor-pointer" onClick={handleAgenda}>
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

//     console.log("Schedule data: ", eventData);

//     return (
//         <div>
//             <section
//                 className="self-stretch flex flex-row items-start justify-start pt-0 pb-0 pr-0 pl-0.5 box-border max-w-full text-17xl font-noto-sans"
//                 style={{backgroundColor: `${colors.tertiaryColor}`}}
//             >
//                 <div className="flex-1 flex flex-col items-center justify-start pt-[10px] px-5 pb-[0px] box-border gap-[40px] max-w-full mt-8">
//                     {/* Header Section */}
//                     <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-8 bg-transparent overflow-hidden">
//                         <h1
//                             className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
//                             style={{
//                                 fontFamily: "Playfair Display",
//                                 WebkitTextStroke: "1px #000000",
//                                 color: "transparent",
//                             }}
//                             dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
//                         />

//                         <div className="flex items-center z-10 px-4">
//                             <div className="relative mr-2 sm:mr-3">
//                                 <div
//                                     className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
//                                     style={{
//                                         height: "4px",
//                                         clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
//                                         backgroundColor: `${colors.secondaryColor}`
//                                     }}
//                                 ></div>
//                             </div>

//                             <h2
//                                 className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold text-[#012CDB] text-center whitespace-nowrap"
//                                 style={{ fontFamily: "Playfair Display" }}
//                                 dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
//                             />

//                             <div className="relative ml-2 sm:ml-3">
//                                 <div
//                                     className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
//                                     style={{
//                                         height: "4px",
//                                         clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
//                                         backgroundColor: `${colors.secondaryColor}`
//                                     }}
//                                 ></div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Description */}
//                     <div className="self-stretch flex flex-row items-start justify-center py-0 px-2 box-border max-w-full border-[2px] m-auto w-[80%]">
//                         <p
//                             className="relative whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${eventData.description}`,
//                             }}
//                         />
//                     </div>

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
//                                     className="m-auto w-[85%] hover:w-[88%] transition duration-500 self-stretch rounded-[59px] cursor-pointer overflow-hidden"
//                                     style={{
//                                         background: `${colors.fourthColor}`,
//                                         transitionProperty: 'all',
//                                         fontFamily: `${fontFamily.font}`
//                                     }}
//                                 >
//                                     {/* Card Content */}
//                                     <div className="bg-white/10 backdrop-blur-sm p-6 md:p-8 md:py-4">
//                                         {/* Time and Title Section */}
//                                         <div className="flex items-start gap-4 mb-2">
//                                             <div className="flex items-center gap-2 text-white/90">
//                                                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                                                     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
//                                                 </svg>
//                                                 <span className="text-sm font-medium">{`${startTime} - ${endTime}`}</span>
//                                             </div>
//                                         </div>

//                                         {/* Heading */}
//                                         <h3
//                                             className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight"
//                                             dangerouslySetInnerHTML={{ __html: event.heading }}
//                                         />

//                                         {/* Speakers Section */}
//                                         {event.speakers && event.speakers.length > 0 && (
//                                             <div className="flex items-center gap-3 pt-0 border-t border-white/20">
//                                                 <span className="text-white/70 text-sm font-medium">By</span>
//                                                 <div className="flex items-center gap-3">
//                                                     {event.speakers.map((speaker, speakerIdx) => (
//                                                         <div
//                                                             key={speakerIdx}
//                                                             className="relative"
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

//                                                             {/* Hover Card */}
//                                                             {hoveredSpeaker === `${idx}-${speakerIdx}` && (
//                                                                 <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-10 pointer-events-none">
//                                                                     <div className="bg-white rounded-lg shadow-xl p-4 min-w-[200px]">
//                                                                         <p className="font-semibold text-gray-900 text-sm">{speaker.name}</p>
//                                                                         <p className="text-gray-600 text-xs mt-1">{speaker.designation}</p>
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
//                                                     {event.speakers.length > 1 && (
//                                                         <span className="text-white/70 text-2xl">+</span>
//                                                     )}
//                                                 </div>
//                                             </div>
//                                         )}

//                                         {/* Toggle Button for Description */}
//                                         {event.paragraph && (
//                                             <div className="mt-4">
//                                                 <button
//                                                     onClick={(e) => toggleDescription(idx, e)}
//                                                     className="flex items-center gap-2 text-white/90 hover:text-white transition-colors duration-200"
//                                                 >
//                                                     <span className="text-sm font-medium">
//                                                         {isExpanded ? 'Hide Details' : 'Show Details'}
//                                                     </span>
//                                                     <svg
//                                                         className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
//                                                         fill="none"
//                                                         stroke="currentColor"
//                                                         viewBox="0 0 24 24"
//                                                     >
//                                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                                                     </svg>
//                                                 </button>

//                                                 {/* Paragraph/Description - Collapsible */}
//                                                 <div
//                                                     className={`overflow-hidden transition-all duration-300 ${
//                                                         isExpanded ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'
//                                                     }`}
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
//                         {selectedAgenda && (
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
//                         )}
//                     </div>

//                     {/* Agenda Button */}
//                     <div className="flex items-center justify-end w-full max-w-[85%]">
//                         <div className="relative cursor-pointer" onClick={handleAgenda}>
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

    console.log("Schedule data: ", eventData);

    return (
        <div>
            <section
                className="self-stretch flex flex-row items-start justify-start pt-0 pb-0 pr-0 pl-0.5 box-border max-w-full text-17xl font-noto-sans"
                style={{backgroundColor: `${colors.tertiaryColor}`}}
            >
                <div className="flex-1 flex flex-col items-center justify-start pt-[10px] px-5 pb-[0px] box-border gap-[40px] max-w-full mt-8">
                    {/* Header Section */}
                    <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-8 bg-transparent overflow-hidden">
                        <h1
                            className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[58px] font-semibold opacity-10 select-none tracking-[0.001em] whitespace-nowrap text-[#4f4f4f]"
                            style={{
                                fontFamily: "Playfair Display",
                                WebkitTextStroke: "1px #000000",
                                color: "transparent",
                            }}
                            dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
                        />

                        <div className="flex items-center z-10 px-4">
                            <div className="relative mr-2 sm:mr-3">
                                <div
                                    className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                    style={{
                                        height: "4px",
                                        clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 50%)",
                                        backgroundColor: `${colors.secondaryColor}`
                                    }}
                                ></div>
                            </div>

                            <h2
                                className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold text-[#012CDB] text-center whitespace-nowrap"
                                style={{ fontFamily: "Playfair Display" }}
                                dangerouslySetInnerHTML={{ __html: eventData.groupHeading }}
                            />

                            <div className="relative ml-2 sm:ml-3">
                                <div
                                    className="w-8 sm:w-16 md:w-20 lg:w-30 rounded-full"
                                    style={{
                                        height: "4px",
                                        clipPath: "polygon(0 0, 100% 50%, 0 100%, 0 0)",
                                        backgroundColor: `${colors.secondaryColor}`
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="self-stretch flex flex-row items-start justify-center py-0 px-2 box-border max-w-full border-[2px] m-auto w-[80%]">
                        <p
                            className="relative whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                            dangerouslySetInnerHTML={{
                                __html: `${eventData.description}`,
                            }}
                        />
                    </div>

                    {/* Event Cards */}
                    <div className="lg:w-[80%] md:w-[80%] flex flex-col items-start justify-start gap-[26px] text-xl font-text-3">
                        {events?.map((event, idx) => {
                            const startTime = formatTime(event.startTime);
                            const endTime = formatTime(event.endTime);
                            const eventDate = formatDate(event.day);
                            const isExpanded = expandedCards[idx];

                            return (
                                <div
                                    onClick={() => handleViewDetails(event)}
                                    key={idx}
                                    className="m-auto w-[85%] hover:w-[85%] transition duration-500 self-stretch rounded-[59px] cursor-pointer overflow-hidden"
                                    style={{
                                        background: `${colors.fourthColor}`,
                                        transitionProperty: 'all',
                                        fontFamily: `${fontFamily.font}`
                                    }}
                                >
                                    {/* Card Content */}
                                    <div className="p-6 md:p-12 md:py-4 md:px-16">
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
                                            className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight"
                                            dangerouslySetInnerHTML={{ __html: event.heading }}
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
                                                                <div className="absolute bottom-full left-full transform -translate-x-1/2 mb-1 z-10 pointer-events-none">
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
                                                        <span className="text-sm font-medium">
                                                            {isExpanded ? 'Hide Details' : 'Show Details'}
                                                        </span>
                                                        <svg
                                                            className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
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
                                                    className={`overflow-hidden transition-all duration-300 ${
                                                        isExpanded ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'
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
                        {selectedAgenda && (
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
                        )}
                    </div>

                    {/* Agenda Button */}
                    <div className="flex items-center justify-end w-full max-w-[85%]">
                        <div className="relative cursor-pointer" onClick={handleAgenda}>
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