'use client';
import DOMPurify from 'isomorphic-dompurify';
import Image from 'next/image';
import ShareIcon from '@mui/icons-material/Share';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { IconButton } from '@mui/material';
import { enCodeEventLink, formatDate } from '@/lib/events/utils';
import Link from 'next/link';
import { useState } from 'react';
import ReUsableShareSheet from '@/components/events/ReUsableShareSheet';

export default function FlagShipCard({ event }: any) {
  if (!event) return null;

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (e: any) => {
    e.preventDefault();
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => setAnchorEl(null);

  const eventUrl = enCodeEventLink(event?.eventName, event?.eventId);

  return (
    <div className="flex flex-col rounded-2xl overflow-hidden shadow-md bg-white border border-gray-100 h-full">
      {/* 2:1 Image */}
      <Link href={eventUrl} className="block relative w-full aspect-[2/1] overflow-hidden group">
        <Image
          src={event?.eventBannerImage}
          fill
          alt={event?.eventName || 'Event'}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 px-4 py-3">
        {/* Title */}
        <Link href={eventUrl}>
          <h3 className="text-base font-bold text-[#1a1a1a] line-clamp-2 leading-snug hover:text-[#00A7B5] transition-colors mb-3">
            {event?.eventName}
          </h3>
        </Link>

        {/* Footer: date + actions */}
        <div className="flex items-center justify-between mt-auto gap-2">
          <div className="flex items-center gap-1.5 text-[#5D5D5D] text-xs">
            <CalendarTodayIcon sx={{ fontSize: 13, color: '#00A7B5' }} />
            <span>{formatDate(event.startDate)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Link href={eventUrl}>
              <button className="text-xs text-[#00A7B5] border border-[#00A7B5] px-3 py-1 rounded-full hover:bg-[#00A7B5] hover:text-white transition-colors font-semibold whitespace-nowrap tracking-wide">
                VIEW DETAILS
              </button>
            </Link>
            <IconButton size="small" onClick={handleClick} sx={{ color: '#00A7B5', p: 0.5 }}>
              <ShareIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </div>
        </div>
      </div>

      <ReUsableShareSheet
        anchorEl={anchorEl}
        open={open}
        handleClose={handleClose}
        url={eventUrl}
      />
    </div>
  );
}
