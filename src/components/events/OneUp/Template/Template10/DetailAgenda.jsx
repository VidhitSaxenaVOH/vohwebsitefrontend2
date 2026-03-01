import Image from 'next/image';
import style from './style/detail-agenda.module.css';

function Speaker({ item }) {
    return (
        // <div className={`${}`,style.speakerContainer}>
        <div className="flex text-left ">
            <div className={`${style.speakerContainer}`}>
                <Image src={`${item?.image}`} width={1000} height={1000} className={style.speaker} quality={100} alt="" />
                <div>
                    <div dangerouslySetInnerHTML={{ __html: item.name }} />
                    <div dangerouslySetInnerHTML={{ __html: item.designation }} />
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
    // const backColor = colors.tertiaryColor;

    return (
        <div className={`${style.detailAgendaContainer} rounded-lg`} style={{ background: `${colors.tertiaryColor}` }}>
            <h1>Agenda</h1>
            <div className={style.agendaFlex}>
                {agendaData?.map((item, idx) => {
                    return (
                        <div key={idx} className="flex flex-col md:flex-row mt-2">
                            <div className={`w-full md:w-1/4 ${style.left} `}>
                                {formatTime(item.startTime)} to {formatTime(item.endTime)}
                            </div>
                            <div className={`lg:w-[70%] sm:w-full md:w-3/4 mt-2 ${style.right}`}>
                                <div dangerouslySetInnerHTML={{ __html: item.heading }} />
                                <div dangerouslySetInnerHTML={{ __html: item.paragraph }} />
                                <div
                                    className={`${style.speakerFlex}`}>
                                    {item?.speakers?.map((speaker, idx) => {
                                        return <Speaker key={idx} item={speaker} />;
                                    })}
                                </div>
                            </div>

                            <hr />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
// w-full md:w-1/4 ${style.right} md:order-last


// import Image from 'next/image';

// function Speaker({ item }) {
//     return (
//         <div className="flex items-center gap-3 bg-white/50 backdrop-blur-sm rounded-xl p-3 hover:bg-white/70 transition-all duration-300 hover:shadow-lg">
//             <div className="relative">
//                 <Image 
//                     src={item?.image} 
//                     width={60} 
//                     height={60} 
//                     className="rounded-full object-cover border-2 border-white/50" 
//                     quality={100} 
//                     alt="Speaker"
//                 />
//                 <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
//             </div>
//             <div className="flex-1 min-w-0">
//                 <div 
//                     className="font-semibold text-gray-800 text-sm truncate"
//                     dangerouslySetInnerHTML={{ __html: item.name }} 
//                 />
//                 <div 
//                     className="text-gray-600 text-xs leading-tight"
//                     dangerouslySetInnerHTML={{ __html: item.designation }} 
//                 />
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
//     return (
//         <div className="relative bg-gradient-to-br from-gray-50 to-white min-h-screen py-20 px-6">
//             {/* Background decorative elements */}
//             <div className="absolute inset-0 opacity-5">
//                 <div className="absolute top-32 left-20 w-48 h-48 rounded-full bg-blue-300 blur-3xl animate-pulse"></div>
//                 <div className="absolute bottom-20 right-16 w-32 h-32 rounded-full bg-purple-300 blur-2xl animate-pulse delay-1000"></div>
//             </div>

//             <div className="relative z-10 max-w-5xl mx-auto">
//                 {/* Header */}
//                 <div className="text-center mb-16">
//                     <h1 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">Event Agenda</h1>
//                     <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"></div>
//                 </div>

//                 {/* Agenda Container */}
//                 <div 
//                     className="rounded-3xl shadow-2xl overflow-hidden backdrop-blur-sm border border-white/20"
//                     style={{ background: `${colors.tertiaryColor}f0` }}
//                 >
//                     <div className="p-8 md:p-12">
//                         <div className="space-y-8">
//                             {agendaData?.map((item, idx) => (
//                                 <div key={idx} className="group">
//                                     <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/40 transition-all duration-300 hover:shadow-xl">
//                                         <div className="flex flex-col lg:flex-row gap-6">
//                                             {/* Time Section */}
//                                             <div className="lg:w-1/4 flex-shrink-0">
//                                                 <div className="bg-white rounded-xl p-4 text-center shadow-lg">
//                                                     <div 
//                                                         className="text-sm font-medium mb-1"
//                                                         style={{ color: colors.primaryColor }}
//                                                     >
//                                                         SESSION {idx + 1}
//                                                     </div>
//                                                     <div className="text-gray-800 font-bold text-lg">
//                                                         {formatTime(item.startTime)}
//                                                     </div>
//                                                     <div className="text-gray-600 text-sm">to</div>
//                                                     <div className="text-gray-800 font-bold text-lg">
//                                                         {formatTime(item.endTime)}
//                                                     </div>
//                                                 </div>
//                                             </div>

//                                             {/* Content Section */}
//                                             <div className="lg:w-3/4 space-y-4">
//                                                 {/* Session Title */}
//                                                 <div>
//                                                     <div 
//                                                         className="text-xl md:text-2xl font-bold text-gray-800 mb-2 leading-tight"
//                                                         dangerouslySetInnerHTML={{ __html: item.heading }} 
//                                                     />
//                                                     <div 
//                                                         className="text-gray-600 leading-relaxed"
//                                                         dangerouslySetInnerHTML={{ __html: item.paragraph }} 
//                                                     />
//                                                 </div>

//                                                 {/* Speakers */}
//                                                 {item?.speakers && item.speakers.length > 0 && (
//                                                     <div className="pt-4">
//                                                         <h4 className="text-lg font-semibold text-gray-800 mb-4">Speakers</h4>
//                                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                                             {item.speakers.map((speaker, speakerIdx) => (
//                                                                 <Speaker key={speakerIdx} item={speaker} />
//                                                             ))}
//                                                         </div>
//                                                     </div>
//                                                 )}
//                                             </div>
//                                         </div>
//                                     </div>

//                                     {/* Separator */}
//                                     {idx < agendaData.length - 1 && (
//                                         <div className="flex items-center justify-center py-6">
//                                             <div className="flex items-center space-x-2">
//                                                 <div className="w-2 h-2 rounded-full bg-gray-300"></div>
//                                                 <div className="w-8 h-px bg-gray-300"></div>
//                                                 <div className="w-3 h-3 rounded-full bg-gray-400"></div>
//                                                 <div className="w-8 h-px bg-gray-300"></div>
//                                                 <div className="w-2 h-2 rounded-full bg-gray-300"></div>
//                                             </div>
//                                         </div>
//                                     )}
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }