// import React, { useState } from 'react';
// import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
// import CloseIcon from '@mui/icons-material/Close';
// import ImageViewer from './ImageViewer';
// import Image from 'next/image';
// // Removed unused import: import { EventGalleryBreakPoint } from '@/constants/home';
// import getYouTubeID from 'get-youtube-id';
// import LiteYouTubeEmbed from 'react-lite-youtube-embed';
// import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

// const Transition = React.forwardRef(function Transition(props, ref) {
//     return <Slide direction="up" ref={ref} {...props} />;
// });

// const EventGallery = ({ gallery, colors }) => {
//     const data = gallery.data;
//     // console.log(data);

//     const [showSnackBar, setShowSnackBar] = useState(false);
//     const [img, setImg] = useState();

//     const handleImage = (img) => {
//         setImg(img);
//         setShowSnackBar(true);
//     };


//     return (
//         <div>
//             <section className=" self-stretch flex flex-row items-center justify-center pb-16 pr-[21px] pl-5 box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto" aria-label="Event Gallery">
//                 <div className="w-full flex flex-col items-center justify-center gap-[17px] max-w-full center mt-16">
//                     {/* Heading */}
//                     {/* ******************* */}
//                     <div className="self-stretch flex flex-col items-center justify-center box-border gap-[22px] max-w-full md:px-6">
//                         <div className="w-full flex flex-col items-center justify-center md:flex-row md:items-center md:justify-center lg:w-full lg:max-w-full lg:flex-wrap mx-auto">
//                             <div className="flex flex-col items-center justify-center box-border min-w-[175px] max-w-[300px] md:flex-1">
//                                 <div
//                                     className="self-stretch h-px relative box-border border-t-[2px] border-solid"
//                                     style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
//                                 />
//                             </div>
//                             <div className="w-auto max-w-[700px] ">
//                                 <h3
//                                     className="self-stretch relative m-auto text-center w-auto"
//                                     style={{ color: `${colors.primaryColor}` }}
//                                     dangerouslySetInnerHTML={{ __html: `${gallery.groupHeading}` }}
//                                 />
//                             </div>
//                             <div className="flex flex-col items-center justify-center box-border min-w-[170px] max-w-[300px] md:flex-1">
//                                 <div
//                                     className="self-stretch h-px relative box-border border-t-[2px] border-solid"
//                                     style={{ borderColor: `${colors.primaryColor || '#deeppink'}` }}
//                                 />
//                             </div>
//                         </div>
//                     </div>
//                     {/* ******************* */}
//                     <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-center justify-center py-0 px-4 box-border max-w-full m-auto">
//                         <p
//                             className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${gallery.description}`,
//                             }}
//                         />
//                     </div>


//                     {/* <div className="gap-10 max-w-full text-center text-base text-white w-full m-auto"> */}
//                     <div className="flex flex-wrap justify-center w-full mt-6 gap-8">
//                         {data.slice(0, 3).map((item, index1) => (
//                             <div
//                                 key={index1}
//                                 className="relative flex flex-col items-center justify-center overflow-hidden w-[30%] cursor-pointer"
//                             >
//                                 {item.fileType === 'image' ? (
//                                     <Image
//                                         width={1000}
//                                         height={1000}
//                                         className="object-cover w-full h-full"
//                                         loading="lazy"
//                                         alt={`Image ${index1 + 1}`}
//                                         src={item.image}
//                                         onClick={() => handleImage(item.image)}
//                                     />
//                                 ) : (
//                                     <div className="relative w-full h-full">
//                                         {item.fileType === 'video' && (
//                                             <div className="relative w-full h-full">
//                                                 <LiteYouTubeEmbed id={getYouTubeID(item?.videoUrl)} title="" />
//                                             </div>
//                                         )}
//                                     </div>
//                                 )}
//                             </div>
//                         ))}
//                     </div>

//                     {/* ******************************** */}

//                     <div className="flex flex-wrap justify-center w-full mt-6 gap-8">
//                         {data.slice(3).map((item, index2) => (
//                             <div
//                                 key={index2}
//                                 className="relative flex flex-col items-center justify-center overflow-hidden  w-[30%] cursor-pointer"
//                             >
//                                 {item.fileType === 'image' ? (
//                                     <Image
//                                         width={1000}
//                                         height={1000}
//                                         className="object-cover w-full h-auto"
//                                         loading="lazy"
//                                         alt={`Image ${index2 + 3}`}
//                                         src={item.image}
//                                         onClick={() => handleImage(item.image)}
//                                     />
//                                 ) : (
//                                     <div className="relative w-full h-full">
//                                         {item.fileType === 'video' && (
//                                             <div className="relative w-full h-full">
//                                                 <LiteYouTubeEmbed id={getYouTubeID(item?.videoUrl)} title="" />
//                                             </div>
//                                         )}
//                                     </div>
//                                 )}
//                             </div>
//                         ))}
//                     </div>

//                     {/* ********************************* */}

//                     <Dialog
//                         open={showSnackBar}
//                         onClose={() => setShowSnackBar(false)}
//                         fullScreen
//                         TransitionComponent={Transition}
//                     >
//                         <DialogContent>
//                             <ImageViewer image={img} data={data} />
//                         </DialogContent>

//                         <IconButton
//                             onClick={() => setShowSnackBar(false)}
//                             autoFocus
//                             sx={{
//                                 position: 'absolute',
//                                 top: -8,
//                                 right: -10,
//                                 color: 'white',
//                             }}
//                         >
//                             <CloseIcon color="success" style={{ color: 'black' }} />
//                         </IconButton>
//                     </Dialog>
//                     {/* </div> */}
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default EventGallery;



// import React, { useState } from 'react';
// import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
// import CloseIcon from '@mui/icons-material/Close';
// import ImageViewer from './ImageViewer';
// import Image from 'next/image';
// import getYouTubeID from 'get-youtube-id';
// import LiteYouTubeEmbed from 'react-lite-youtube-embed';
// import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

// const Transition = React.forwardRef(function Transition(props, ref) {
//     return <Slide direction="up" ref={ref} {...props} />;
// });

// const EventGallery = ({ gallery, colors }) => {
//     const data = gallery.data;

//     const [showSnackBar, setShowSnackBar] = useState(false);
//     const [img, setImg] = useState();

//     const handleImage = (img) => {
//         setImg(img);
//         setShowSnackBar(true);
//     };



//     return (
//         <div>
//             <section
//                 className="self-stretch flex flex-row items-center justify-center  pr-[21px] pl-5 box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto pb-[20px]"
//                 aria-label="Event Gallery"
//                 style={{ backgroundColor: `${colors.sixthColor}` }}
//             >
//                 <div className="w-full flex flex-col items-center justify-center gap-[12px] max-w-full center mt-4">
//                     {/* Heading */}
//                     <div className="relative w-full flex justify-center items-center py-2 sm:py-8 lg:py-6 pb-0 bg-transparent overflow-hidden mb-8 sm:mb-12">
//                         {/* Background oversized text */}
//                         <h1
//                             className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.05em] whitespace-nowrap text-white py-4 hidden sm:block
// "
//                             style={{
//                                 fontFamily: "Dancing Script",
//                                 WebkitTextStroke: "1px #ffffff",
//                                 color: "transparent",
//                             }}
//                             dangerouslySetInnerHTML={{ __html: gallery.groupHeading }}
//                         />

//                         {/* Center bold title */}
//                         <h2
//                             className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px]
//  font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4 tracking-wider"
//                             style={{
//                                 fontFamily: "Dancing Script",
//                                 backgroundImage: `linear-gradient(90deg, ${colors.tertiaryColor}, ${colors.fourthColor}, ${colors.tertiaryColor})`,
//                                 WebkitBackgroundClip: "text",
//                                 WebkitTextFillColor: "transparent",
//                             }}
//                             dangerouslySetInnerHTML={{ __html: gallery.groupHeading }}
//                         />
//                     </div>

//                     {/* <div className="lg:w-[70%] sm:w-full self-stretch flex flex-row items-center justify-center py-0 px-4 box-border max-w-full m-auto">
//                         <p
//                             className="relative font-inherit whitespace-pre-wrap inline-block m-auto text-justify font-semibold"
//                             dangerouslySetInnerHTML={{
//                                 __html: `${gallery.description}`,
//                             }}
//                         />
//                     </div> */}

//                     {/* Gallery Grid with Responsive Layout */}
//                     <div className="
//   grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5
//   gap-x-1 lg:gap-x-4
//   gap-y-1 lg:gap-y-4
//   w-full mt-0 px-0 max-w-4xl mx-auto
// ">
//                         {data.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="relative flex items-center justify-center overflow-hidden cursor-pointer group aspect-square"
//                             >
//                                 {item.fileType === 'image' ? (
//                                     <div className="relative w-full h-full overflow-hidden">
//                                         <Image
//                                             width={1000}
//                                             height={1000}
//                                             quality={100}
//                                             className="object-cover w-30 h-30 md:w-60 md:h-60 lg:w-full lg:h-full transition-transform duration-500 ease-in-out group-hover:scale-110"
//                                             loading="lazy"
//                                             alt={`Image ${index + 1}`}
//                                             src={item.image}
//                                             onClick={() => handleImage(item.image)}
//                                         />
//                                     </div>
//                                 ) : (
//                                     <div className="relative w-full h-full">
//                                         {item.fileType === 'video' && (
//                                             <div className="relative w-full h-full rounded-lg overflow-hidden transition-transform duration-500 ease-in-out group-hover:scale-110">
//                                                 <LiteYouTubeEmbed id={getYouTubeID(item?.videoUrl)} title="" />
//                                             </div>
//                                         )}
//                                     </div>
//                                 )}
//                             </div>
//                         ))}
//                     </div>

//                     {/* Image Viewer Dialog */}
//                     <Dialog
//                         open={showSnackBar}
//                         onClose={() => setShowSnackBar(false)}
//                         fullScreen
//                         TransitionComponent={Transition}
//                     >
//                         <DialogContent>
//                             <ImageViewer image={img} data={data} />
//                         </DialogContent>

//                         <IconButton
//                             onClick={() => setShowSnackBar(false)}
//                             autoFocus
//                             sx={{
//                                 position: 'absolute',
//                                 top: -8,
//                                 right: -10,
//                                 color: 'white',
//                             }}
//                         >
//                             <CloseIcon color="success" style={{ color: 'black' }} />
//                         </IconButton>
//                     </Dialog>



//                     <div className="flex justify-center w-full mt-16">
//                         <div className="w-full max-w-lg">
//                             {/* Single tapered line */}
//                             <div className="relative flex items-center">
//                                 <div className="w-full relative">
//                                     {/* SVG for smooth tapered line */}
//                                     <svg
//                                         width="100%"
//                                         height="3"
//                                         viewBox="0 0 400 8"
//                                         className="w-full"
//                                         preserveAspectRatio="none"
//                                     >
//                                         <defs>
//                                             <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
//                                                 <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.1" />
//                                                 <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.6" />
//                                                 <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
//                                                 <stop offset="80%" stopColor="#f59e0b" stopOpacity="0.6" />
//                                                 <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
//                                             </linearGradient>
//                                         </defs>
//                                         <ellipse
//                                             cx="200"
//                                             cy="4"
//                                             rx="200"
//                                             ry="4"
//                                             fill="url(#goldGradient)"
//                                         />
//                                     </svg>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default EventGallery;


import React, { useState } from 'react';
import { Dialog, DialogContent, IconButton, Slide } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ImageViewer from './ImageViewer';
import Image from 'next/image';
import getYouTubeID from 'get-youtube-id';
import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const EventGallery = ({ gallery, colors }) => {
    const data = gallery?.data || [];

    const [showSnackBar, setShowSnackBar] = useState(false);
    const [img, setImg] = useState();

    const handleImage = (img) => {
        setImg(img);
        setShowSnackBar(true);
    };

    if (!gallery) {
        return null;
    }

    return (
        <div>
            <section
                className="self-stretch flex flex-row items-center justify-center pr-[21px] pl-5 box-border max-w-full text-left text-17xl text-deeppink-100 font-noto-sans m-auto pb-[20px]"
                aria-label="Event Gallery"
                style={{ backgroundColor: `${colors?.sixthColor || '#1a1a2e'}` }}
            >
                <div className="w-full flex flex-col items-center justify-center gap-[12px] max-w-full center mt-4">
                    {/* Heading */}
                    <div className="relative w-full flex justify-center items-center py-2 sm:py-8 lg:py-6 pb-0 bg-transparent overflow-hidden mb-8 sm:mb-12">
                        {/* Background oversized text */}
                        <h1
                            className="absolute text-3xl sm:text-3xl md:text-4xl lg:text-[72px] font-semibold opacity-10 select-none tracking-[0.05em] whitespace-nowrap text-white py-4 hidden sm:block"
                            style={{
                                fontFamily: "Dancing Script",
                                WebkitTextStroke: "1px #ffffff",
                                color: "transparent",
                            }}
                            dangerouslySetInnerHTML={{ __html: gallery.groupHeading }}
                        />

                        {/* Center bold title */}
                        <h2
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-center whitespace-nowrap bg-clip-text text-transparent py-4 tracking-wider"
                            style={{
                                fontFamily: "Dancing Script",
                                backgroundImage: `linear-gradient(90deg, ${colors?.tertiaryColor || '#fff'}, ${colors?.fourthColor || '#gold'}, ${colors?.tertiaryColor || '#fff'})`,
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                            dangerouslySetInnerHTML={{ __html: gallery.groupHeading }}
                        />
                    </div>

                    {/* Gallery Flex Layout */}
                    <div className="w-full max-w-5xl mx-auto px-1 sm:px-2 lg:px-4">
                        <div className="flex flex-wrap justify-center">
                            {data.map((item, index) => (
                                <div
                                    key={index}
                                    className="
                                        relative overflow-hidden cursor-pointer group
                                        w-[calc(50%-4px)] 
                                        sm:w-[calc(33.333%-8px)] 
                                        md:w-[calc(33.333%-12px)] 
                                        lg:w-[calc(20%-16px)]
                                        m-[2px]
                                        sm:m-1
                                        lg:m-2
                                    "
                                >
                                    {/* Aspect ratio container */}
                                    <div className="relative w-full pb-[100%]">
                                        {item.fileType === 'image' ? (
                                            <div className="absolute inset-0 overflow-hidden">
                                                <Image
                                                    width={500}
                                                    height={500}
                                                    quality={90}
                                                    className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-110"
                                                    loading="lazy"
                                                    alt={`Image ${index + 1}`}
                                                    src={item.image}
                                                    onClick={() => handleImage(item.image)}
                                                />
                                            </div>
                                        ) : item.fileType === 'video' ? (
                                            <div className="absolute inset-0 overflow-hidden transition-transform duration-500 ease-in-out group-hover:scale-105">
                                                <LiteYouTubeEmbed 
                                                    id={getYouTubeID(item?.videoUrl)} 
                                                    title="" 
                                                />
                                            </div>
                                        ) : null}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Image Viewer Dialog */}
                    <Dialog
                        open={showSnackBar}
                        onClose={() => setShowSnackBar(false)}
                        fullScreen
                        TransitionComponent={Transition}
                    >
                        <DialogContent>
                            <ImageViewer image={img} data={data} />
                        </DialogContent>

                        <IconButton
                            onClick={() => setShowSnackBar(false)}
                            autoFocus
                            sx={{
                                position: 'absolute',
                                top: -8,
                                right: -10,
                                color: 'white',
                            }}
                        >
                            <CloseIcon color="success" style={{ color: 'black' }} />
                        </IconButton>
                    </Dialog>

                    {/* Decorative Line */}
                    <div className="flex justify-center w-full mt-16">
                        <div className="w-full max-w-lg">
                            <div className="relative flex items-center">
                                <div className="w-full relative">
                                    <svg
                                        width="100%"
                                        height="3"
                                        viewBox="0 0 400 8"
                                        className="w-full"
                                        preserveAspectRatio="none"
                                    >
                                        <defs>
                                            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.1" />
                                                <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.6" />
                                                <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
                                                <stop offset="80%" stopColor="#f59e0b" stopOpacity="0.6" />
                                                <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.1" />
                                            </linearGradient>
                                        </defs>
                                        <ellipse
                                            cx="200"
                                            cy="4"
                                            rx="200"
                                            ry="4"
                                            fill="url(#goldGradient)"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default EventGallery;