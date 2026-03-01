import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import getYouTubeID from 'get-youtube-id';
import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

const Register = ({ registerData, colors, fontFamily }) => {
    // if (process.env.NODE_ENV === 'development') {
    //     console.log(new Date(registerData.endDate) - new Date(Date.now()));
    // }
    const handleScroll = (sectionId, offset) => {
        const section = document.getElementById(sectionId);
        const scrollPosition = section.offsetTop - offset; // Adjust the offset value

        window.scrollTo({
            top: scrollPosition,
            behavior: 'smooth',
        });
    };
    console.log("Register data: ", registerData)
    const registerHandleScroll = () => handleScroll('registration', 70);
    // const overviewHandleScroll = () => handleScroll('overview', 50);
    return (
        <section className="max-w-full relative">
            {/* Banner Image */}
            {/* Conditional rendering of YouTube video or Banner Image */}
            {registerData.eventBannerFileType === 'streaming' ? (
                <div className="relative w-full h-full">
                    <LiteYouTubeEmbed id={getYouTubeID(registerData?.streamingUrl)} params="autoplay=1&controls=1" />
                </div>
            ) : (
                <Image
                    className="w-full h-auto object-cover"
                    loading="lazy"
                    quality={100}
                    width={1000}
                    height={1000}
                    alt=""
                    src={registerData.eventBannerImage}
                />
            )}
            {/* <div className="absolute bottom-8 left-0 right-0 mx-auto flex items-center justify-center">
                {registerData.registerNowText && new Date(registerData.endDate) - new Date(Date.now()) > 0 && (
                    // console.log("Date Time Diff", Date(registerData.endDate) - Date.now()),
                    <button
                        onClick={registerHandleScroll}
                        className={`text-lg py-2 px-4 hover:shadow-md rounded-md text-black hover:text-white transition duration-300`}
                        style={{
                            background: `linear-gradient( ${colors.tertiaryColor}, ${colors.tertiaryColor})`,
                            width: 'fit-content',
                            height: 'fit-content',
                            fontFamily: `${fontFamily.font}`,
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`;
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = `linear-gradient(${colors.tertiaryColor}, ${colors.tertiaryColor})`;
                        }}
                        dangerouslySetInnerHTML={{ __html: `${registerData.registerNowText}` }}
                    />
                )}

                <Link href={registerData.previousEditionLink} target="_blank">
                    {registerData.previousEditionText && (
                        <button
                            // onClick={overviewHandleScroll}

                            className={`ml-4 text-lg py-2 px-4 hover:shadow-md rounded-md text-black hover:text-white transition duration-300`}
                            style={{
                                background: `linear-gradient(180deg, ${colors.tertiaryColor}, ${colors.tertiaryColor})`,
                                width: 'fit-content',
                                height: 'fit-content',
                                fontFamily: `${fontFamily.font}`,
                            }}
                            onMouseEnter={(e) =>
                                (e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`)
                            }
                            onMouseLeave={(e) =>
                                (e.target.style.background = `linear-gradient(${colors.tertiaryColor}, ${colors.tertiaryColor})`)
                            }
                            dangerouslySetInnerHTML={{ __html: `${registerData.previousEditionText}` }}
                        />
                        //     {/* {registerData.previousEditionText}
                        // </button> *
                    )}
                </Link>
            </div> */}
            <div className="absolute bottom-6 left-0 right-0 mx-auto px-2 sm:px-0 flex items-center justify-center gap-2 sm:gap-4">
                {registerData.registerNowText && new Date(registerData.endDate) - new Date(Date.now()) > 0 && (
                    <button
                        onClick={registerHandleScroll}
                        className={`text-xs sm:text-sm md:text-base py-1 px-3 sm:py-2 sm:px-4 hover:shadow-md rounded-md text-black hover:text-white transition duration-300`}
                        style={{
                            background: `linear-gradient(${colors.tertiaryColor}, ${colors.tertiaryColor})`,
                            height: 'fit-content',
                            fontFamily: `${fontFamily.font}`,
                            whiteSpace: 'nowrap',
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`;
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = `linear-gradient(${colors.tertiaryColor}, ${colors.tertiaryColor})`;
                        }}
                        dangerouslySetInnerHTML={{ __html: `${registerData.registerNowText}` }}
                    />
                )}

                <Link href={registerData.previousEditionLink} target="_blank">
                    {registerData.previousEditionText && (
                        <button
                            className={`text-xs sm:text-sm md:text-base py-1 px-3 sm:py-2 sm:px-4 hover:shadow-md rounded-md text-black hover:text-white transition duration-300`}
                            style={{
                                background: `linear-gradient(180deg, ${colors.tertiaryColor}, ${colors.tertiaryColor})`,
                                height: 'fit-content',
                                fontFamily: `${fontFamily.font}`,
                                whiteSpace: 'nowrap',
                            }}
                            onMouseEnter={(e) =>
                                (e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`)
                            }
                            onMouseLeave={(e) =>
                                (e.target.style.background = `linear-gradient(${colors.tertiaryColor}, ${colors.tertiaryColor})`)
                            }
                            dangerouslySetInnerHTML={{ __html: `${registerData.previousEditionText}` }}
                        />
                    )}
                </Link>
            </div>
        </section>
    );
};

export default Register;


// import React from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import getYouTubeID from 'get-youtube-id';
// import LiteYouTubeEmbed from 'react-lite-youtube-embed';
// import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

// const Register = ({ registerData, colors, fontFamily }) => {
//     const handleScroll = (sectionId, offset) => {
//         const section = document.getElementById(sectionId);
//         const scrollPosition = section.offsetTop - offset;

//         window.scrollTo({
//             top: scrollPosition,
//             behavior: 'smooth',
//         });
//     };
    
//     console.log("Register data: ", registerData)
//     const registerHandleScroll = () => handleScroll('registration', 70);

//     return (
//         <section className="max-w-full relative">
//             {/* Banner Image/Video */}
//             {registerData.eventBannerFileType === 'streaming' ? (
//                 // YouTube streaming video
//                 <div className="relative w-full h-full">
//                     <LiteYouTubeEmbed id={getYouTubeID(registerData?.streamingUrl)} params="autoplay=1&controls=1" />
//                 </div>
//             ) : registerData.eventBannerFileType === 'video' ? (
//                 // Direct video file (MP4 from S3 bucket)
//                 <video
//                     className="w-full h-auto object-cover"
//                     autoPlay
//                     muted
//                     loop
//                 >
//                     <source src={registerData.eventBannerImage} type="video/mp4" />
//                     Your browser does not support the video tag.
//                 </video>
//             ) : (
//                 // Image fallback
//                 <Image
//                     className="w-full h-auto object-cover"
//                     loading="lazy"
//                     quality={100}
//                     width={1000}
//                     height={1000}
//                     alt=""
//                     src={registerData.eventBannerImage}
//                 />
//             )}

//             <div className="absolute bottom-10 left-0 right-0 mx-auto px-2 sm:px-0 flex items-center justify-center gap-4 md:gap-6">
//                 {registerData.registerNowText && new Date(registerData.endDate) - new Date(Date.now()) > 0 && (
//                     <button
//                         onClick={registerHandleScroll}
//                         className="px-5 py-3 md:px-6 md:py-3 text-black font-medium rounded-full shadow-md hover:bg-transparent transition-all text-sm md:text-base"
//                         style={{
//                             backgroundColor: colors.tertiaryColor,
//                             fontFamily: `${fontFamily.font}`,
//                             color: 'black',
//                         }}
//                         onMouseEnter={(e) => {
//                             e.target.style.backgroundColor = 'transparent';
//                             e.target.style.color = colors.tertiaryColor;
//                             e.target.style.border = `1px solid ${colors.tertiaryColor}`;
//                         }}
//                         onMouseLeave={(e) => {
//                             e.target.style.backgroundColor = colors.tertiaryColor;
//                             e.target.style.color = 'black';
//                             e.target.style.border = 'none';
//                         }}
//                         dangerouslySetInnerHTML={{ __html: `${registerData.registerNowText}` }}
//                     />
//                 )}

//                 <Link href={registerData.previousEditionLink} target="_blank">
//                     {registerData.previousEditionText && (
//                         <button
//                             className="px-5 py-3 md:px-6 md:py-3 bg-transparent font-medium rounded-full shadow-md transition-all text-sm md:text-base"
//                             style={{
//                                 border: `1px solid ${colors.tertiaryColor}`,
//                                 color: colors.tertiaryColor,
//                                 fontFamily: `${fontFamily.font}`,
//                             }}
//                             onMouseEnter={(e) => {
//                                 e.target.style.backgroundColor = colors.tertiaryColor;
//                                 e.target.style.color = 'black';
//                             }}
//                             onMouseLeave={(e) => {
//                                 e.target.style.backgroundColor = 'transparent';
//                                 e.target.style.color = colors.tertiaryColor;
//                             }}
//                             dangerouslySetInnerHTML={{ __html: `${registerData.previousEditionText}` }}
//                         />
//                     )}
//                 </Link>
//             </div>
//         </section>
//     );
// };

// export default Register;

// import React from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import getYouTubeID from 'get-youtube-id';
// import LiteYouTubeEmbed from 'react-lite-youtube-embed';
// import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

// const Register = ({ registerData, colors, fontFamily }) => {
//     const handleScroll = (sectionId, offset) => {
//         const section = document.getElementById(sectionId);
//         const scrollPosition = section.offsetTop - offset;

//         window.scrollTo({
//             top: scrollPosition,
//             behavior: 'smooth',
//         });
//     };

//     const registerHandleScroll = () => handleScroll('registration', 70);
//     console.log("Register data: ", registerData)
//     // Function to render overlay content (GIF or Image)
//     const renderOverlay = () => {
//         if (!registerData.eventFileImage) return null;

//         if (registerData.eventFileType === 'gif') {
//             return (
//                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//                     <Image
//                         className="max-w-full max-h-full object-contain"
//                         loading="lazy"
//                         quality={100}
//                         width={800}
//                         height={600}
//                         alt="Event overlay GIF"
//                         src={registerData.eventFileImage}
//                         unoptimized={true} // Important for GIFs to maintain animation
//                     />
//                 </div>
//             );
//         } else if (registerData.eventFileType === 'image') {
//             return (
//                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//                     <Image
//                         className="max-w-full max-h-full object-contain"
//                         loading="lazy"
//                         quality={100}
//                         width={800}
//                         height={600}
//                         alt="Event overlay image"
//                         src={registerData.eventFileImage}
//                     />
//                 </div>
//             );
//         } else if (registerData.eventFileType === 'video') {
//             return (
//                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//                     <video
//                         className="max-w-full max-h-full object-contain"
//                         autoPlay
//                         muted
//                         loop
//                         playsInline
//                     >
//                         <source src={registerData.eventFileImage} type="video/mp4" />
//                         Your browser does not support the video tag.
//                     </video>
//                 </div>
//             );
//         }
//         return null;
//     };

//     return (
//         <section className="max-w-full relative">
//             {/* Main Banner Container */}
//             <div className="relative w-full h-auto">
//                 {/* Base Layer - Banner Image or YouTube Video */}
//                 {registerData.eventBannerFileType === 'streaming' ? (
//                     <div className="relative w-full h-full">
//                         <LiteYouTubeEmbed 
//                             id={getYouTubeID(registerData?.streamingUrl)} 
//                             params="autoplay=1&controls=1" 
//                         />
//                     </div>
//                 ) : (
//                     <Image
//                         className="w-full h-auto object-cover"
//                         loading="lazy"
//                         quality={100}
//                         width={1000}
//                         height={1000}
//                         alt="Event banner"
//                         src={registerData.eventBannerImage}
//                     />
//                 )}

//                 {/* Overlay Layer - GIF/Image/Video */}
//                 {renderOverlay()}

//                 {/* Buttons Layer - Always on top */}
//                 <div className="absolute bottom-6 left-0 right-0 mx-auto px-2 sm:px-0 flex items-center justify-center gap-2 sm:gap-4 z-10">
//                     {registerData.registerNowText && new Date(registerData.endDate) - new Date(Date.now()) > 0 && (
//                         <button
//                             onClick={registerHandleScroll}
//                             className={`text-xs sm:text-sm md:text-base py-1 px-3 sm:py-2 sm:px-4 hover:shadow-md rounded-md text-black hover:text-white transition duration-300 pointer-events-auto`}
//                             style={{
//                                 background: `linear-gradient(${colors.tertiaryColor}, ${colors.tertiaryColor})`,
//                                 height: 'fit-content',
//                                 fontFamily: `${fontFamily.font}`,
//                                 whiteSpace: 'nowrap',
//                             }}
//                             onMouseEnter={(e) => {
//                                 e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`;
//                             }}
//                             onMouseLeave={(e) => {
//                                 e.target.style.background = `linear-gradient(${colors.tertiaryColor}, ${colors.tertiaryColor})`;
//                             }}
//                             dangerouslySetInnerHTML={{ __html: `${registerData.registerNowText}` }}
//                         />
//                     )}

//                     <Link href={registerData.previousEditionLink} target="_blank">
//                         {registerData.previousEditionText && (
//                             <button
//                                 className={`text-xs sm:text-sm md:text-base py-1 px-3 sm:py-2 sm:px-4 hover:shadow-md rounded-md text-black hover:text-white transition duration-300 pointer-events-auto`}
//                                 style={{
//                                     background: `linear-gradient(180deg, ${colors.tertiaryColor}, ${colors.tertiaryColor})`,
//                                     height: 'fit-content',
//                                     fontFamily: `${fontFamily.font}`,
//                                     whiteSpace: 'nowrap',
//                                 }}
//                                 onMouseEnter={(e) =>
//                                     (e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`)
//                                 }
//                                 onMouseLeave={(e) =>
//                                     (e.target.style.background = `linear-gradient(${colors.tertiaryColor}, ${colors.tertiaryColor})`)
//                                 }
//                                 dangerouslySetInnerHTML={{ __html: `${registerData.previousEditionText}` }}
//                             />
//                         )}
//                     </Link>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Register;