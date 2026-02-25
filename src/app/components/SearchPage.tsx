'use client';

import React, { useState, useEffect, useRef } from 'react';
import { FaSearch, FaChevronLeft, FaChevronRight, FaFacebook, FaInstagram, FaYoutube, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import Image from 'next/image';
import Link from 'next/link';
import { searchApi } from '@/services/api/search.api';
import type { News } from '@/types/news.types';

// Social media links configuration
const socialLinks = [
    { 
        Icon: FaFacebook, 
        url: 'https://facebook.com/vohglobal', 
        bgColor: '#1877F2',
        name: 'Facebook'
    },
    { 
        Icon: FaInstagram, 
        url: 'https://instagram.com/vohglobal', 
        gradient: true,
        name: 'Instagram'
    },
    { 
        Icon: FaYoutube, 
        url: 'https://youtube.com/@VoiceofHealthcare', 
        bgColor: '#FF0000',
        name: 'YouTube'
    },
    { 
        Icon: FaXTwitter, 
        url: 'https://x.com/vohglobal', 
        bgColor: '#000000',
        name: 'X (Twitter)'
    },
    { 
        Icon: FaLinkedin, 
        url: 'https://linkedin.com/company/vohglobal', 
        bgColor: '#0A66C2',
        name: 'LinkedIn'
    },
];

interface SearchPageProps {
    isOpen: boolean;
    onClose: () => void;
    initialQuery?: string;
}

// Extract relative path from any URL (handles localhost, IP, or production domains)
function toRelativePath(rawUrl?: string | null): string {
    if (!rawUrl) return '#';
    try {
        return new URL(rawUrl).pathname;
    } catch {
        return rawUrl.startsWith('/') ? rawUrl : `/${rawUrl}`;
    }
}

const SearchPage: React.FC<SearchPageProps> = ({ isOpen, onClose, initialQuery = '' }) => {
    const [searchQuery, setSearchQuery] = useState(initialQuery);
    const [results, setResults] = useState<News[]>([]);
    const [total, setTotal] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Categorize results by type
    const categorizedResults = {
        news: results.filter(item => item.news_type === 'text'),
        videos: results.filter(item => item.news_type === 'video'),
        webStories: results.filter(item => item.news_type === 'web_story'),
    };

    // Further categorize videos by section
    const videosBySection = {
        podcast: categorizedResults.videos.filter(item => 
            item.sections?.some(s => s.slug === 'podcast')
        ),
        vohTv: categorizedResults.videos.filter(item => 
            item.sections?.some(s => s.slug === 'voh-tv')
        ),
    };

    // Categorize by sections
    const exclusives = results.filter(item => 
        item.sections?.some(s => s.slug === 'voh-exclusives')
    );

    const events = results.filter(item => 
        item.sections?.some(s => s.slug === 'events')
    );

    // Focus input when opened
    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isOpen]);

    // Set initial query
    useEffect(() => {
        if (initialQuery) {
            setSearchQuery(initialQuery);
            performSearch(initialQuery);
        }
    }, [initialQuery]);

    // Perform search
    const performSearch = async (query: string) => {
        if (!query.trim()) {
            setResults([]);
            setTotal(0);
            setHasSearched(false);
            setError(null);
            return;
        }

        setIsLoading(true);
        setHasSearched(true);
        setError(null);

        try {
            const response = await searchApi.searchNews(query, 50);
            
            setResults(response.results);
            setTotal(response.total);
            

        } catch (err: any) {
            setError(err.message || 'Failed to search. Please try again.');
            setResults([]);
            setTotal(0);
        } finally {
            setIsLoading(false);
        }
    };

    // Handle search submission
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        performSearch(searchQuery);
    };

    // Handle input change with debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchQuery.trim()) {
                performSearch(searchQuery);
            }
        }, 500); // 500ms debounce

        return () => clearTimeout(timer);
    }, [searchQuery]);

    // Close on escape
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    // Get category name from article
    const getCategoryName = (article: News): string => {
        if (article.subsections && article.subsections.length > 0) {
            return article.subsections[0].name;
        }
        if (article.sections && article.sections.length > 0) {
            return article.sections[0].name;
        }
        return 'General';
    };

    // Horizontal scroll component for sections
    const HorizontalScrollSection = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
        const scrollRef = useRef<HTMLDivElement>(null);

        const scroll = (direction: 'left' | 'right') => {
            if (scrollRef.current) {
                const scrollAmount = 300;
                scrollRef.current.scrollBy({
                    left: direction === 'left' ? -scrollAmount : scrollAmount,
                    behavior: 'smooth'
                });
            }
        };

        return (
            <div className="relative group">
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white shadow-lg rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <FaChevronLeft className="w-3 h-3 text-gray-600" />
                </button>
                <div
                    ref={scrollRef}
                    className={`flex gap-4 overflow-x-auto scrollbar-hide pb-2 ${className}`}
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {children}
                </div>
                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white shadow-lg rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <FaChevronRight className="w-3 h-3 text-gray-600" />
                </button>
            </div>
        );
    };

    return (
        <div className="fixed inset-0 z-[100] bg-white overflow-y-auto" style={{ fontFamily: "var(--font-poppins)" }}>
            {/* Search Navbar */}
            <div className="sticky top-0 bg-white border-b border-gray-200 z-50">
                {/* Top gradient bar */}
                <div className="w-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] py-1">
                    <div className="max-w-full px-4 md:px-8 lg:px-14 mx-auto flex justify-between items-center">
                        {/* Auth Buttons */}
                        <div className="flex items-center gap-2">
                            <a 
                                href="/login" 
                                className="px-2 py-1 bg-transparent text-white rounded-lg text-[10px] font-bold border border-white hover:bg-white hover:text-[#1D9AEC] transition-colors"
                            >
                                LOGIN
                            </a>
                            <a 
                                href="/signup" 
                                className="px-2 py-1 bg-white text-[#1D9AEC] rounded-lg text-[10px] font-bold border border-white hover:bg-transparent hover:text-white transition-colors"
                            >
                                SIGNUP
                            </a>
                        </div>

                        {/* Social Icons */}
                        <div className="flex items-center gap-3">
                            {socialLinks.map(({ Icon, url, bgColor, gradient, name }, index) => (
                                <a
                                    key={index}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={name}
                                    className="group"
                                >
                                    <div
                                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 ${
                                            gradient
                                                ? 'bg-gradient-to-tr from-[#FCAF45] via-[#E1306C] to-[#833AB4]'
                                                : ''
                                        }`}
                                        style={!gradient ? { backgroundColor: bgColor } : {}}
                                    >
                                        <Icon className="w-3.5 h-3.5 text-white" />
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Logo */}
                <div className="flex justify-center py-2 border-b border-gray-100">
                    <Link href="/" onClick={onClose}>
                        <Image
                            src="/NewWebsiteLogo.jpg"
                            alt="VOH Logo"
                            width={140}
                            height={50}
                            className="h-14 w-auto"
                        />
                    </Link>
                </div>

                {/* Search Bar Row */}
                <div className="flex items-center gap-4 px-4 md:px-8 lg:px-16 py-1">
                    {/* Home Icon */}
                    <Link href="/" onClick={onClose} className="shrink-0">
                        <Image
                            src="/home.png"
                            alt="Home"
                            width={22}
                            height={22}
                        />
                    </Link>

                    {/* Full Width Search Bar */}
                    <form onSubmit={handleSearch} className="flex-1 relative">
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="Search...."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-4 py-2 pr-24 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D9AEC] focus:border-transparent text-sm"
                        />
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="absolute right-0 top-0 h-full px-4 bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] text-white text-sm font-medium rounded-r-lg hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
                        >
                            {isLoading ? (
                                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                            ) : (
                                'Search →'
                            )}
                        </button>
                    </form>

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="shrink-0 px-4 py-2 text-gray-500 hover:text-gray-700 text-sm font-medium"
                    >
                        ✕ Close
                    </button>
                </div>
            </div>

            {/* Search Results Content */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-8">
                {/* Search Title */}
                {hasSearched && searchQuery && (
                    <div className="mb-8">
                        <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 text-center mb-2">
                            Search for &quot;<span className="text-[#1D9AEC]">{searchQuery}</span>&quot;
                        </h1>
                        <p className="text-center text-gray-500 text-sm">
                            {total} {total === 1 ? 'result' : 'results'} found
                        </p>
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-700 text-sm">{error}</p>
                    </div>
                )}

                {/* Loading State */}
                {isLoading && (
                    <div className="flex items-center justify-center py-20">
                        <div className="w-10 h-10 border-4 border-[#1D9AEC] border-t-transparent rounded-full animate-spin" />
                    </div>
                )}

                {/* Results */}
                {!isLoading && results.length > 0 && (
                    <div className="space-y-10">
                        {/* News Section */}
                        {categorizedResults.news.length > 0 && (
                            <section>
                                <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                                    News ({categorizedResults.news.length})
                                </h2>
                                <HorizontalScrollSection>
                                    {categorizedResults.news.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={toRelativePath(item.url)}
                                            onClick={onClose}
                                            className="shrink-0 w-[250px] group"
                                        >
                                            <div className="flex gap-3">
                                                <div className="relative w-24 aspect-video rounded-lg overflow-hidden shrink-0">
                                                    <Image
                                                        src={item.hero_image || '/placeholder.jpg'}
                                                        alt={item.title}
                                                        fill
                                                        className="object-cover"
                                                        unoptimized={item.hero_image?.startsWith('http')}
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <span className="inline-block px-2 py-0.5 text-[9px] font-medium text-white bg-[#1D9AEC] rounded mb-1">
                                                        {getCategoryName(item)}
                                                    </span>
                                                    <h3 className="text-xs font-medium text-gray-800 line-clamp-3 group-hover:text-[#1D9AEC] transition-colors">
                                                        {item.title}
                                                    </h3>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </HorizontalScrollSection>
                            </section>
                        )}

                        {/* Podcast Section */}
                        {videosBySection.podcast.length > 0 && (
                            <section>
                                <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                                    Podcast ({videosBySection.podcast.length})
                                </h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                    {videosBySection.podcast.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={toRelativePath(item.url)}
                                            onClick={onClose}
                                            className="group"
                                        >
                                            <div className="relative aspect-video rounded-lg overflow-hidden mb-2">
                                                <Image
                                                    src={item.hero_image || '/placeholder.jpg'}
                                                    alt={item.title}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                                    unoptimized={item.hero_image?.startsWith('http')}
                                                />
                                            </div>
                                            <h3 className="text-sm font-medium text-gray-800 line-clamp-2 group-hover:text-[#1D9AEC] transition-colors">
                                                {item.title}
                                            </h3>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Events Section */}
                        {events.length > 0 && (
                            <section>
                                <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                                    Events ({events.length})
                                </h2>
                                <div className="flex gap-4 flex-wrap">
                                    {events.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={toRelativePath(item.url)}
                                            onClick={onClose}
                                            className="group w-[150px]"
                                        >
                                            <div className="relative aspect-video rounded-lg overflow-hidden mb-2">
                                                <Image
                                                    src={item.hero_image || '/placeholder.jpg'}
                                                    alt={item.title}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                                    unoptimized={item.hero_image?.startsWith('http')}
                                                />
                                            </div>
                                            <h3 className="text-sm font-medium text-gray-800 line-clamp-2 group-hover:text-[#1D9AEC] transition-colors">
                                                {item.title}
                                            </h3>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Exclusives Section */}
                        {exclusives.length > 0 && (
                            <section>
                                <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                                    Exclusives ({exclusives.length})
                                </h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                    {exclusives.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={toRelativePath(item.url)}
                                            onClick={onClose}
                                            className="group"
                                        >
                                            <div className="relative aspect-video rounded-lg overflow-hidden mb-2">
                                                <Image
                                                    src={item.hero_image || '/placeholder.jpg'}
                                                    alt={item.title}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                                    unoptimized={item.hero_image?.startsWith('http')}
                                                />
                                            </div>
                                            <h3 className="text-sm font-medium text-gray-800 line-clamp-2 group-hover:text-[#1D9AEC] transition-colors">
                                                {item.title}
                                            </h3>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* VOH TV Section */}
                        {videosBySection.vohTv.length > 0 && (
                            <section>
                                <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                                    VOH TV ({videosBySection.vohTv.length})
                                </h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                    {videosBySection.vohTv.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={toRelativePath(item.url)}
                                            onClick={onClose}
                                            className="group"
                                        >
                                            <div className="relative aspect-video rounded-lg overflow-hidden mb-2">
                                                <Image
                                                    src={item.hero_image || '/placeholder.jpg'}
                                                    alt={item.title}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                                    unoptimized={item.hero_image?.startsWith('http')}
                                                />
                                            </div>
                                            <h3 className="text-sm font-medium text-gray-800 line-clamp-2 group-hover:text-[#1D9AEC] transition-colors">
                                                {item.title}
                                            </h3>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                )}

                {/* No Results */}
                {!isLoading && hasSearched && results.length === 0 && !error && (
                    <div className="text-center py-20">
                        <FaSearch className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-gray-600 mb-2">
                            No results found
                        </h2>
                        <p className="text-gray-400">
                            Try different keywords or check your spelling
                        </p>
                    </div>
                )}

                {/* Initial State - No Search Yet */}
                {!isLoading && !hasSearched && (
                    <div className="text-center py-20">
                        <FaSearch className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-gray-600 mb-2">
                            Start searching
                        </h2>
                        <p className="text-gray-400">
                            Enter keywords to find news, podcasts, events, and more
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchPage;