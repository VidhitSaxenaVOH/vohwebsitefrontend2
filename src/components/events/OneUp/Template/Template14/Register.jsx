import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import getYouTubeID from 'get-youtube-id';
import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

const Register = ({ registerData, colors, fontFamily }) => {
    const handleScroll = (sectionId, offset) => {
        const section = document.getElementById(sectionId);
        const scrollPosition = section.offsetTop - offset;

        window.scrollTo({
            top: scrollPosition,
            behavior: 'smooth',
        });
    };
    
    // console.log("Register data: ", registerData);
    const registerHandleScroll = () => handleScroll('registration', 70);

    return (
        <section className="max-w-full relative">
            {/* Banner Image/Video */}
            {registerData.eventFileType === 'streaming' ? (
                // YouTube streaming video
                <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-auto">
                    <LiteYouTubeEmbed id={getYouTubeID(registerData?.streamingUrl)} params="autoplay=1&controls=1" />
                </div>
            ) : registerData.eventFileType === 'video' ? (
                // Direct video file (MP4 from S3 bucket)
                <video
                    className="w-full h-[500px] sm:h-[400px] md:h-screen object-cover"
                    // className="w-full h-[500px] sm:h-[400px] md:h-screen object-cover"
                    autoPlay
                    muted
                    loop
                >
                    <source src={registerData.eventFileImage} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            ) : (
                // Image fallback - uses eventBannerImage when eventFileType is 'image' or eventBannerFileType is 'image'
                <Image
                    className="w-full h-[500px] sm:h-[400px] md:h-screen object-cover"
                    loading="lazy"
                    quality={100}
                    width={1000}
                    height={1000}
                    alt="Event Banner"
                    src={registerData.eventBannerImage}
                />
            )}

            <div className="absolute bottom-6 sm:bottom-10 lg:bottom-10 left-0 right-0 mx-auto px-2 sm:px-0 flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6">
                {registerData.registerNowText && new Date(registerData.endDate) - new Date(Date.now()) > 0 && (
                    <button
                        onClick={registerHandleScroll}
                        className="px-[50px] py-[4px] sm:px-[12px] sm:py[4px] md:px-[12px] md:py-[6px] lg:px-6 lg:py-2 text-black font-medium rounded-full shadow-md hover:bg-transparent transition-all text-[17px] md:text-[19px] lg:text-[21px]"
                        style={{
                            backgroundColor: 'white',
                            fontFamily: `${fontFamily.font}`,
                            color: colors.primaryColor,
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.backgroundColor = 'transparent';
                            e.target.style.color = 'white';
                            e.target.style.border = `1px solid white`;
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.backgroundColor = 'white';
                            e.target.style.color = colors.primaryColor;
                            e.target.style.border = 'none';
                        }}
                        dangerouslySetInnerHTML={{ __html: `${registerData.registerNowText}` }}
                    />
                )}

                <Link href={registerData.previousEditionLink} target="_blank">
                    {registerData.previousEditionText && (
                        <button
                            className="px-[50px] py-[4px] sm:px-[6px] sm:py[4px] md:px-[8px] md:py-[6px] lg:px-6 lg:py-2 bg-transparent font-medium rounded-full shadow-md transition-all text-[17px] md:text-[19px] lg:text-[21px]"
                            style={{
                                border: `1px solid white`,
                                color: 'white',
                                fontFamily: `${fontFamily.font}`,
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.backgroundColor = 'white';
                                e.target.style.color = colors.primaryColor;
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = 'transparent';
                                e.target.style.color = 'white';
                            }}
                            dangerouslySetInnerHTML={{ __html: `${registerData.previousEditionText}` }}
                        />
                    )}
                </Link>
            </div>
        </section>
    );
};

export default Register;