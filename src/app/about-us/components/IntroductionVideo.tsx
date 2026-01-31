'use client';

import React, { useState, useRef } from 'react';
import { FaPlay, FaPause, FaExpand, FaVolumeMute, FaVolumeUp } from 'react-icons/fa';

interface IntroductionVideoProps {
    videoSrc?: string;
    posterSrc?: string;
    title?: string;
    subtitle?: string;
}

const IntroductionVideo: React.FC<IntroductionVideoProps> = ({
    videoSrc = '/intro-video.mp4',
    posterSrc = '/video-thumbnail.jpg',
    title = 'Introduction Video',
    subtitle = 'Watch the video to know about us Visually as well as verbally.',
}) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [showControls, setShowControls] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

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

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const handleFullscreen = () => {
        if (containerRef.current) {
            if (document.fullscreenElement) {
                document.exitFullscreen();
            } else {
                containerRef.current.requestFullscreen();
            }
        }
    };

    const handleVideoEnd = () => {
        setIsPlaying(false);
        setShowControls(true);
    };

    const handleMouseEnter = () => {
        setShowControls(true);
    };

    const handleMouseLeave = () => {
        if (isPlaying) {
            setShowControls(false);
        }
    };

    return (
        <section className="w-full py-4 sm:py-8 md:py-12 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white" style={{ fontFamily: "var(--font-poppins)" }}
>
            <div className="max-w-4xl mx-auto">
                {/* Title */}
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center text-[#02AABB] mb-2 sm:mb-3 md:mb-4">
                    {title}
                </h2>

                {/* Subtitle */}
                <p className="text-xs sm:text-sm md:text-base text-[#5C5C5C] font-medium text-center mb-6 sm:mb-8 md:mb-10 max-w-xl mx-auto px-4">
                    {subtitle}
                </p>

                {/* Video Container */}
                <div
                    ref={containerRef}
                    className="relative w-full aspect-video bg-black rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl group"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    {/* Video Element */}
                    <video
                        ref={videoRef}
                        className="w-full h-full object-cover"
                        poster={posterSrc}
                        onEnded={handleVideoEnd}
                        onClick={togglePlay}
                        playsInline
                    >
                        <source src={videoSrc} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>

                    {/* Play Button Overlay (shown when not playing) */}
                    {!isPlaying && (
                        <div
                            className="absolute inset-0 flex items-center justify-center cursor-pointer bg-black/30 transition-opacity duration-300"
                            onClick={togglePlay}
                        >
                            <button
                                className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 
                                    bg-white/90 hover:bg-white rounded-full flex items-center justify-center 
                                    shadow-2xl transform hover:scale-110 transition-all duration-300"
                                aria-label="Play video"
                            >
                                <FaPlay className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-[#1CB3C2] ml-1" />
                            </button>
                        </div>
                    )}

                    {/* Video Controls (shown on hover when playing) */}
                    <div
                        className={`absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-5 
                            bg-gradient-to-t from-black/80 via-black/40 to-transparent
                            transition-opacity duration-300 ${showControls || !isPlaying ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        <div className="flex items-center justify-between gap-3 sm:gap-4">
                            {/* Play/Pause Button */}
                            <button
                                onClick={togglePlay}
                                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 
                                    bg-white/20 hover:bg-white/30 rounded-full 
                                    flex items-center justify-center transition-colors"
                                aria-label={isPlaying ? 'Pause' : 'Play'}
                            >
                                {isPlaying ? (
                                    <FaPause className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white" />
                                ) : (
                                    <FaPlay className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white ml-0.5" />
                                )}
                            </button>

                            {/* Right Controls */}
                            <div className="flex items-center gap-2 sm:gap-3">
                                {/* Mute/Unmute Button */}
                                <button
                                    onClick={toggleMute}
                                    className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 
                                        bg-white/20 hover:bg-white/30 rounded-full 
                                        flex items-center justify-center transition-colors"
                                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                                >
                                    {isMuted ? (
                                        <FaVolumeMute className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white" />
                                    ) : (
                                        <FaVolumeUp className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white" />
                                    )}
                                </button>

                                {/* Fullscreen Button */}
                                <button
                                    onClick={handleFullscreen}
                                    className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 
                                        bg-white/20 hover:bg-white/30 rounded-full 
                                        flex items-center justify-center transition-colors"
                                    aria-label="Fullscreen"
                                >
                                    <FaExpand className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IntroductionVideo;