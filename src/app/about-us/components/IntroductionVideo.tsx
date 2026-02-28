'use client';

import React from 'react';

interface IntroductionVideoProps {
    videoEmbedUrl?: string;
    title?: string;
    subtitle?: string;
}

const VOH_VIDEO_EMBED_URL =
    'https://voiceofhealthcare-my.sharepoint.com/personal/digital_vohnetwork_com/_layouts/15/embed.aspx?UniqueId=3266597b-522a-43f8-9da8-6fdc2cc7e24d&embed=%7B%22ust%22%3Atrue%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create';

const IntroductionVideo: React.FC<IntroductionVideoProps> = ({
    videoEmbedUrl = VOH_VIDEO_EMBED_URL,
    title = 'Introduction Video',
    subtitle = 'Watch the video to know about us visually as well as verbally.',
}) => {
    return (
        <section
            className="w-full py-4 sm:py-8 md:py-12 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white"
            style={{ fontFamily: 'var(--font-poppins)' }}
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
                <div className="relative w-full aspect-video bg-black rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
                    <iframe
                        src={videoEmbedUrl}
                        className="absolute inset-0 w-full h-full"
                        frameBorder={0}
                        scrolling="no"
                        allowFullScreen
                        title={title}
                    />
                </div>
            </div>
        </section>
    );
};

export default IntroductionVideo;
