import React from 'react';
import Image from 'next/image';

const Awards = ({ awardsData, colors, fontFamily }) => {
    const awards = awardsData.data;

    const extractLink = (html) => {
        if (!html) return null;
        const hrefMatch = html.match(/href\s*=\s*["']([^"']+)["']/);
        if (hrefMatch) return hrefMatch[1];
        const urlMatch = html.match(/https?:\/\/[^\s<>"']+/);
        return urlMatch ? urlMatch[0] : null;
    };

    const descriptionLink = extractLink(awardsData.description);

    return (
        <section>
            <div className="w-full py-8 sm:py-10 lg:py-12" style={{ backgroundColor: colors.sixthColor }}>
                {/* Header Section */}
                <div className="text-center mb-6 lg:mb-10">
                    <h2
                        className="text-3xl sm:text-3xl md:text-4xl lg:text-[50px] font-bold mb-3"
                        style={{
                            fontFamily: 'Alumni Sans SC',
                            color: colors.primaryColor,
                        }}
                        dangerouslySetInnerHTML={{ __html: awardsData.groupHeading }}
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

                {/* Awards Cards Grid */}
                <div className="w-full max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 px-4 sm:px-8 lg:px-8">
                    {awards.map((award, index) => {
                        const hasOrganization = award.organization && award.organization.trim() !== '';
                        const hasCategory = award.categorie && award.categorie.trim() !== '';

                        if (!hasOrganization && !hasCategory) return null;

                        return (
                            <div
                                key={index}
                                className="transition-all duration-300 ease-in-out hover:scale-[1.02]"
                            >
                                <div
                                    className="overflow-hidden shadow-lg h-full flex flex-col"
                                    style={{
                                        // border: `3px solid ${colors.sixthColor}E6`,
                                        borderRadius: '4px',
                                    }}
                                >
                                    {hasOrganization && (
                                        <div
                                            className="px-3 py-4 sm:py-5 flex items-center justify-center text-center"
                                            style={{
                                                backgroundColor: `${colors.tertiaryColor}`,
                                                minHeight: '60px',
                                            }}
                                        >
                                            <p
                                                className="font-semibold text-base sm:text-lg leading-tight tracking-wide"
                                                style={{
                                                    color: colors.sixthColor,
                                                    fontFamily: fontFamily?.font || 'inherit',
                                                }}
                                                dangerouslySetInnerHTML={{ __html: award.organization }}
                                            />
                                        </div>
                                    )}

                                    {hasCategory && (
                                        <div
                                            className="px-3 py-4 sm:py-5 flex items-center justify-center text-center flex-1"
                                            style={{
                                                // backgroundColor: `${colors.tertiaryColor}E6`,
                                                backgroundColor: 'transparent',
                                                minHeight: '70px',
                                                 border: `3px solid ${colors.tertiaryColor}`,
                                            }}
                                        >
                                            <p
                                                className="font-semibold text-sm sm:text-base leading-tight tracking-wide"
                                                style={{
                                                    color: colors.tertiaryColor,
                                                    fontFamily: fontFamily?.font || 'inherit',
                                                   
                                                }}
                                                dangerouslySetInnerHTML={{ __html: award.categorie }}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* CTA Button - Only shows when description contains a link */}
                {descriptionLink && (
                    <div className="flex justify-center mt-8 sm:mt-10 lg:mt-12 px-4">
                        <a
                            href={descriptionLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-4 sm:px-6 py-2 sm:py-2.5 font-semiboldtext-sm
            sm:text-base tracking-tight rounded-xl transition-all duration-300 ease-in-out hover:scale-105 hover:opacity-90"
                            style={{
                                backgroundColor: colors.tertiaryColor,
                                color: colors.sixthColor,
                                fontFamily: fontFamily?.font || 'inherit',
                                borderRadius: '50px',
                            }}
                        >
                            EXPLORE MORE CATEGORIES
                        </a>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Awards;