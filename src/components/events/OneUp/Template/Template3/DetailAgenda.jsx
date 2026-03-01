import style from './style/detail-agenda.module.css';
import Image from 'next/image';

function Speaker({ item }) {
    return (
        <div className={style.speakerContainer}>
            <Image src={`${item?.image}`} width={50} height={50} className={style.speaker} alt="" />
            <div>
                <div dangerouslySetInnerHTML={{ __html: item.name }} />
                <div dangerouslySetInnerHTML={{ __html: item.description }} />
            </div>
        </div>
    );
}

function formatTime(timestamp) {
    let date = new Date(timestamp);
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    let time = hours + ':' + minutes + ' ' + ampm;
    return time;
}

export default function DetailAgenda({ agendaData }) {
    const backColor = agendaData.BgColor;
 
    return (
        <div className={style.detailAgendaContainer} style={{ background: `${backColor}` }}>
            <h1>Agenda</h1>
            <div className={style.agendaFlex}>
                {agendaData?.map((item, idx) => {
                    return (
                        <div key={idx}>
                            <div className={style.agendaGrid}>
                                <div className={style.left}>
                                    {formatTime(item.startTime)} to {formatTime(item.endTime)}
                                </div>
                                <div className={style.right}>
                                    <div dangerouslySetInnerHTML={{ __html: item.heading }} />
                                    <div dangerouslySetInnerHTML={{ __html: item.paragraph }} />
                                    <div className={style.speakerGrid}>
                                        {item?.speakers?.map((speaker, idx) => {
                                            return <Speaker key={idx} item={speaker} />;
                                        })}
                                    </div>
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
