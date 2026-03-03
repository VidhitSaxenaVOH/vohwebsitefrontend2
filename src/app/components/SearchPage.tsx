'use client';

import React, { useState, useEffect, useRef } from 'react';
import { FaSearch, FaChevronLeft, FaChevronRight, FaFacebook, FaInstagram, FaYoutube, FaLinkedin, FaCalendarAlt, FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import Image from 'next/image';
import Link from 'next/link';
import { searchApi } from '@/services/api/search.api';
import type { News } from '@/types/news.types';
import type { EventSearchResult } from '@/services/api/search.api';

const socialLinks = [
  { Icon: FaFacebook,  url: 'https://facebook.com/vohglobal',         bgColor: '#1877F2', name: 'Facebook'    },
  { Icon: FaInstagram, url: 'https://instagram.com/vohglobal',        gradient: true,     name: 'Instagram'   },
  { Icon: FaYoutube,   url: 'https://youtube.com/@VoiceofHealthcare',  bgColor: '#FF0000', name: 'YouTube'     },
  { Icon: FaXTwitter,  url: 'https://x.com/vohglobal',                bgColor: '#000000', name: 'X (Twitter)' },
  { Icon: FaLinkedin,  url: 'https://linkedin.com/company/vohglobal', bgColor: '#0A66C2', name: 'LinkedIn'    },
];

interface SearchPageProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

/** Sort results into section buckets — each item goes into exactly one bucket. */
function categorise(items: News[]) {
  const podcast:    News[] = [];
  const vohTv:      News[] = [];
  const exclusives: News[] = [];
  const news:       News[] = [];

  for (const item of items) {
    const slugs = item.sections?.map(s => s.slug) ?? [];
    if (item.news_type === 'video' && slugs.includes('podcast')) {
      podcast.push(item);
    } else if (item.news_type === 'video' && slugs.includes('voh-tv')) {
      vohTv.push(item);
    } else if (slugs.includes('voh-exclusives')) {
      exclusives.push(item);
    } else {
      news.push(item);
    }
  }

  return { news, podcast, vohTv, exclusives };
}

function getCategoryLabel(item: News): string {
  if (item.subsections?.length) return item.subsections[0].name;
  if (item.sections?.length)    return item.sections[0].name;
  return 'General';
}

function ScrollStrip({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 'left' | 'right') =>
    ref.current?.scrollBy({ left: dir === 'left' ? -300 : 300, behavior: 'smooth' });
  return (
    <div className="relative group">
      <button onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white shadow-lg rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <FaChevronLeft className="w-3 h-3 text-gray-600" />
      </button>
      <div ref={ref} className="flex gap-4 overflow-x-auto pb-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {children}
      </div>
      <button onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white shadow-lg rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <FaChevronRight className="w-3 h-3 text-gray-600" />
      </button>
    </div>
  );
}

function SectionTitle({ label, count }: { label: string; count: number }) {
  return (
    <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200 flex items-center gap-2">
      {label}
      <span className="text-xs font-medium text-white bg-[#1D9AEC] rounded-full px-2 py-0.5">{count}</span>
    </h2>
  );
}

function NewsCard({ item, onClose }: { item: News; onClose: () => void }) {
  return (
    <Link href={item.url ?? '#'} onClick={onClose} className="shrink-0 w-[240px] group">
      <div className="flex gap-3">
        <div className="relative w-20 aspect-video rounded-lg overflow-hidden shrink-0">
          <Image src={item.hero_image || '/placeholder.jpg'} alt={item.title} fill
            className="object-cover" unoptimized={!!item.hero_image?.startsWith('http')} />
        </div>
        <div className="flex-1 min-w-0">
          <span className="inline-block px-2 py-0.5 text-[9px] font-medium text-white bg-[#1D9AEC] rounded mb-1">
            {getCategoryLabel(item)}
          </span>
          <h3 className="text-xs font-medium text-gray-800 line-clamp-3 group-hover:text-[#1D9AEC] transition-colors">
            {item.title}
          </h3>
        </div>
      </div>
    </Link>
  );
}

function ThumbCard({ item, onClose }: { item: News; onClose: () => void }) {
  return (
    <Link href={item.url ?? '#'} onClick={onClose} className="group">
      <div className="relative aspect-video rounded-lg overflow-hidden mb-2">
        <Image src={item.hero_image || '/placeholder.jpg'} alt={item.title} fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          unoptimized={!!item.hero_image?.startsWith('http')} />
      </div>
      <h3 className="text-xs font-medium text-gray-800 line-clamp-2 group-hover:text-[#1D9AEC] transition-colors">
        {item.title}
      </h3>
    </Link>
  );
}

/** Event card — opens cta_url in a new tab if external, otherwise same tab */
function EventCard({ event, onClose }: { event: EventSearchResult; onClose: () => void }) {
  const formattedDate = event.event_date
    ? new Date(event.event_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : '';

  const handleClick = () => { if (!event.is_external) onClose(); };

  return (
    <a
      href={event.url}
      onClick={handleClick}
      target={event.is_external ? '_blank' : '_self'}
      rel={event.is_external ? 'noopener noreferrer' : undefined}
      className="group flex gap-3 w-[280px] shrink-0 cursor-pointer"
    >
      <div className="relative w-20 aspect-video rounded-lg overflow-hidden shrink-0">
        <Image src={event.event_image || '/placeholder.jpg'} alt={event.name} fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          unoptimized={!!event.event_image?.startsWith('http')} />
      </div>
      <div className="flex-1 min-w-0">
        {event.tag_name && (
          <span className="inline-block px-2 py-0.5 text-[9px] font-medium text-white bg-[#1D9AEC] rounded mb-1">
            {event.tag_name}
          </span>
        )}
        <h3 className="text-xs font-medium text-gray-800 line-clamp-2 group-hover:text-[#1D9AEC] transition-colors mb-1 flex items-start gap-1">
          {event.name}
          {event.is_external && <FaExternalLinkAlt className="w-2.5 h-2.5 mt-0.5 shrink-0 text-gray-400" />}
        </h3>
        {formattedDate && (
          <p className="text-[10px] text-gray-500 flex items-center gap-1">
            <FaCalendarAlt className="w-2.5 h-2.5" /> {formattedDate}
          </p>
        )}
        {event.location && (
          <p className="text-[10px] text-gray-500 flex items-center gap-1 mt-0.5">
            <FaMapMarkerAlt className="w-2.5 h-2.5" /> {event.location}
          </p>
        )}
      </div>
    </a>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────
const SearchPage: React.FC<SearchPageProps> = ({ isOpen, onClose, initialQuery = '' }) => {
  const [searchQuery,  setSearchQuery]  = useState(initialQuery);
  const [newsResults,  setNewsResults]  = useState<News[]>([]);
  const [eventResults, setEventResults] = useState<EventSearchResult[]>([]);
  const [total,        setTotal]        = useState(0);
  const [isLoading,    setIsLoading]    = useState(false);
  const [hasSearched,  setHasSearched]  = useState(false);
  const [error,        setError]        = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { news, podcast, vohTv, exclusives } = categorise(newsResults);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 100);
  }, [isOpen]);

  useEffect(() => {
    if (initialQuery) { setSearchQuery(initialQuery); runSearch(initialQuery); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  useEffect(() => {
    const t = setTimeout(() => {
      if (searchQuery.trim()) runSearch(searchQuery);
      else reset();
    }, 500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handler); document.body.style.overflow = 'unset'; };
  }, [isOpen, onClose]);

  async function runSearch(query: string) {
    if (!query.trim()) { reset(); return; }
    setIsLoading(true); setHasSearched(true); setError(null);
    try {
      const res = await searchApi.globalSearch(query, 40);
      setNewsResults(res.news);
      setEventResults(res.events ?? []);
      setTotal(res.total);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to search. Please try again.');
      setNewsResults([]); setEventResults([]); setTotal(0);
    } finally {
      setIsLoading(false);
    }
  }

  function reset(clearSearched = true) {
    setNewsResults([]); setEventResults([]); setTotal(0); setError(null);
    if (clearSearched) setHasSearched(false);
  }

  if (!isOpen) return null;

  const hasResults = newsResults.length > 0 || eventResults.length > 0;

  return (
    <div className="fixed inset-0 z-[100] bg-white overflow-y-auto" style={{ fontFamily: 'var(--font-poppins)' }}>

      {/* ── Header ── */}
      <div className="sticky top-0 bg-white border-b border-gray-200 z-50">
        <div className="w-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] py-1">
          <div className="max-w-full px-4 md:px-8 lg:px-14 mx-auto flex justify-between items-center">
            <div className="flex items-center gap-2">
              <a href="/login"   className="px-2 py-1 bg-transparent text-white rounded-lg text-[10px] font-bold border border-white hover:bg-white hover:text-[#1D9AEC] transition-colors">LOGIN</a>
              <a href="/sign-up" className="px-2 py-1 bg-white text-[#1D9AEC] rounded-lg text-[10px] font-bold border border-white hover:bg-transparent hover:text-white transition-colors">SIGNUP</a>
            </div>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ Icon, url, bgColor, gradient, name }, i) => (
                <a key={i} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center hover:scale-110 transition-transform ${gradient ? 'bg-gradient-to-tr from-[#FCAF45] via-[#E1306C] to-[#833AB4]' : ''}`}
                    style={!gradient ? { backgroundColor: bgColor } : {}}>
                    <Icon className="w-3.5 h-3.5 text-white" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center py-2 border-b border-gray-100">
          <Link href="/" onClick={onClose}>
            <Image src="/NewWebsiteLogo.jpg" alt="VOH Logo" width={140} height={50} className="h-14 w-auto" />
          </Link>
        </div>

        <div className="flex items-center gap-4 px-4 md:px-8 lg:px-16 py-2">
          <Link href="/" onClick={onClose} className="shrink-0">
            <Image src="/home.png" alt="Home" width={22} height={22} />
          </Link>
          <form onSubmit={(e) => { e.preventDefault(); runSearch(searchQuery); }} className="flex-1 relative">
            <input ref={inputRef} type="text"
              placeholder="Search news, podcasts, exclusives, events…"
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pr-28 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D9AEC] focus:border-transparent text-sm" />
            <button type="submit" disabled={isLoading}
              className="absolute right-0 top-0 h-full px-4 bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] text-white text-sm font-medium rounded-r-lg hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50">
              {isLoading
                ? <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                : 'Search →'}
            </button>
          </form>
          <button onClick={onClose} className="shrink-0 px-4 py-2 text-gray-500 hover:text-gray-700 text-sm font-medium">✕ Close</button>
        </div>
      </div>

      {/* ── Results ── */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-8">

        {hasSearched && searchQuery && (
          <div className="mb-8 text-center">
            <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-1">
              Search for &quot;<span className="text-[#1D9AEC]">{searchQuery}</span>&quot;
            </h1>
            <p className="text-gray-500 text-sm">{total} {total === 1 ? 'result' : 'results'} found</p>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-[#1D9AEC] border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {!isLoading && hasResults && (
          <div className="space-y-10">

            {news.length > 0 && (
              <section>
                <SectionTitle label="News" count={news.length} />
                <ScrollStrip>
                  {news.map(item => <NewsCard key={item.id} item={item} onClose={onClose} />)}
                </ScrollStrip>
              </section>
            )}

            {podcast.length > 0 && (
              <section>
                <SectionTitle label="Podcast" count={podcast.length} />
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {podcast.map(item => <ThumbCard key={item.id} item={item} onClose={onClose} />)}
                </div>
              </section>
            )}

            {vohTv.length > 0 && (
              <section>
                <SectionTitle label="VOH TV" count={vohTv.length} />
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {vohTv.map(item => <ThumbCard key={item.id} item={item} onClose={onClose} />)}
                </div>
              </section>
            )}

            {exclusives.length > 0 && (
              <section>
                <SectionTitle label="VOH Exclusives" count={exclusives.length} />
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {exclusives.map(item => <ThumbCard key={item.id} item={item} onClose={onClose} />)}
                </div>
              </section>
            )}

            {eventResults.length > 0 && (
              <section>
                <SectionTitle label="Events" count={eventResults.length} />
                <ScrollStrip>
                  {eventResults.map(ev => <EventCard key={ev.id} event={ev} onClose={onClose} />)}
                </ScrollStrip>
              </section>
            )}

          </div>
        )}

        {!isLoading && hasSearched && !hasResults && !error && (
          <div className="text-center py-20">
            <FaSearch className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-600 mb-2">No results found</h2>
            <p className="text-gray-400">Try different keywords or check your spelling</p>
          </div>
        )}

        {!isLoading && !hasSearched && (
          <div className="text-center py-20">
            <FaSearch className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-600 mb-2">Start searching</h2>
            <p className="text-gray-400">Enter keywords to find news, podcasts, exclusives, events and more</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default SearchPage;
