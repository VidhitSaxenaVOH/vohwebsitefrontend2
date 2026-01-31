// 'use client';

// import React, { useState, useRef } from 'react';
// import { FaPlay, FaPause } from 'react-icons/fa';
// import Image from 'next/image';

// interface ServiceItem {
//     id: string;
//     title: string;
//     description: string;
//     videoSrc: string;
//     posterSrc: string;
//     floatingImages: string[];
//     layout: 'left' | 'right';
// }

// interface WhatWeDoProps {
//     title?: string;
//     services?: ServiceItem[];
// }

// const defaultServices: ServiceItem[] = [
//     {
//         id: '1',
//         title: 'Events & Conferences',
//         description: 'VOH hosts diverse events—from digital summits to industry forums—offering spaces for thought leadership, networking, and future-ready healthcare collaboration.',
//         videoSrc: '/videos/events.mp4',
//         posterSrc: '/images/events-poster.jpg',
//         floatingImages: ['/person1.jpg', '/person2.jpg', '/person3.jpg'],
//         layout: 'right',
//     },
//     {
//         id: '2',
//         title: 'Media & PR',
//         description: 'Our media arm amplifies the voice of healthcare through expert interviews, live broadcasts, podcasts, and more—delivering credible, impactful digital content.',
//         videoSrc: '/videos/media.mp4',
//         posterSrc: '/images/media-poster.jpg',
//         floatingImages: ['/person4.jpg', '/person5.jpg', '/person6.jpg'],
//         layout: 'left',
//     },
//     {
//         id: '3',
//         title: 'Thought Leadership',
//         description: 'Through roundtables and workshops, VOH promotes knowledge exchange, policy innovation, and digital transformation for a better tomorrow in healthcare.',
//         videoSrc: '/videos/thought.mp4',
//         posterSrc: '/images/thought-poster.jpg',
//         floatingImages: ['/person7.jpg', '/person8.jpg', '/person9.jpg'],
//         layout: 'right',
//     },
// ];

// // Floating dots configuration
// const floatingDots = [
//     { color: '#1CB3C2', size: 'w-2 h-2 sm:w-3 sm:h-3', position: 'top-4 right-8' },
//     { color: '#1D9AEC', size: 'w-1.5 h-1.5 sm:w-2 sm:h-2', position: 'top-12 right-20' },
//     { color: '#833AB4', size: 'w-2 h-2 sm:w-2.5 sm:h-2.5', position: 'top-20 right-4' },
//     { color: '#1CB3C2', size: 'w-1 h-1 sm:w-1.5 sm:h-1.5', position: 'bottom-16 right-12' },
//     { color: '#1D9AEC', size: 'w-2.5 h-2.5 sm:w-3 sm:h-3', position: 'bottom-8 right-24' },
// ];

// const floatingDotsLeft = [
//     { color: '#1CB3C2', size: 'w-2 h-2 sm:w-3 sm:h-3', position: 'top-4 left-8' },
//     { color: '#1D9AEC', size: 'w-1.5 h-1.5 sm:w-2 sm:h-2', position: 'top-12 left-20' },
//     { color: '#833AB4', size: 'w-2 h-2 sm:w-2.5 sm:h-2.5', position: 'top-20 left-4' },
//     { color: '#1CB3C2', size: 'w-1 h-1 sm:w-1.5 sm:h-1.5', position: 'bottom-16 left-12' },
//     { color: '#1D9AEC', size: 'w-2.5 h-2.5 sm:w-3 sm:h-3', position: 'bottom-8 left-24' },
// ];

// // Circular Video Component
// const CircularVideo: React.FC<{
//     videoSrc: string;
//     posterSrc: string;
//     floatingImages: string[];
//     isRight: boolean;
// }> = ({ videoSrc, posterSrc, floatingImages, isRight }) => {
//     const [isPlaying, setIsPlaying] = useState(false);
//     const videoRef = useRef<HTMLVideoElement>(null);

//     const togglePlay = () => {
//         if (videoRef.current) {
//             if (isPlaying) {
//                 videoRef.current.pause();
//             } else {
//                 videoRef.current.play();
//             }
//             setIsPlaying(!isPlaying);
//         }
//     };

//     const handleVideoEnd = () => {
//         setIsPlaying(false);
//     };

//     const dots = isRight ? floatingDots : floatingDotsLeft;

//     // Floating images positions
//     const imagePositions = isRight
//         ? [
//             'top-0 right-0 sm:-right-4',
//             'top-1/3 -right-6 sm:-right-10',
//             'bottom-1/4 -right-2 sm:-right-6',
//         ]
//         : [
//             'top-0 left-0 sm:-left-4',
//             'top-1/3 -left-6 sm:-left-10',
//             'bottom-1/4 -left-2 sm:-left-6',
//         ];

//     return (
//         <div className="relative max-w-4xl mx-auto">
//             {/* Main Circular Video Container */}
//             <div className="relative aspect-square h-[350px] w-[350px]">
//                 {/* Outer Ring */}
//                 <div className="absolute inset-0 rounded-full border-[3px] sm:border-4 border-gray-200" />
                
//                 {/* Video Circle */}
//                 <div 
//                     className="absolute inset-2 sm:inset-3 md:inset-4 rounded-full overflow-hidden bg-gray-900 cursor-pointer shadow-xl"
//                     onClick={togglePlay}
//                 >
//                     <video
//                         ref={videoRef}
//                         className="w-full h-50 object-cover"
//                         poster={posterSrc}
//                         onEnded={handleVideoEnd}
//                         playsInline
//                         muted
//                     >
//                         <source src={videoSrc} type="video/mp4" />
//                     </video>

//                     {/* Play Button Overlay */}
//                     <div className={`absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity duration-300 ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}>
//                         <button
//                             className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-all duration-300"
//                             aria-label={isPlaying ? 'Pause' : 'Play'}
//                         >
//                             {isPlaying ? (
//                                 <FaPause className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-gray-800" />
//                             ) : (
//                                 <FaPlay className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-gray-800 ml-0.5" />
//                             )}
//                         </button>
//                     </div>
//                 </div>

//                 {/* Inner decorative circle */}
//                 {/* <div className="absolute inset-[15%] rounded-full border border-gray-100 pointer-events-none" /> */}
//             </div>

//             {/* Floating Images */}
//             {floatingImages.map((img, index) => (
//                 <div
//                     key={index}
//                     className={`absolute ${imagePositions[index]} w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-14 lg:h-14 rounded-full overflow-hidden border-2 border-white shadow-lg z-10`}
//                 >
//                     <Image
//                         src={img}
//                         alt={`Person ${index + 1}`}
//                         fill
//                         className="object-cover"
//                     />
//                 </div>
//             ))}

//             {/* Floating Dots */}
//             {dots.map((dot, index) => (
//                 <div
//                     key={index}
//                     className={`absolute ${dot.position} ${dot.size} rounded-full z-5`}
//                     style={{ backgroundColor: dot.color }}
//                 />
//             ))}
//         </div>
//     );
// };

// // Service Section Component
// const ServiceSection: React.FC<{ service: ServiceItem; index: number }> = ({ service, index }) => {
//     const isImageRight = service.layout === 'right';

//     return (
//         <div className={`flex flex-col ${isImageRight ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 sm:gap-10 md:gap-12 lg:gap-16 xl:gap-20`}>
//             {/* Text Content */}
//             <div className={`flex-1 text-center ${isImageRight ? 'lg:text-left' : 'lg:text-right'}`}>
//                 <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">
//                     {service.title}
//                 </h3>
//                 <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-md mx-auto lg:mx-0">
//                     {service.description}
//                 </p>
//             </div>

//             {/* Circular Video */}
//             <div className="flex-1 relative py-1 sm:py-2">
//                 <CircularVideo
//                     videoSrc={service.videoSrc}
//                     posterSrc={service.posterSrc}
//                     floatingImages={service.floatingImages}
//                     isRight={isImageRight}
//                 />
//             </div>
//         </div>
//     );
// };

// const WhatWeDo: React.FC<WhatWeDoProps> = ({
//     title = 'What We Do?',
//     services = defaultServices,
// }) => {
//     return (
//         <section className="w-full py-10 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
//             <div className="max-w-6xl mx-auto">
//                 {/* Section Title */}
//                 <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-[#1CB3C2] mb-10 sm:mb-12 md:mb-16 lg:mb-20">
//                     {title}
//                 </h2>

//                 {/* Services */}
//                 <div className="space-y-0">
//                     {services.map((service, index) => (
//                         <ServiceSection key={service.id} service={service} index={index} />
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default WhatWeDo;


'use client';

import React, { useState, useRef } from 'react';
import { FaPlay, FaPause } from 'react-icons/fa';
import Image from 'next/image';

interface ServiceItem {
    id: string;
    title: string;
    description: string;
    videoSrc: string;
    posterSrc: string;
    floatingImages: string[];
    layout: 'left' | 'right';
}

interface WhatWeDoProps {
    title?: string;
    services?: ServiceItem[];
}

const defaultServices: ServiceItem[] = [
    {
        id: '1',
        title: 'Events & Conferences',
        description: 'VOH hosts diverse events—from digital summits to industry forums—offering spaces for thought leadership, networking, and future-ready healthcare collaboration.',
        videoSrc: '/videos/events.mp4',
        posterSrc: '/images/events-poster.jpg',
        floatingImages: ['/person1.jpg', '/person2.jpg', '/person3.jpg'],
        layout: 'right',
    },
    {
        id: '2',
        title: 'Media & PR',
        description: 'Our media arm amplifies the voice of healthcare through expert interviews, live broadcasts, podcasts, and more—delivering credible, impactful digital content.',
        videoSrc: '/videos/media.mp4',
        posterSrc: '/images/media-poster.jpg',
        floatingImages: ['/person4.jpg', '/person5.jpg', '/person6.jpg'],
        layout: 'left',
    },
    {
        id: '3',
        title: 'Thought Leadership',
        description: 'Through roundtables and workshops, VOH promotes knowledge exchange, policy innovation, and digital transformation for a better tomorrow in healthcare.',
        videoSrc: '/videos/thought.mp4',
        posterSrc: '/images/thought-poster.jpg',
        floatingImages: ['/person7.jpg', '/person8.jpg', '/person9.jpg'],
        layout: 'right',
    },
];

// Floating dots configuration - ALWAYS on RIGHT side of video
const floatingDotsRight = [
    { color: '#1CB3C2', size: 'w-2 h-2 sm:w-3 sm:h-3', position: 'top-4 right-8' },
    { color: '#1D9AEC', size: 'w-1.5 h-1.5 sm:w-2 sm:h-2', position: 'top-12 right-20' },
    { color: '#833AB4', size: 'w-2 h-2 sm:w-2.5 sm:h-2.5', position: 'top-20 right-4' },
    { color: '#1CB3C2', size: 'w-1 h-1 sm:w-1.5 sm:h-1.5', position: 'bottom-16 right-12' },
    { color: '#1D9AEC', size: 'w-2.5 h-2.5 sm:w-3 sm:h-3', position: 'bottom-8 right-24' },
];

// Circular Video Component
const CircularVideo: React.FC<{
    videoSrc: string;
    posterSrc: string;
    floatingImages: string[];
    layout: 'left' | 'right';
}> = ({ videoSrc, posterSrc, floatingImages, layout }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleVideoEnd = () => {
        setIsPlaying(false);
    };

    // Floating images positions - ALWAYS on the RIGHT side of the video circle
    const imagePositionsRight = [
        'top-0 right-0 sm:-right-4',
        'top-1/3 -right-6 sm:-right-10',
        'bottom-1/4 -right-2 sm:-right-6',
    ];

    return (
        <div className="relative max-w-4xl mx-auto">
            {/* Main Circular Video Container */}
            <div className="relative aspect-square h-[350px] w-[350px]">
                {/* Outer Ring */}
                <div className="absolute inset-0 rounded-full border-[3px] sm:border-4 border-gray-200" />
                
                {/* Video Circle */}
                <div 
                    className="absolute inset-2 sm:inset-3 md:inset-4 rounded-full overflow-hidden bg-gray-900 cursor-pointer shadow-xl"
                    onClick={togglePlay}
                >
                    <video
                        ref={videoRef}
                        className="w-full h-full object-cover"
                        poster={posterSrc}
                        onEnded={handleVideoEnd}
                        playsInline
                        muted
                    >
                        <source src={videoSrc} type="video/mp4" />
                    </video>

                    {/* Play Button Overlay */}
                    <div className={`absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity duration-300 ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}>
                        <button
                            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-all duration-300"
                            aria-label={isPlaying ? 'Pause' : 'Play'}
                        >
                            {isPlaying ? (
                                <FaPause className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-gray-800" />
                            ) : (
                                <FaPlay className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-gray-800 ml-0.5" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Floating Images - ALWAYS on the RIGHT side of the video */}
            {floatingImages.map((img, index) => (
                <div
                    key={index}
                    className={`absolute ${imagePositionsRight[index]} w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-14 lg:h-14 rounded-full overflow-hidden border-2 border-white shadow-lg z-10`}
                >
                    <Image
                        src={img}
                        alt={`Person ${index + 1}`}
                        fill
                        className="object-cover"
                    />
                </div>
            ))}

            {/* Floating Dots - ALWAYS on the RIGHT side of the video */}
            {floatingDotsRight.map((dot, index) => (
                <div
                    key={index}
                    className={`absolute ${dot.position} ${dot.size} rounded-full z-5`}
                    style={{ backgroundColor: dot.color }}
                />
            ))}
        </div>
    );
};

// Service Section Component
const ServiceSection: React.FC<{ service: ServiceItem; index: number }> = ({ service, index }) => {
    const isImageRight = service.layout === 'right';

    return (
        <div className={`flex flex-col ${isImageRight ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 sm:gap-10 md:gap-12 lg:gap-16 xl:gap-20`}>
            {/* Text Content */}
            <div className={`flex-1 text-center ${isImageRight ? 'lg:text-left' : 'lg:text-right'}`}>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#000000] mb-3 sm:mb-4">
                    {service.title}
                </h3>
                <p className="text-sm sm:text-base text-[#5C5C5C] leading-normal font-medium max-w-md mx-auto lg:mx-0">
                    {service.description}
                </p>
            </div>

            {/* Circular Video */}
            <div className="flex-1 relative py-1 sm:py-2">
                <CircularVideo
                    videoSrc={service.videoSrc}
                    posterSrc={service.posterSrc}
                    floatingImages={service.floatingImages}
                    layout={service.layout}
                />
            </div>
        </div>
    );
};

const WhatWeDo: React.FC<WhatWeDoProps> = ({
    title = 'What We Do?',
    services = defaultServices,
}) => {
    return (
        <section className="w-full py-6 sm:py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden" style={{ fontFamily: "var(--font-poppins)" }}>
            <div className="max-w-5xl mx-auto">
                {/* Section Title */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-center text-[#1CB3C2] mb-10 sm:mb-12 md:mb-16 lg:mb-20">
                    {title}
                </h2>

                {/* Services */}
                <div className="space-y-0">
                    {services.map((service, index) => (
                        <ServiceSection key={service.id} service={service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhatWeDo;