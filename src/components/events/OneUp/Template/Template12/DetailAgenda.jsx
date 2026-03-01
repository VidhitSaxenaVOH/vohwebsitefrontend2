// import Image from 'next/image';
// import style from './style/detail-agenda.module.css';

// function Speaker({ item }) {
//     return (
//         // <div className={`${}`,style.speakerContainer}>
//         <div className="flex text-left ">
//             <div className={`${style.speakerContainer}`}>
//                 <Image src={`${item?.image}`} width={1000} height={1000} className={style.speaker} quality={100} alt="" />
//                 <div>
//                     <div dangerouslySetInnerHTML={{ __html: item.name }} />
//                     <div dangerouslySetInnerHTML={{ __html: item.designation }} />
//                 </div>
//             </div>
//         </div>
//     );
// }

// function formatTime(timestamp) {
//     let [hours, minutes] = timestamp.split(':').map(Number);

//     let period = hours >= 12 ? 'PM' : 'AM';
//     hours = hours % 12;
//     hours = hours ? hours : 12;
//     minutes = minutes < 10 ? '0' + minutes : minutes;
//     let time = hours + ':' + minutes + ' ' + period;
//     return time;
// }

// export default function DetailAgenda({ agendaData, colors }) {
//     // const backColor = colors.tertiaryColor;
//     console.log("Agenda data: ", agendaData)

//     return (
//         <div className={`${style.detailAgendaContainer} rounded-lg`} style={{ background: `${colors.tertiaryColor}` }}>
//             <h1>Agenda</h1>
//             <div className={style.agendaFlex}>
//                 {agendaData?.map((item, idx) => {
//                     return (
//                         <div key={idx} className="flex flex-col md:flex-row mt-2">
//                             <div className={`w-full md:w-1/4 ${style.left} `}>
//                                 {formatTime(item.startTime)} to {formatTime(item.endTime)}
//                             </div>
//                             <div className={`lg:w-[70%] sm:w-full md:w-3/4 mt-2 ${style.right}`}>
//                                 <div dangerouslySetInnerHTML={{ __html: item.heading }} />
//                                 <div dangerouslySetInnerHTML={{ __html: item.paragraph }} />
//                                 <div
//                                     className={`${style.speakerFlex}`}>
//                                     {item?.speakers?.map((speaker, idx) => {
//                                         return <Speaker key={idx} item={speaker} />;
//                                     })}
//                                 </div>
//                             </div>

//                             <hr />
//                         </div>
//                     );
//                 })}
//             </div>
//         </div>
//     );
// }
// // w-full md:w-1/4 ${style.right} md:order-last



import { color } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

function Speaker({ item }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div className="relative inline-block">
            <div
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-3 hover:bg-white/20 transition-all duration-300"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white/50 flex-shrink-0">
                    <Image
                        src={item?.image}
                        fill
                        className="object-cover"
                        quality={100}
                        alt={item?.name || 'Speaker'}
                    />
                </div>
                <div className="flex flex-col text-white">
                    <div
                        className="font-semibold text-sm"
                        dangerouslySetInnerHTML={{ __html: item.name }}
                    />
                    <div
                        className="text-xs text-white/80"
                        dangerouslySetInnerHTML={{ __html: item.designation }}
                    />
                </div>
            </div>
        </div>
    );
}

function formatTime(timestamp) {
    let [hours, minutes] = timestamp.split(':').map(Number);
    let period = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    let time = hours + ':' + minutes + ' ' + period;
    return time;
}

export default function DetailAgenda({ agendaData, colors }) {
    console.log("Agenda data: ", agendaData);

    return (
        <div
            className="min-h-screen p-6 md:p-8 lg:p-12"
            style={{
                background: `linear-gradient(to bottom, ${colors.tertiaryColor || '#f5f5f5'}, ${colors.tertiaryColor || '#e8e8e8'})`
            }}
        >
            {/* Header */}
            <div className="max-w-6xl mx-auto mb-12">
                <div className="text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-2" style={{ fontFamily: 'Playfair Display', color: `${color.secondaryColor}` }}>
                        Event Agenda
                    </h1>
                    {/* <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-600 to-transparent mx-auto"></div> */}
                </div>
            </div>

            {/* Agenda Items */}
            <div className="max-w-6xl mx-auto space-y-6">
                {agendaData?.map((item, idx) => {
                    const startTime = formatTime(item.startTime);
                    const endTime = formatTime(item.endTime);

                    return (
                        <div
                            key={idx}
                            className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02]"
                            // style={{
                            //     background: `${color.fourthColor}`
                            // }}
                            style={{
                                background: `linear-gradient(135deg, ${colors.fourthColor || '#5b4a99'}, ${colors.fifthColor || '#4a3880'})`
                            }}
                        >
                            {/* Card Content */}
                            <div className="flex flex-col md:flex-row">
                                {/* Time Section */}
                                <div className="md:w-1/4 bg-black/20 backdrop-blur-sm p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-white/20">
                                    <div className="text-center">
                                        <div className="flex items-center justify-center gap-2 mb-2">
                                            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <div className="text-white font-semibold text-lg">
                                            {startTime}
                                        </div>
                                        <div className="text-white/70 text-sm my-1">to</div>
                                        <div className="text-white font-semibold text-lg">
                                            {endTime}
                                        </div>
                                    </div>
                                </div>

                                {/* Content Section */}
                                <div className="md:w-3/4 p-6 md:p-8 bg-white/10 backdrop-blur-sm">
                                    {/* Heading */}
                                    <div
                                        className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight"
                                        dangerouslySetInnerHTML={{ __html: item.heading }}
                                    />

                                    {/* Paragraph */}
                                    <div
                                        className="text-white/90 text-sm md:text-base leading-relaxed mb-6"
                                        dangerouslySetInnerHTML={{ __html: item.paragraph }}
                                    />

                                    {/* Speakers Section */}
                                    {item?.speakers && item.speakers.length > 0 && (
                                        <div className="border-t border-white/20 pt-6">
                                            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
                                                Speakers
                                            </h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {item.speakers.map((speaker, speakerIdx) => (
                                                    <Speaker key={speakerIdx} item={speaker} />
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Footer spacing */}
            <div className="h-12"></div>
        </div>
    );
}