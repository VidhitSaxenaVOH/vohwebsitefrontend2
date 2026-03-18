import ReUsableSlider from '../ReUsableSlider';
import FlagShipCard from './FlagShipEventCard';

const BREAKPOINTS = {
    0:    { slidesPerView: 1.15, spaceBetween: 12 },
    640:  { slidesPerView: 2.2,  spaceBetween: 16 },
    1024: { slidesPerView: 3,    spaceBetween: 20 },
    1280: { slidesPerView: 3,    spaceBetween: 20 },
};

export default function FlagShip({ events }: any) {
    if (!Array.isArray(events)) return <h1>Something went wrong...</h1>;
    return (
        <div className="px-4 md:px-16 py-2">
            <ReUsableSlider slideNumber={1} gap={8} breakpoints={BREAKPOINTS} loading>
                {events.map((event: any, idx: number) => (
                    <FlagShipCard event={event} key={idx} />
                ))}
            </ReUsableSlider>
        </div>
    );
}
