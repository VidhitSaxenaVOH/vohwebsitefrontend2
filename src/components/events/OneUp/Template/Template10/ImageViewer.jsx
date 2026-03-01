import React, { useState, useEffect } from 'react';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
// import Link from 'next/link';
import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';
import Image from 'next/image';

function ImageViewer({ image, data }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const initialIndex = data.findIndex((item) => item.image === image);
        // (item) => item.image === image
        setCurrentIndex(initialIndex >= 0 ? initialIndex : 0);
    }, [image, data]);

    const handlePrevClick = () => {
        const newIndex = currentIndex > 0 ? currentIndex - 1 : data.length - 1;
        setCurrentIndex(newIndex);
    };

    const handleNextClick = () => {
        const newIndex = currentIndex < data.length - 1 ? currentIndex + 1 : 0;
        setCurrentIndex(newIndex);
    };

    const currentItem = data[currentIndex];

    return (
        <div className="relative h-full overflow-hidden ">
            <div className="lg:mt-0 md:mt-80 ">
                {currentItem.fileType === 'image' ? (
                    <Image
                        width={1000}
                        height={1000}
                        quality={100}
                        className="w-full h-full object-contain px-10 sm:px-15 md:px-20 cursor-pointer"
                        src={currentItem.image}
                        alt=""
                        onClick={() => window.open(currentItem.eventLink, '_blank')}
                    />
                ) : (
                    <div className="relative w-full h-full px-10 sm:px-15 md:px-20">
                        <LiteYouTubeEmbed
                            id={currentItem.videoUrl.split('v=')[1]}
                            title="YouTube video player"
                            adNetwork={false}
                            params="autoplay=1&controls=1&showinfo=0&modestbranding=1&loop=1&fs=1&iv_load_policy=3&enablejsapi=1&origin=https://example.com&widgetid=1&mute=1"
                            aspectRatio={16 / 9}
                            quality="hd1080"
                        />
                    </div>
                )}
            </div>
            <button
                className="absolute top-1/2 right-2 transform -translate-y-1/2 focus:outline-none rounded-full bg-blue-500 p-3 sm:p-4 md:p-5 text-white hover:bg-blue-600"
                onClick={handleNextClick}
            >
                <ArrowForwardIosIcon />
            </button>
            <button
                className="absolute top-1/2 left-2 transform -translate-y-1/2 focus:outline-none rounded-full bg-blue-500 p-3 sm:p-4 md:p-5 text-white hover:bg-blue-600"
                onClick={handlePrevClick}
            >
                <ArrowBackIosIcon />
            </button>
        </div>
    );
}

export default ImageViewer;
