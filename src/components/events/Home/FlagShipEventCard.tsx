'use client';
import DOMPurify from 'isomorphic-dompurify';
import Image from 'next/image';

import NearMeIcon from '@mui/icons-material/NearMe';
import ShareIcon from '@mui/icons-material/Share';
import { IconButton } from '@mui/material';
// import {  Button } from '@mui/material';
import { enCodeEventLink, formatDate } from '@/lib/events/utils';
import Link from 'next/link';
import { useState } from 'react';
// import ReUsableShareSheet from '@/components/events/ReUsableShareSheet';
import ReUsableShareSheet from '@/components/events/ReUsableShareSheet';

export default function FlagShipCard({ event }: any) {
    if (!event) return <h1>Something went wrong...</h1>;

    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    const handleClick = (event: any) => {
        event.preventDefault();
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const currentDate: Date = new Date();
    const eventStatus: string = event?.startDate && currentDate < new Date(event.startDate) ? 'Upcoming' : 'Ended';

    return (
        <div className="flex flex-col justify-between shadow-lg relative h-full">
            <div className=" relative overflow-hidden my-auto ">
                <Link href={`${enCodeEventLink(event?.eventName, event?.eventId)}`} target="_self">
                    {' '}
                    <Image
                        //  <Link href={event?.onlineMeetingLink} target="_blank">   <Image
                        src={event?.eventBannerImage}
                        height={250}
                        width={400}
                        alt=""
                        className="max-h-[300px] h-[250px] w-full hover-image"
                    />
                </Link>
                <h1 className="absolute bottom-2 left-2 px-2 py-1 bg-red-900 text-white rounded-full flex gap-1 font-semibold shadow-lg ">
                    <NearMeIcon />
                    {event?.eventModes?.mode}
                </h1>
            </div>
            <Link href={`${enCodeEventLink(event?.eventName, event?.eventId)}`} target="_self">
                {' '}
                <h1 className="text-xl font-semibold m-2 line-clamp-1 editor  hover:text-[#05B4A2] ">
                    {event?.eventName}
                </h1>{' '}
            </Link>{' '}
            {/*text-hover */}
            {/* <Link href={event?.onlineMeetingLink} target="_blank">  <h1 className="text-xl font-semibold m-2 line-clamp-1 editor  hover:text-[#05B4A2] ">{event?.eventName}</h1> </Link> text-hover */}
            <div
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(event?.groups?.overview?.description) }}
                className="line-clamp-4 editor m-2  "
            />{' '}
            {/*text-hover */}
            <h1 className="absolute top-0 right-0 bg-red-900 font-bold text-white p-1 shadow-lg">{eventStatus}</h1>
            <div className="flex items-center justify-between p-5 gap-5">
                {/* <Button >View Details</Button> */}
                <Link href={`${enCodeEventLink(event?.eventName, event?.eventId)}`} target="_self">
                    <button className="text-[#05B4A2] uppercase border-[1px] border-[#05B4A2] py-1 px-2 rounded-md">
                        View Details
                    </button>
                </Link>
                <IconButton color="primary" onClick={handleClick}>
                    <ShareIcon className="text-[#05B4A2] " />
                </IconButton>
                <h1 className="font-bold">{formatDate(event.startDate)}</h1>
            </div>
            <ReUsableShareSheet
                anchorEl={anchorEl}
                open={open}
                handleClose={handleClose}
                url={`${enCodeEventLink(event?.eventName, event?.eventId)}`}
            />
        </div>
    );
}
