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
