import Image from 'next/image';
import React from 'react';

const Miscellaneous = ({ miscellaneous, colors, fontFamily }) => {
    // Function to handle button click to open URL
    const handleOpenLink = (imageUrl) => {
        if (imageUrl && imageUrl.trim() !== '') {
            // Open URL in new tab/window
            window.open(imageUrl, '_blank', 'noopener,noreferrer');
        }
    };
    const handleImageClick = (imageUrl) => {
        if (imageUrl && imageUrl.trim() !== '') {
            // Open URL in new tab/window
            window.open(imageUrl, '_blank', 'noopener,noreferrer');
        }
        // If no URL is provided, do nothing (no click action)
    };
    // console.log("Misccccc: ", miscellaneous)
    return (
        <>
            <section className="w-full py-8 sm:py-10 lg:py-12" style={{ backgroundColor: `${colors.sixthColor}` }}>
                <div className="w-full flex flex-col items-center justify-center gap-[20px] max-w-full mt-0">
                    {/* Header Section */}
                    {miscellaneous.groupHeading && (
                        <div className="text-center mb-6 lg:mb-6">
                            <h2
                                className="
                                                   text-3xl
                                                   sm:text-3xl
                                                   md:text-4xl
                                                   lg:text-[50px]
                                                   font-bold
                                                   mb-3
                                               "
                                style={{
                                    fontFamily: "Alumni Sans SC",
                                    color: colors.primaryColor,
                                }}
                                dangerouslySetInnerHTML={{ __html: miscellaneous.groupHeading }}
                            />

                            {/* Divider */}
                            <div className="flex justify-center">
                                <Image
                                    src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1770703752444%3A0.013417219728037999.png"
                                    alt="Title Divider"
                                    width={330}
                                    height={12}
                                    className="object-contain w-[200px] lg:w-[330px]"
                                />
                            </div>
                        </div>
                    )}

                      {miscellaneous.description && (
            <div className="max-w-3xl mx-auto mb-6">
              <p
                className="text-center text-sm sm:text-base md:text-lg font-semibold"
                style={{ color: colors.fifthColor }}
                dangerouslySetInnerHTML={{ __html: miscellaneous.description }}
              />
            </div>
          )}

                    {/* Image Section with See More Button */}
                    {miscellaneous.image && (
                        <div className="w-[80%] mb-0 flex flex-col items-center">
                            {/* <Image
                                width={1000}
                                height={1000}
                                className="w-full"
                                loading="lazy"
                                alt="Picture of the author"
                                src={miscellaneous.image}
                            /> */}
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

                            {/* See More Button - Only rendered when imageUrl exists */}
                            {/* {miscellaneous.imageUrl && miscellaneous.imageUrl.trim() !== '' && (
                                <button
                                    onClick={() => handleOpenLink(miscellaneous.imageUrl)}
                                    className="px-[4px] py-[2px] sm:px-[6px] sm:py[4px] md:px-[8px] md:py-[6px] lg:px-6 lg:py-2 bg-transparent font-medium rounded-full shadow-md transition-all text-[16px] md:text-[18px] lg:text-base"
                                    style={{
                                        border: `1px solid ${colors.fourthColor}`,
                                        color: colors.fourthColor,
                                        fontFamily: `${fontFamily.font}`,
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.backgroundColor = colors.fourthColor;
                                        e.target.style.color = 'black';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.backgroundColor = 'transparent';
                                        e.target.style.color = colors.fourthColor;
                                    }}
                                    dangerouslySetInnerHTML={{ __html: miscellaneous.description }}
                                >
                                </button>
                            )} */}
                        </div>
                    )}
                </div>

            </section>
        </>
    );
};

export default Miscellaneous;