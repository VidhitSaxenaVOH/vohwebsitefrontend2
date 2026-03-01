import ReUsableSlider from '../ReUsableSlider';
import { NewsBreakPoint } from '@/lib/events/constants';
import FlagShipCard from './FlagShipEventCard';

export default function FlagShip({ events }: any) {
    if (!Array.isArray(events)) return <h1>Something went wrong...</h1>;
    return (
        <div className={`gap-5`}>
            <ReUsableSlider slideNumber={1} gap={10} breakpoints={NewsBreakPoint} loading>
                {Array.isArray(events) &&
                    events.map((event: any, idx: number) => {
                        return <FlagShipCard event={event} key={idx} />;
                    })}
            </ReUsableSlider>
        </div>
    );
}
