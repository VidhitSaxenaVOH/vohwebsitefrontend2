import React, { useState, useEffect } from 'react';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import CloseIcon from '@mui/icons-material/Close';
import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';
import Image from 'next/image';

function ImageViewer({ image, data, onClose, fontFamily }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        const initialIndex = data.findIndex((item) => item.image === image);
        setCurrentIndex(initialIndex >= 0 ? initialIndex : 0);
    }, [image, data]);

    const handlePrevClick = () => {
        const newIndex = currentIndex > 0 ? currentIndex - 1 : data.length - 1;
        setCurrentIndex(newIndex);
        setIsLoading(true);
        setImageError(false);
    };

    const handleNextClick = () => {
        const newIndex = currentIndex < data.length - 1 ? currentIndex + 1 : 0;
        setCurrentIndex(newIndex);
        setIsLoading(true);
        setImageError(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'ArrowLeft') handlePrevClick();
        if (e.key === 'ArrowRight') handleNextClick();
        if (e.key === 'Escape' && onClose) onClose();
    };

    const handleImageLoad = () => {
        setIsLoading(false);
    };

    const handleImageError = () => {
        setIsLoading(false);
        setImageError(true);
    };

    useEffect(() => {
        document.addEventListener('keydown', handleKeyPress);
        return () => document.removeEventListener('keydown', handleKeyPress);
    }, [currentIndex]);

    const currentItem = data[currentIndex];

    if (!currentItem) return null;

    return (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-95 flex items-center justify-center">
            {/* Header with controls */}
            <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/50 to-transparent p-4">
                <div className="flex items-center justify-between max-w-7xl mx-auto">
                    <div className="flex items-center space-x-4">
                        <div className="text-white/80 text-sm font-medium">
                            {currentIndex + 1} / {data.length}
                        </div>
                        {currentItem.fileType === 'video' && (
                            <div className="flex items-center space-x-1 text-white/80 text-sm">
                                <PlayArrowIcon className="w-4 h-4" />
                                <span>Video</span>
                            </div>
                        )}
                    </div>
                    
                    {onClose && (
                        <button
                            onClick={onClose}
                            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-200"
                            aria-label="Close viewer"
                        >
                            <CloseIcon className="w-6 h-6" />
                        </button>
                    )}
                </div>
            </div>

            {/* Main content area */}
            <div className="relative w-full h-full flex items-center justify-center px-4 py-16">
                {/* Loading indicator */}
                {isLoading && currentItem.fileType === 'image' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    </div>
                )}

                {/* Content */}
                <div className="relative w-full h-full max-w-6xl max-h-full flex items-center justify-center">
                    {currentItem.fileType === 'image' ? (
                        <div className="relative w-full h-full flex items-center justify-center">
                            {!imageError ? (
                                <Image
                                    width={1000}
                                    height={1000}
                                    quality={100}
                                    className="max-w-full max-h-full object-contain cursor-pointer transition-opacity duration-300 hover:opacity-90"
                                    src={currentItem.image}
                                    alt={currentItem.title || `Image ${currentIndex + 1}`}
                                    onLoad={handleImageLoad}
                                    onError={handleImageError}
                                    onClick={() => currentItem.eventLink && window.open(currentItem.eventLink, '_blank')}
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center text-white/60 p-8">
                                    <div className="w-16 h-16 mb-4 rounded-full bg-white/10 flex items-center justify-center">
                                        <span className="text-2xl">⚠</span>
                                    </div>
                                    <p className="text-lg mb-2">Image failed to load</p>
                                    <p className="text-sm text-white/40">Please try again or contact support</p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="relative w-full h-full max-w-4xl flex items-center justify-center">
                            <div className="w-full aspect-video rounded-lg overflow-hidden shadow-2xl">
                                <LiteYouTubeEmbed
                                    id={currentItem.videoUrl.split('v=')[1]}
                                    title={currentItem.title || "YouTube video player"}
                                    adNetwork={false}
                                    params="autoplay=1&controls=1&showinfo=0&modestbranding=1&loop=1&fs=1&iv_load_policy=3&enablejsapi=1&mute=0"
                                    aspectRatio="16 / 9"
                                    quality="hd1080"
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Navigation buttons */}
                {data.length > 1 && (
                    <>
                        <button
                            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/50"
                            onClick={handlePrevClick}
                            aria-label="Previous image"
                        >
                            <ArrowBackIosIcon className="w-6 h-6" />
                        </button>
                        <button
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/50"
                            onClick={handleNextClick}
                            aria-label="Next image"
                        >
                            <ArrowForwardIosIcon className="w-6 h-6" />
                        </button>
                    </>
                )}
            </div>

            {/* Bottom indicator dots */}
            {data.length > 1 && data.length <= 10 && (
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
                    {data.map((_, index) => (
                        <button
                            key={index}
                            className={`w-2 h-2 rounded-full transition-all duration-200 ${
                                index === currentIndex 
                                    ? 'bg-white w-6' 
                                    : 'bg-white/40 hover:bg-white/60'
                            }`}
                            onClick={() => setCurrentIndex(index)}
                            aria-label={`Go to item ${index + 1}`}
                        />
                    ))}
                </div>
            )}

            {/* Bottom info bar */}
            {(currentItem.title || currentItem.description) && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6 pt-12">
                    <div className="max-w-4xl mx-auto text-center text-white">
                        {currentItem.title && (
                            <h3 className="text-lg font-semibold mb-2">{currentItem.title}</h3>
                        )}
                        {currentItem.description && (
                            <p className="text-sm text-white/80 max-w-2xl mx-auto">{currentItem.description}</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default ImageViewer;