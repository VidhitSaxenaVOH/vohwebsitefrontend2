import Image from 'next/image';
import React from 'react';

const Miscellaneous = ({ miscellaneous, colors, fontFamily }) => {
    // console.log("miscellaneous data: ", miscellaneous);

    // Function to handle image click
    const handleImageClick = (imageUrl) => {
        if (imageUrl && imageUrl.trim() !== '') {
            // Open URL in new tab/window
            window.open(imageUrl, '_blank', 'noopener,noreferrer');
        }
        // If no URL is provided, do nothing (no click action)
    };

    return (
        <>
            <section className=" self-stretch flex flex-row items-start justify-center pt-0 pb-[20px] box-border max-w-full text-justify text-17xl font-noto-sans lg:pb-[10px] lg:box-border m-auto" style={{backgroundColor: `${colors.tertiaryColor}`}}>
                <div className="w-full flex flex-col items-center justify-center gap-[20px] max-w-full  mt-0 ">
                    {/* ******************* */}
                    {miscellaneous.groupHeading && (
                        <div className="relative w-full flex justify-center items-center py-8 sm:py-10 lg:py-12 bg-transparent">
                            <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                                {/* Left sidebar element */}
                                <div
                                    className="w-1.5 sm:w-2 md:w-1.5 lg:w-2 h-6 sm:h-6 md:h-8 lg:h-11 xl:h-11 flex-shrink-0 rounded-lg"
                                    style={{ backgroundColor: colors.secondaryColor }}
                                />

                                <h1
                                    className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-wide"
                                    style={{
                                        fontFamily: "Cinzel",
                                        color: colors.fourthColor
                                    }}
                                    dangerouslySetInnerHTML={{ __html: miscellaneous.groupHeading }}
                                />
                            </div>
                        </div>
                    )}
                    {/* ******************* */}
                    {/* {miscellaneous.description && (
                        <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-start justify-center py-0 px-4 box-border max-w-full m-auto">
                            <p
                                className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
                                dangerouslySetInnerHTML={{
                                    __html: `${miscellaneous.description}`,
                                }}
                            />
                        </div>
                    )} */}
                    
                    {/* Conditionally clickable image */}
                    {miscellaneous.image && (
                        <div className=" w-[95%] lg:w-[80%]">
                            <Image
                                width={1000}
                                height={1000}
                                className={`w-full ${miscellaneous.imageUrl && miscellaneous.imageUrl.trim() !== '' ? 'cursor-pointer hover:opacity-100 transition-opacity' : ''}`}
                                loading="lazy"
                                alt="Picture of the author"
                                src={miscellaneous.image}
                                onClick={() => handleImageClick(miscellaneous.imageUrl)}
                                title={miscellaneous.imageUrl && miscellaneous.imageUrl.trim() !== '' ? 'Click to open link' : ''}
                            />
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

export default Miscellaneous;