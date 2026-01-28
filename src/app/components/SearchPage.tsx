// 'use client';

// import React, { useState, useEffect, useRef } from 'react';
// import { FaSearch, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
// import Image from 'next/image';
// import Link from 'next/link';

// // Types for search results
// interface NewsResult {
//     id: string;
//     image: string;
//     category: string;
//     title: string;
//     href: string;
// }

// interface PodcastResult {
//     id: string;
//     image: string;
//     title: string;
//     href: string;
// }

// interface EventResult {
//     id: string;
//     image: string;
//     title: string;
//     subtitle: string;
//     href: string;
// }

// interface ExclusiveResult {
//     id: string;
//     image: string;
//     title: string;
//     href: string;
// }

// interface VohTvResult {
//     id: string;
//     image: string;
//     title: string;
//     href: string;
// }

// interface SearchResults {
//     news: NewsResult[];
//     podcast: PodcastResult[];
//     events: EventResult[];
//     exclusives: ExclusiveResult[];
//     vohTv: VohTvResult[];
// }

// // Mock data - Replace with actual API calls
// const mockSearchData: SearchResults = {
//     news: [
//         { id: '1', image: '/ACC-2.png', category: 'Healthtech', title: '12 Apollo Experts Featured in Stanford\'s', href: '/news/apollo-experts' },
//         { id: '2', image: '/ACC1.png', category: 'Healthtech', title: '12 Apollo Experts Featured in Stanford\'s', href: '/news/apollo-experts-2' },
//         { id: '3', image: '/ACC-2.png', category: 'Healthtech', title: '12 Apollo Experts Featured in Stanford\'s', href: '/news/apollo-experts-3' },
//         { id: '4', image: '/ACC1.png', category: 'Healthtech', title: '12 Apollo Experts Featured in Stanford\'s', href: '/news/apollo-experts-4' },
//         { id: '5', image: '/ACC-2.png', category: 'Healthtech', title: '12 Apollo Experts Featured in Stanford\'s', href: '/news/apollo-experts-5' },
//     ],
//     podcast: [
//         { id: '1', image: '/EFT.png', title: 'BEAT 2025 | Episode 6: The Science of the', href: '/podcast/beat-2025-ep6' },
//         { id: '2', image: '/EFT.png', title: 'BEAT 2025 | Episode 6: The Science of the', href: '/podcast/beat-2025-ep6-2' },
//         { id: '3', image: '/EFT.png', title: 'BEAT 2025 | Episode 6: The Science of the', href: '/podcast/beat-2025-ep6-3' },
//         { id: '4', image: '/EFT.png', title: 'BEAT 2025 | Episode 6: The Science of the', href: '/podcast/beat-2025-ep6-4' },
//     ],
//     events: [
//         { id: '1', image: '/ACC-2.png', title: 'BEAT 2025', subtitle: 'Cardiovascular Summit', href: '/events/beat-2025' },
//         { id: '2', image: '/ACC1.png', title: 'BEAT 2025', subtitle: 'Cardiac Excellence Awards', href: '/events/cardiac-awards' },
//     ],
//     exclusives: [],
//     vohTv: [],
// };

// interface SearchPageProps {
//     isOpen: boolean;
//     onClose: () => void;
//     initialQuery?: string;
// }

// const SearchPage: React.FC<SearchPageProps> = ({ isOpen, onClose, initialQuery = '' }) => {
//     const [searchQuery, setSearchQuery] = useState(initialQuery);
//     const [results, setResults] = useState<SearchResults | null>(null);
//     const [isLoading, setIsLoading] = useState(false);
//     const [hasSearched, setHasSearched] = useState(false);
//     const inputRef = useRef<HTMLInputElement>(null);

//     // Focus input when opened
//     useEffect(() => {
//         if (isOpen && inputRef.current) {
//             setTimeout(() => inputRef.current?.focus(), 100);
//         }
//     }, [isOpen]);

//     // Set initial query
//     useEffect(() => {
//         if (initialQuery) {
//             setSearchQuery(initialQuery);
//             performSearch(initialQuery);
//         }
//     }, [initialQuery]);

//     // Perform search
//     const performSearch = async (query: string) => {
//         if (!query.trim()) {
//             setResults(null);
//             setHasSearched(false);
//             return;
//         }

//         setIsLoading(true);
//         setHasSearched(true);

//         // Simulate API call - Replace with actual API
//         await new Promise(resolve => setTimeout(resolve, 500));

//         // Filter mock data based on query
//         const filteredResults: SearchResults = {
//             news: mockSearchData.news.filter(item =>
//                 item.title.toLowerCase().includes(query.toLowerCase()) ||
//                 item.category.toLowerCase().includes(query.toLowerCase())
//             ),
//             podcast: mockSearchData.podcast.filter(item =>
//                 item.title.toLowerCase().includes(query.toLowerCase())
//             ),
//             events: mockSearchData.events.filter(item =>
//                 item.title.toLowerCase().includes(query.toLowerCase()) ||
//                 item.subtitle.toLowerCase().includes(query.toLowerCase())
//             ),
//             exclusives: mockSearchData.exclusives.filter(item =>
//                 item.title.toLowerCase().includes(query.toLowerCase())
//             ),
//             vohTv: mockSearchData.vohTv.filter(item =>
//                 item.title.toLowerCase().includes(query.toLowerCase())
//             ),
//         };

//         setResults(filteredResults);
//         setIsLoading(false);
//     };

//     // Handle search submission
//     const handleSearch = (e: React.FormEvent) => {
//         e.preventDefault();
//         performSearch(searchQuery);
//     };

//     // Handle input change with debounce
//     useEffect(() => {
//         const timer = setTimeout(() => {
//             if (searchQuery.trim()) {
//                 performSearch(searchQuery);
//             }
//         }, 300);

//         return () => clearTimeout(timer);
//     }, [searchQuery]);

//     // Close on escape
//     useEffect(() => {
//         const handleEscape = (e: KeyboardEvent) => {
//             if (e.key === 'Escape') {
//                 onClose();
//             }
//         };

//         if (isOpen) {
//             document.addEventListener('keydown', handleEscape);
//             document.body.style.overflow = 'hidden';
//         }

//         return () => {
//             document.removeEventListener('keydown', handleEscape);
//             document.body.style.overflow = 'unset';
//         };
//     }, [isOpen, onClose]);

//     if (!isOpen) return null;

//     // Horizontal scroll component for sections
//     const HorizontalScrollSection = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
//         const scrollRef = useRef<HTMLDivElement>(null);

//         const scroll = (direction: 'left' | 'right') => {
//             if (scrollRef.current) {
//                 const scrollAmount = 300;
//                 scrollRef.current.scrollBy({
//                     left: direction === 'left' ? -scrollAmount : scrollAmount,
//                     behavior: 'smooth'
//                 });
//             }
//         };

//         return (
//             <div className="relative group">
//                 <button
//                     onClick={() => scroll('left')}
//                     className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white shadow-lg rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
//                 >
//                     <FaChevronLeft className="w-3 h-3 text-gray-600" />
//                 </button>
//                 <div
//                     ref={scrollRef}
//                     className={`flex gap-4 overflow-x-auto scrollbar-hide pb-2 ${className}`}
//                     style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
//                 >
//                     {children}
//                 </div>
//                 <button
//                     onClick={() => scroll('right')}
//                     className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white shadow-lg rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
//                 >
//                     <FaChevronRight className="w-3 h-3 text-gray-600" />
//                 </button>
//             </div>
//         );
//     };

//     return (
//         <div className="fixed inset-0 z-[100] bg-white overflow-y-auto" style={{ fontFamily: "var(--font-poppins)" }}>
//             {/* Search Navbar */}
//             <div className="sticky top-0 bg-white border-b border-gray-200 z-50">
//                 {/* Top gradient bar - same as main navbar */}
//                 <div className="w-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] py-1">
//                     <div className="max-w-full px-4 md:px-8 lg:px-14 mx-auto flex justify-between items-center">
//                         {/* Auth Buttons */}
//                         <div className="flex items-center gap-2">
//                             <a href="/login" className="px-2 py-1 bg-transparent text-white rounded-lg text-[10px] font-bold border border-white hover:bg-white hover:text-[#1D9AEC] transition-colors">
//                                 LOGIN
//                             </a>
//                             <a href="/signup" className="px-2 py-1 bg-white text-[#1D9AEC] rounded-lg text-[10px] font-bold border border-white hover:bg-transparent hover:text-white transition-colors">
//                                 SIGNUP
//                             </a>
//                         </div>

//                         {/* Social Icons */}
//                         <div className="flex items-center gap-3">
//                             {[
//                                 { color: '#1877F2', icon: 'fb' },
//                                 { gradient: true, icon: 'ig' },
//                                 { color: '#FF0000', icon: 'yt' },
//                                 { color: '#000000', icon: 'x' },
//                                 { color: '#0A66C2', icon: 'li' },
//                             ].map((social, i) => (
//                                 <div
//                                     key={i}
//                                     className={`w-6 h-6 rounded-full ${social.gradient ? 'bg-gradient-to-tr from-[#FCAF45] via-[#E1306C] to-[#833AB4]' : ''}`}
//                                     style={!social.gradient ? { backgroundColor: social.color } : {}}
//                                 />
//                             ))}
//                         </div>
//                     </div>
//                 </div>

//                 {/* Logo */}
//                 <div className="flex justify-center py-2 border-b border-gray-100">
//                     <Link href="/" onClick={onClose}>
//                         <Image
//                             src="/NewWebsiteLogo.jpg"
//                             alt="VOH Logo"
//                             width={140}
//                             height={50}
//                             className="h-14 w-auto"
//                         />
//                     </Link>
//                 </div>

//                 {/* Search Bar Row */}
//                 <div className="flex items-center gap-4 px-4 md:px-8 lg:px-16 py-3">
//                     {/* Home Icon */}
//                     <Link href="/" onClick={onClose} className="shrink-0">
//                         <Image
//                             src="/home.png"
//                             alt="Home"
//                             width={22}
//                             height={22}
//                         />
//                     </Link>

//                     {/* Full Width Search Bar */}
//                     <form onSubmit={handleSearch} className="flex-1 relative">
//                         <input
//                             ref={inputRef}
//                             type="text"
//                             placeholder="Search...."
//                             value={searchQuery}
//                             onChange={(e) => setSearchQuery(e.target.value)}
//                             className="w-full px-4 py-2 pr-24 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D9AEC] focus:border-transparent text-sm"
//                         />
//                         <button
//                             type="submit"
//                             className="absolute right-0 top-0 h-full px-4 bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] text-white text-sm font-medium rounded-r-lg hover:opacity-90 transition-opacity flex items-center gap-2"
//                         >
//                             Search →
//                         </button>
//                     </form>

//                     {/* Close Button */}
//                     <button
//                         onClick={onClose}
//                         className="shrink-0 px-4 py-2 text-gray-500 hover:text-gray-700 text-sm font-medium"
//                     >
//                         ✕ Close
//                     </button>
//                 </div>
//             </div>

//             {/* Search Results Content */}
//             <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-8">
//                 {/* Search Title */}
//                 {hasSearched && searchQuery && (
//                     <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 text-center mb-8">
//                         Search for "<span className="text-[#1D9AEC]">{searchQuery}</span>"
//                     </h1>
//                 )}

//                 {/* Loading State */}
//                 {isLoading && (
//                     <div className="flex items-center justify-center py-20">
//                         <div className="w-10 h-10 border-4 border-[#1D9AEC] border-t-transparent rounded-full animate-spin" />
//                     </div>
//                 )}

//                 {/* Results */}
//                 {!isLoading && results && (
//                     <div className="space-y-10">
//                         {/* News Section */}
//                         {results.news.length > 0 && (
//                             <section>
//                                 <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
//                                     News
//                                 </h2>
//                                 <HorizontalScrollSection>
//                                     {results.news.map((item) => (
//                                         <Link
//                                             key={item.id}
//                                             href={item.href}
//                                             onClick={onClose}
//                                             className="shrink-0 w-[200px] group"
//                                         >
//                                             <div className="flex gap-3">
//                                                 <div className="relative w-20 h-16 rounded-lg overflow-hidden shrink-0">
//                                                     <Image
//                                                         src={item.image}
//                                                         alt={item.title}
//                                                         fill
//                                                         className="object-cover"
//                                                     />
//                                                 </div>
//                                                 <div className="flex-1 min-w-0">
//                                                     <span className="inline-block px-2 py-0.5 text-[9px] font-medium text-white bg-[#1D9AEC] rounded mb-1">
//                                                         {item.category}
//                                                     </span>
//                                                     <h3 className="text-xs font-medium text-gray-800 line-clamp-2 group-hover:text-[#1D9AEC] transition-colors">
//                                                         {item.title}
//                                                     </h3>
//                                                 </div>
//                                             </div>
//                                         </Link>
//                                     ))}
//                                 </HorizontalScrollSection>
//                             </section>
//                         )}

//                         {/* Podcast Section */}
//                         {results.podcast.length > 0 && (
//                             <section>
//                                 <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
//                                     Podcast
//                                 </h2>
//                                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
//                                     {results.podcast.map((item) => (
//                                         <Link
//                                             key={item.id}
//                                             href={item.href}
//                                             onClick={onClose}
//                                             className="group"
//                                         >
//                                             <div className="relative aspect-video rounded-lg overflow-hidden mb-2">
//                                                 <Image
//                                                     src={item.image}
//                                                     alt={item.title}
//                                                     fill
//                                                     className="object-cover group-hover:scale-105 transition-transform duration-300"
//                                                 />
//                                             </div>
//                                             <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
//                                                 <span className="text-[#1D9AEC] font-bold">BEAT </span>
//                                                 {item.title.replace('BEAT ', '')}
//                                             </h3>
//                                         </Link>
//                                     ))}
//                                 </div>
//                             </section>
//                         )}

//                         {/* Events Section */}
//                         {results.events.length > 0 && (
//                             <section>
//                                 <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
//                                     Events
//                                 </h2>
//                                 <div className="flex gap-4 flex-wrap">
//                                     {results.events.map((item) => (
//                                         <Link
//                                             key={item.id}
//                                             href={item.href}
//                                             onClick={onClose}
//                                             className="group w-[150px]"
//                                         >
//                                             <div className="relative aspect-[4/5] rounded-lg overflow-hidden mb-2">
//                                                 <Image
//                                                     src={item.image}
//                                                     alt={item.title}
//                                                     fill
//                                                     className="object-cover group-hover:scale-105 transition-transform duration-300"
//                                                 />
//                                             </div>
//                                             <h3 className="text-sm font-medium">
//                                                 <span className="text-[#1D9AEC] font-bold">{item.title}</span>
//                                                 <span className="text-gray-600"> : {item.subtitle}</span>
//                                             </h3>
//                                         </Link>
//                                     ))}
//                                 </div>
//                             </section>
//                         )}

//                         {/* Exclusives Section */}
//                         <section>
//                             <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
//                                 Exclusives
//                             </h2>
//                             {results.exclusives.length > 0 ? (
//                                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
//                                     {results.exclusives.map((item) => (
//                                         <Link
//                                             key={item.id}
//                                             href={item.href}
//                                             onClick={onClose}
//                                             className="group"
//                                         >
//                                             <div className="relative aspect-video rounded-lg overflow-hidden mb-2">
//                                                 <Image
//                                                     src={item.image}
//                                                     alt={item.title}
//                                                     fill
//                                                     className="object-cover"
//                                                 />
//                                             </div>
//                                             <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
//                                                 {item.title}
//                                             </h3>
//                                         </Link>
//                                     ))}
//                                 </div>
//                             ) : (
//                                 <p className="text-center text-gray-500 py-4">
//                                     No exclusives found for '<span className="text-[#1D9AEC]">{searchQuery}</span>'
//                                 </p>
//                             )}
//                         </section>

//                         {/* VOH TV Section */}
//                         <section>
//                             <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
//                                 VOH TV
//                             </h2>
//                             {results.vohTv.length > 0 ? (
//                                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
//                                     {results.vohTv.map((item) => (
//                                         <Link
//                                             key={item.id}
//                                             href={item.href}
//                                             onClick={onClose}
//                                             className="group"
//                                         >
//                                             <div className="relative aspect-video rounded-lg overflow-hidden mb-2">
//                                                 <Image
//                                                     src={item.image}
//                                                     alt={item.title}
//                                                     fill
//                                                     className="object-cover"
//                                                 />
//                                             </div>
//                                             <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
//                                                 {item.title}
//                                             </h3>
//                                         </Link>
//                                     ))}
//                                 </div>
//                             ) : (
//                                 <p className="text-center text-gray-500 py-4">
//                                     No exclusives found for '<span className="text-[#1D9AEC]">{searchQuery}</span>'
//                                 </p>
//                             )}
//                         </section>
//                     </div>
//                 )}

//                 {/* Initial State - No Search Yet */}
//                 {!isLoading && !hasSearched && (
//                     <div className="text-center py-20">
//                         <FaSearch className="w-16 h-16 text-gray-300 mx-auto mb-4" />
//                         <h2 className="text-xl font-semibold text-gray-600 mb-2">
//                             Start searching
//                         </h2>
//                         <p className="text-gray-400">
//                             Enter keywords to find news, podcasts, events, and more
//                         </p>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default SearchPage;









'use client';

import React, { useState, useEffect, useRef } from 'react';
import { FaSearch, FaChevronLeft, FaChevronRight, FaFacebook, FaInstagram, FaYoutube, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import Image from 'next/image';
import Link from 'next/link';

// Types for search results
interface NewsResult {
    id: string;
    image: string;
    category: string;
    title: string;
    href: string;
}

interface PodcastResult {
    id: string;
    image: string;
    title: string;
    href: string;
}

interface EventResult {
    id: string;
    image: string;
    title: string;
    subtitle: string;
    href: string;
}

interface ExclusiveResult {
    id: string;
    image: string;
    title: string;
    href: string;
}

interface VohTvResult {
    id: string;
    image: string;
    title: string;
    href: string;
}

interface SearchResults {
    news: NewsResult[];
    podcast: PodcastResult[];
    events: EventResult[];
    exclusives: ExclusiveResult[];
    vohTv: VohTvResult[];
}

// Mock data - Replace with actual API calls
const mockSearchData: SearchResults = {
    news: [
        { id: '1', image: '/ACC-2.png', category: 'Healthtech', title: '12 Apollo Experts Featured in Stanford\'s', href: '/news/apollo-experts' },
        { id: '2', image: '/ACC1.png', category: 'Healthtech', title: '12 Apollo Experts Featured in Stanford\'s', href: '/news/apollo-experts-2' },
        { id: '3', image: '/ACC-2.png', category: 'Healthtech', title: '12 Apollo Experts Featured in Stanford\'s', href: '/news/apollo-experts-3' },
        { id: '4', image: '/ACC1.png', category: 'Healthtech', title: '12 Apollo Experts Featured in Stanford\'s', href: '/news/apollo-experts-4' },
        { id: '5', image: '/ACC-2.png', category: 'Healthtech', title: '12 Apollo Experts Featured in Stanford\'s', href: '/news/apollo-experts-5' },
    ],
    podcast: [
        { id: '1', image: '/EFT.png', title: 'BEAT 2025 | Episode 6: The Science of the', href: '/podcast/beat-2025-ep6' },
        { id: '2', image: '/EFT.png', title: 'BEAT 2025 | Episode 6: The Science of the', href: '/podcast/beat-2025-ep6-2' },
        { id: '3', image: '/EFT.png', title: 'BEAT 2025 | Episode 6: The Science of the', href: '/podcast/beat-2025-ep6-3' },
        { id: '4', image: '/EFT.png', title: 'BEAT 2025 | Episode 6: The Science of the', href: '/podcast/beat-2025-ep6-4' },
    ],
    events: [
        { id: '1', image: '/ACC-2.png', title: 'BEAT 2025', subtitle: 'Cardiovascular Summit', href: '/events/beat-2025' },
        { id: '2', image: '/ACC1.png', title: 'BEAT 2025', subtitle: 'Cardiac Excellence Awards', href: '/events/cardiac-awards' },
    ],
    exclusives: [],
    vohTv: [],
};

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

const SearchPage: React.FC<SearchPageProps> = ({ isOpen, onClose, initialQuery = '' }) => {
    const [searchQuery, setSearchQuery] = useState(initialQuery);
    const [results, setResults] = useState<SearchResults | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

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
            setResults(null);
            setHasSearched(false);
            return;
        }

        setIsLoading(true);
        setHasSearched(true);

        // Simulate API call - Replace with actual API
        await new Promise(resolve => setTimeout(resolve, 500));

        // Filter mock data based on query
        const filteredResults: SearchResults = {
            news: mockSearchData.news.filter(item =>
                item.title.toLowerCase().includes(query.toLowerCase()) ||
                item.category.toLowerCase().includes(query.toLowerCase())
            ),
            podcast: mockSearchData.podcast.filter(item =>
                item.title.toLowerCase().includes(query.toLowerCase())
            ),
            events: mockSearchData.events.filter(item =>
                item.title.toLowerCase().includes(query.toLowerCase()) ||
                item.subtitle.toLowerCase().includes(query.toLowerCase())
            ),
            exclusives: mockSearchData.exclusives.filter(item =>
                item.title.toLowerCase().includes(query.toLowerCase())
            ),
            vohTv: mockSearchData.vohTv.filter(item =>
                item.title.toLowerCase().includes(query.toLowerCase())
            ),
        };

        setResults(filteredResults);
        setIsLoading(false);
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
        }, 300);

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
                {/* Top gradient bar - same as main navbar */}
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
                            className="absolute right-0 top-0 h-full px-4 bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] text-white text-sm font-medium rounded-r-lg hover:opacity-90 transition-opacity flex items-center gap-2"
                        >
                            Search →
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
                    <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 text-center mb-8">
                        Search for "<span className="text-[#1D9AEC]">{searchQuery}</span>"
                    </h1>
                )}

                {/* Loading State */}
                {isLoading && (
                    <div className="flex items-center justify-center py-20">
                        <div className="w-10 h-10 border-4 border-[#1D9AEC] border-t-transparent rounded-full animate-spin" />
                    </div>
                )}

                {/* Results */}
                {!isLoading && results && (
                    <div className="space-y-10">
                        {/* News Section */}
                        {results.news.length > 0 && (
                            <section>
                                <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                                    News
                                </h2>
                                <HorizontalScrollSection>
                                    {results.news.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={item.href}
                                            onClick={onClose}
                                            className="shrink-0 w-[200px] group"
                                        >
                                            <div className="flex gap-3">
                                                <div className="relative w-20 h-16 rounded-lg overflow-hidden shrink-0">
                                                    <Image
                                                        src={item.image}
                                                        alt={item.title}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <span className="inline-block px-2 py-0.5 text-[9px] font-medium text-white bg-[#1D9AEC] rounded mb-1">
                                                        {item.category}
                                                    </span>
                                                    <h3 className="text-xs font-medium text-gray-800 line-clamp-2 group-hover:text-[#1D9AEC] transition-colors">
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
                        {results.podcast.length > 0 && (
                            <section>
                                <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                                    Podcast
                                </h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                    {results.podcast.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={item.href}
                                            onClick={onClose}
                                            className="group"
                                        >
                                            <div className="relative aspect-video rounded-lg overflow-hidden mb-2">
                                                <Image
                                                    src={item.image}
                                                    alt={item.title}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                            </div>
                                            <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
                                                <span className="text-[#1D9AEC] font-bold">BEAT </span>
                                                {item.title.replace('BEAT ', '')}
                                            </h3>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Events Section */}
                        {results.events.length > 0 && (
                            <section>
                                <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                                    Events
                                </h2>
                                <div className="flex gap-4 flex-wrap">
                                    {results.events.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={item.href}
                                            onClick={onClose}
                                            className="group w-[150px]"
                                        >
                                            <div className="relative aspect-[4/5] rounded-lg overflow-hidden mb-2">
                                                <Image
                                                    src={item.image}
                                                    alt={item.title}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                            </div>
                                            <h3 className="text-sm font-medium">
                                                <span className="text-[#1D9AEC] font-bold">{item.title}</span>
                                                <span className="text-gray-600"> : {item.subtitle}</span>
                                            </h3>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Exclusives Section */}
                        <section>
                            <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                                Exclusives
                            </h2>
                            {results.exclusives.length > 0 ? (
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                    {results.exclusives.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={item.href}
                                            onClick={onClose}
                                            className="group"
                                        >
                                            <div className="relative aspect-video rounded-lg overflow-hidden mb-2">
                                                <Image
                                                    src={item.image}
                                                    alt={item.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
                                                {item.title}
                                            </h3>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-center text-gray-500 py-4">
                                    No exclusives found for '<span className="text-[#1D9AEC]">{searchQuery}</span>'
                                </p>
                            )}
                        </section>

                        {/* VOH TV Section */}
                        <section>
                            <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                                VOH TV
                            </h2>
                            {results.vohTv.length > 0 ? (
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                    {results.vohTv.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={item.href}
                                            onClick={onClose}
                                            className="group"
                                        >
                                            <div className="relative aspect-video rounded-lg overflow-hidden mb-2">
                                                <Image
                                                    src={item.image}
                                                    alt={item.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
                                                {item.title}
                                            </h3>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-center text-gray-500 py-4">
                                    No VOH TV found for '<span className="text-[#1D9AEC]">{searchQuery}</span>'
                                </p>
                            )}
                        </section>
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