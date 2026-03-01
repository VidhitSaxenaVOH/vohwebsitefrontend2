import { Button } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { enCodeEventLink, formatDate } from '@/lib/events/utils';

export default function EventBanner({ event }: any) {
    if (!event) return <h1>Something went wrong...</h1>;
    const date = formatDate(event?.startDate, true);

    return (
        <>
            <div className="flex flex-col shadow-md mb-5 max-w-[75%] mx-auto">
                <Link href={`${enCodeEventLink(event?.eventName, event?.eventId)}`} target="_self">
                    <div className="overflow-hidden">
                        <Image
                            src={event?.eventBannerImage}
                            width={700}
                            height={400}
                            alt="Event Banner"
                            className="w-full shadow-xl hover:scale-105 transition-all"
                        />
                    </div>
                </Link>
                <div className="flex items-center justify-between p-2">
                    <p className="font-bold text-lg">{date}</p>
                    <Link
                        href={`${enCodeEventLink(event?.eventName, event?.eventId)}`}
                        target="_self"
                        className="flex items-center"
                    >
                        <Button variant="text">View Details</Button>
                        <ArrowForwardIosIcon fontSize="small" />
                    </Link>
                </div>
            </div>
        </>
    );
}
