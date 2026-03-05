'use client';

import React, { useState, useEffect, useRef } from 'react';
import { FaFacebook, FaInstagram, FaYoutube, FaSearch, FaLinkedin, FaPlus, FaMinus, FaChevronRight, FaExternalLinkAlt } from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";
import SearchPage from './SearchPage';
import { useSectionsWithSubsections } from '@/hooks/useSections';
import { useRouter, usePathname } from 'next/navigation';

// ---- Types ----
type Subsection = {
    id: number;
    name: string;
    slug: string;
    display_order: number;
    is_external?: boolean;
    external_url?: string | null;
    description?: string | null;
};

type NavItem = {
    id: number;
    name: string;
    slug: string;
    href: string;
    hasDropdown: boolean;
    isExternal: boolean;
    isSection: boolean;
    subsections: Subsection[];
};

// ---- Sub-components (outside Navbar to avoid re-creation on render) ----
const HamburgerIcon = ({ isOpen }: { isOpen: boolean }) => (
    <div className="flex flex-col justify-center items-center w-8 h-8 cursor-pointer">
        <span className={`block w-7 h-[3px] rounded-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
        <span className={`block w-7 h-[3px] rounded-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] my-[5px] transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
        <span className={`block w-7 h-[3px] rounded-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
    </div>
);

const DesktopDropdown = ({
    item,
    onMouseEnter,
    onMouseLeave,
}: {
    item: NavItem;
    onMouseEnter: (name: string) => void;
    onMouseLeave: () => void;
}) => {
    if (!item.subsections || item.subsections.length === 0) return null;
    const sortedSubsections = [...item.subsections].sort((a, b) => a.display_order - b.display_order);
    return (
        <div
            className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50"
            onMouseEnter={() => onMouseEnter(item.name)}
            onMouseLeave={onMouseLeave}
        >
            <div className="bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.25)] border border-gray-100 overflow-hidden min-w-[280px]">
                <div className="bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] px-5 py-3">
                    <h3 className="text-white font-semibold text-sm tracking-wide flex items-center gap-2">
                        {item.name}
                    </h3>
                </div>
                <div className="py-2">
                    {sortedSubsections.map((subsection) => {
                        const href = subsection.is_external && subsection.external_url
                            ? subsection.external_url
                            : `/${item.href.split('/').pop()}/${subsection.slug}`;
                        const inner = (
                            <>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                                        <span className="text-gray-800 font-medium text-sm group-hover:text-[#1D9AEC] transition-colors duration-200">
                                            {subsection.name}
                                        </span>
                                        {subsection.is_external && (
                                            <FaExternalLinkAlt className="w-2.5 h-2.5 text-gray-400 group-hover:text-[#1D9AEC]" />
                                        )}
                                    </div>
                                    {subsection.description && (
                                        <p className="text-xs text-gray-500 mt-0.5 ml-4">{subsection.description}</p>
                                    )}
                                </div>
                                <FaChevronRight className="w-3 h-3 text-gray-300 group-hover:text-[#1BC0A8] group-hover:translate-x-1 transition-all duration-200" />
                            </>
                        );
                        const cls = "group flex items-center px-5 py-3 hover:bg-gradient-to-r hover:from-[#1D9AEC]/5 hover:to-[#1BC0A8]/5 transition-all duration-200";
                        return subsection.is_external ? (
                            <a key={subsection.id} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                        ) : (
                            <Link key={subsection.id} href={href} className={cls}>{inner}</Link>
                        );
                    })}
                </div>
                <div className="border-t border-gray-100 px-5 py-3 bg-gray-50/50">
                    <Link
                        href={item.href}
                        className="text-xs font-medium text-[#1D9AEC] hover:text-[#1BC0A8] transition-colors flex items-center gap-1"
                    >
                        View All {item.name}
                        <FaChevronRight className="w-2.5 h-2.5" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

const MobileDropdown = ({
    item,
    onCloseMobile,
}: {
    item: NavItem;
    onCloseMobile: () => void;
}) => {
    if (!item.subsections || item.subsections.length === 0) return null;
    const sortedSubsections = [...item.subsections].sort((a, b) => a.display_order - b.display_order);
    return (
        <div className="bg-gradient-to-r from-[#1D9AEC]/5 to-[#1BC0A8]/5 rounded-lg mt-1 overflow-hidden">
            {sortedSubsections.map((subsection) => {
                const href = subsection.is_external && subsection.external_url
                    ? subsection.external_url
                    : `/${item.slug}/${subsection.slug}`;
                const inner = (
                    <>
                        <div>
                            <span className="text-gray-700 font-medium text-sm flex items-center gap-2">
                                {subsection.name}
                                {subsection.is_external && <FaExternalLinkAlt className="w-2.5 h-2.5 text-gray-400" />}
                            </span>
                            {subsection.description && <p className="text-gray-400 text-xs mt-0.5">{subsection.description}</p>}
                        </div>
                        <FaChevronRight className="w-3 h-3 text-gray-400" />
                    </>
                );
                const cls = "flex items-center justify-between py-3 px-4 border-b border-gray-100 last:border-b-0 hover:bg-white/50 transition-colors";
                return subsection.is_external ? (
                    <a key={subsection.id} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                ) : (
                    <Link key={subsection.id} href={href} onClick={onCloseMobile} className={cls}>{inner}</Link>
                );
            })}
            <Link
                href={item.href}
                onClick={onCloseMobile}
                className="flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] text-white text-sm font-medium"
            >
                View All {item.name}
                <FaChevronRight className="w-3 h-3" />
            </Link>
        </div>
    );
};

const Navbar = () => {
    const router = useRouter();
    const pathname = usePathname();
    const [searchQuery, setSearchQuery] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [mobileExpandedItem, setMobileExpandedItem] = useState<string | null>(null);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchInitialQuery, setSearchInitialQuery] = useState('');
    const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const userMenuRef = useRef<HTMLDivElement>(null);
    const [loggedInUser, setLoggedInUser] = useState<{ name: string } | null>(() => {
        if (typeof window === 'undefined') return null;
        try {
            const userData = localStorage.getItem('user');
            return userData ? JSON.parse(userData) : null;
        } catch { return null; }
    });
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    // Sync user state when auth changes (login/signup without remount)
    useEffect(() => {
        const handleAuthChange = () => {
            const userData = localStorage.getItem('user');
            if (userData) {
                try { setLoggedInUser(JSON.parse(userData)); } catch { setLoggedInUser(null); }
            } else {
                setLoggedInUser(null);
            }
        };
        window.addEventListener('auth:changed', handleAuthChange);
        return () => window.removeEventListener('auth:changed', handleAuthChange);
    }, []);

    // Close user menu on outside click
    useEffect(() => {
        const handleOutside = (e: MouseEvent) => {
            if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
                setUserMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleOutside);
        return () => document.removeEventListener('mousedown', handleOutside);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
        setLoggedInUser(null);
        setUserMenuOpen(false);
        router.push('/');
    };

    // Fetch sections with subsections from API - 100% DYNAMIC
    const { sections, loading: sectionsLoading } = useSectionsWithSubsections();

    // Build navigation items from API data ONLY - NO HARDCODED DATA
    const navItems: NavItem[] = React.useMemo(() => {
        return sections.map(section => {
            const hasSubsections = (section.subsections?.length ?? 0) > 0;
            return {
                id: section.id,
                name: section.name,
                slug: section.slug,
                href: `/${section.slug}`,
                hasDropdown: hasSubsections,
                isExternal: false,
                isSection: true,
                subsections: section.subsections || [],
            };
        });
    }, [sections]);

    useEffect(() => {
        const handleScroll = () => {
            if (typeof window !== 'undefined' && window.scrollY > 100) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        if (typeof window !== 'undefined') {
            window.addEventListener('scroll', handleScroll);
            return () => window.removeEventListener('scroll', handleScroll);
        }
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest('.dropdown-container')) {
                setActiveDropdown(null);
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const handleSearchFocus = () => {
        setSearchInitialQuery(searchQuery);
        setIsSearchOpen(true);
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchQuery(value);
        if (value.length > 0 && !isSearchOpen) {
            setSearchInitialQuery(value);
            setIsSearchOpen(true);
        }
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            setSearchInitialQuery(searchQuery);
            setIsSearchOpen(true);
        }
    };

    const handleSearchClose = () => {
        setIsSearchOpen(false);
        setSearchQuery('');
        setSearchInitialQuery('');
    };

    const isActive = (href: string) => {
        return pathname === href || pathname?.startsWith(href + '/');
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        setMobileExpandedItem(null);
    };

    const handleMouseEnter = (itemName: string) => {
        if (dropdownTimeoutRef.current) {
            clearTimeout(dropdownTimeoutRef.current);
        }
        setActiveDropdown(itemName);
    };

    const handleMouseLeave = () => {
        dropdownTimeoutRef.current = setTimeout(() => {
            setActiveDropdown(null);
        }, 150);
    };

    const toggleMobileDropdown = (itemName: string) => {
        setMobileExpandedItem(mobileExpandedItem === itemName ? null : itemName);
    };

    const socialLinks = [
        { Icon: FaFacebook, url: 'https://www.facebook.com/vohglobal', bgColor: '#1877F2' },
        { Icon: FaInstagram, url: 'https://www.instagram.com/vohglobal/?igshid=NDk5N2NlZjQ%3D', gradient: true },
        { Icon: FaYoutube, url: 'https://www.youtube.com/@VoiceofHealthcare', bgColor: '#FF0000' },
        { Icon: FaXTwitter, url: 'https://x.com/vohglobal', bgColor: '#000000' },
        { Icon: FaLinkedin, url: 'https://www.linkedin.com/company/vohglobal/?viewAsMember=true', bgColor: '#0A66C2' },
    ];

    return (
        <>
            <nav className="w-full bg-white">
                {/* Top Bar */}
                <div className="hidden lg:block w-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] py-1" style={{ fontFamily: "var(--font-ibm)" }}>
                    <div className="max-w-full px-4 md:px-8 lg:px-14 mx-auto flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            {loggedInUser ? (
                                <div className="relative" ref={userMenuRef}>
                                    <button
                                        onClick={() => setUserMenuOpen(!userMenuOpen)}
                                        className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-white/20 transition-colors"
                                    >
                                        <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                                            <span className="text-[#1D9AEC] text-xs font-bold">
                                                {(loggedInUser.name ?? '?').charAt(0).toUpperCase()}
                                            </span>
                                        </div>
                                        <span className="text-white text-[10px] font-semibold max-w-[80px] truncate">
                                            {loggedInUser.name?.split(' ')[0]}
                                        </span>
                                    </button>
                                    {userMenuOpen && (
                                        <div className="absolute left-0 top-full mt-1 bg-white rounded-xl shadow-lg border border-gray-100 py-2 min-w-[150px] z-50">
                                            <p className="px-4 py-2 text-xs text-gray-500 border-b border-gray-100 truncate font-medium">
                                                {loggedInUser.name}
                                            </p>
                                            <button
                                                onClick={handleLogout}
                                                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                            >
                                                Logout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <>
                                    <Link href="/login" className="px-2 py-1 bg-transparent text-white rounded-lg text-[10px] font-bold border border-white hover:bg-white hover:text-[#1D9AEC] transition-colors">
                                        LOGIN
                                    </Link>
                                    <Link href="/sign-up" className="px-2 py-1 bg-white text-[#1D9AEC] rounded-lg text-[10px] font-bold border border-white hover:bg-transparent hover:text-white transition-colors">
                                        SIGNUP
                                    </Link>
                                </>
                            )}
                        </div>
                        <div className="flex items-center gap-3">
                            {socialLinks.map(({ Icon, url, bgColor, gradient }, index) => (
                                <a key={index} href={url} target="_blank" rel="noopener noreferrer" className="group">
                                    <div
                                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 ${gradient ? 'bg-gradient-to-tr from-[#FCAF45] via-[#E1306C] to-[#833AB4]' : ''}`}
                                        style={!gradient ? { backgroundColor: bgColor } : {}}
                                    >
                                        <Icon className="w-4 h-4 text-white" />
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Logo Section - Desktop Only */}
                <div className="hidden lg:block w-full bg-white shadow-sm">
                    <div className="max-w-full mx-auto px-4 md:px-8 lg:px-20">
                        <div className="flex justify-center py-2">
                            <Link href="/">
                                <Image src="/NewWebsiteLogo.jpg" alt="VOH Logo" width={200} height={56} className="mx-auto h-14 w-auto" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Mobile & Tablet Header */}
                <div className="lg:hidden sticky top-0 left-0 right-0 z-50 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
                    <div className="flex items-center justify-between px-4 md:px-8 py-3 md:py-4">
                        <Link href="/">
                            <Image src="/NewWebsiteLogo.jpg" alt="VOH Logo" width={160} height={48} className="h-8 md:h-12 w-auto" />
                        </Link>
                        <div className="flex items-center gap-2">
                            {/* <button
                                onClick={() => setIsSearchOpen(true)}
                                className="p-2 text-gray-600 hover:text-[#1D9AEC] transition-colors"
                            >
                                <FaSearch size={20} />
                            </button> */}
                            <button onClick={toggleMobileMenu} className="p-2 focus:outline-none" aria-label="Toggle menu">
                                <HamburgerIcon isOpen={isMobileMenuOpen} />
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu Dropdown */}
                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-[80vh] opacity-100 overflow-y-auto' : 'max-h-0 opacity-0'}`}>
                        <div className="px-4 md:px-8 py-4 bg-white border-t border-gray-100">
                            <div className="flex flex-col space-y-1">
                                {sectionsLoading ? (
                                    <div className="py-4 text-center text-gray-500">Loading sections...</div>
                                ) : (
                                    navItems.map((item) => (
                                        <div key={item.id}>
                                            {item.hasDropdown ? (
                                                <>
                                                    <div className={`flex items-center justify-between rounded-lg hover:bg-gray-50 transition-colors ${isActive(item.href) ? 'bg-gray-50' : ''}`}>
                                                        <Link
                                                            href={item.href}
                                                            onClick={() => setIsMobileMenuOpen(false)}
                                                            className={`flex-1 text-gray-700 hover:text-[#5CC5E5] font-medium text-base py-3 px-2 ${isActive(item.href) ? 'text-[#5CC5E5]' : ''}`}
                                                        >
                                                            {item.name}
                                                        </Link>
                                                        <button
                                                            onClick={() => toggleMobileDropdown(item.name)}
                                                            className="py-3 px-3"
                                                        >
                                                            {mobileExpandedItem === item.name ? (
                                                                <FaMinus className="w-3 h-3 text-[#1BC0A8] transition-all duration-200" />
                                                            ) : (
                                                                <FaPlus className="w-3 h-3 text-gray-400 transition-all duration-200" />
                                                            )}
                                                        </button>
                                                    </div>
                                                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${mobileExpandedItem === item.name ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                                        <MobileDropdown item={item} onCloseMobile={() => setIsMobileMenuOpen(false)} />
                                                    </div>
                                                </>
                                            ) : (
                                                <Link
                                                    href={item.href}
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                    className={`flex items-center justify-between text-gray-700 hover:text-[#5CC5E5] hover:bg-gray-50 font-medium text-base transition-colors py-3 px-2 rounded-lg ${isActive(item.href) ? 'text-[#5CC5E5] bg-gray-50' : ''}`}
                                                >
                                                    {item.name}
                                                </Link>
                                            )}
                                        </div>
                                    ))
                                )}
                            </div>
                            <div className="mt-4 pt-4 border-t border-gray-100">
                                {loggedInUser ? (
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center gap-3 px-2 py-2 bg-gray-50 rounded-lg">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] flex items-center justify-center shrink-0">
                                                <span className="text-white text-sm font-bold">
                                                    {(loggedInUser.name ?? '?').charAt(0).toUpperCase()}
                                                </span>
                                            </div>
                                            <span className="text-gray-800 font-medium text-sm truncate">
                                                {loggedInUser.name}
                                            </span>
                                        </div>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full px-4 py-2.5 bg-red-50 text-red-600 text-center rounded-lg font-medium text-sm border border-red-200 hover:bg-red-100 transition-colors"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-3">
                                        <Link href="/login" className="flex-1 px-4 py-2.5 bg-transparent text-center text-black rounded-lg font-medium text-sm border border-black hover:bg-gray-100 transition-colors">
                                            LOGIN
                                        </Link>
                                        <Link href="/sign-up" className="flex-1 px-4 py-2.5 bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] text-center text-white rounded-lg font-medium text-sm hover:opacity-90 transition-opacity">
                                            SIGNUP
                                        </Link>
                                    </div>
                                )}
                            </div>
                            <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-gray-100">
                                {socialLinks.map(({ Icon, url, bgColor, gradient }, index) => (
                                    <a key={index} href={url} target="_blank" rel="noopener noreferrer" className="group">
                                        <div
                                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 ${gradient ? 'bg-gradient-to-tr from-[#FCAF45] via-[#E1306C] to-[#833AB4]' : ''}`}
                                            style={!gradient ? { backgroundColor: bgColor } : {}}
                                        >
                                            <Icon className="w-4 h-4 text-white" />
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Desktop Navigation Links Section */}
                <div className={`hidden lg:block w-full bg-white shadow-md transition-all duration-300 ${isScrolled ? 'fixed top-0 left-0 right-0 z-50' : 'relative'}`}>
                    <div className="max-w-full mx-auto px-4 md:px-8 lg:px-16">
                        <div className="flex items-center justify-between py-1">
                            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-6 w-full">
                                <Link href="/" className="hover:opacity-90 transition-opacity">
                                    <Image src="/home.png" alt="Home" width={22} height={22} />
                                </Link>

                                <div className="flex items-center justify-center gap-8 ml-24">
                                    {sectionsLoading ? (
                                        <div className="text-gray-500 text-sm">Loading...</div>
                                    ) : (
                                        navItems.map((item) => (
                                            <div
                                                key={item.id}
                                                className="relative dropdown-container"
                                                onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.name)}
                                                onMouseLeave={() => item.hasDropdown && handleMouseLeave()}
                                            >
                                                <Link
                                                    href={item.href}
                                                    className={`relative flex items-center gap-1 text-black hover:text-[#5CC5E5] font-medium text-base transition-colors group whitespace-nowrap cursor-pointer ${isActive(item.href) ? 'text-[#5CC5E5]' : ''}`}
                                                >
                                                    <span className="flex items-center gap-1.5 justify-center align-bottom">
                                                        {item.name}
                                                        {item.hasDropdown && (
                                                            activeDropdown === item.name ? (
                                                                <FaMinus className="w-2.5 h-2.5 transition-all duration-200 inline-block align-middle text-[#1BC0A8]" />
                                                            ) : (
                                                                <FaPlus className="w-2.5 h-2.5 transition-all duration-200 inline-block align-middle" />
                                                            )
                                                        )}
                                                    </span>
                                                    <span className={`absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-[#048DEF] to-[#02BD9A] transition-all duration-300 ${isActive(item.href) ? 'opacity-100' : 'opacity-0'}`} />
                                                    <span className={`absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-[#048DEF] to-[#02BD9A] transform transition-transform duration-300 origin-left ${isActive(item.href) ? 'scale-x-0' : 'scale-x-0 group-hover:scale-x-100'}`} />
                                                </Link>
                                                {item.hasDropdown && activeDropdown === item.name && <DesktopDropdown item={item} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} />}
                                            </div>
                                        ))
                                    )}
                                </div>

                                {/* <form onSubmit={handleSearchSubmit} className="relative">
                                    <input
                                        ref={searchInputRef}
                                        type="text"
                                        placeholder="Search...."
                                        value={searchQuery}
                                        onChange={handleSearchChange}
                                        onFocus={handleSearchFocus}
                                        className="w-56 px-3 pr-10 py-1.5 border border-black rounded-full focus:outline-none focus:ring-2 focus:ring-[#5CC5E5] focus:border-transparent text-sm"
                                    />
                                    <button
                                        type="submit"
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#5CC5E5] hover:text-[#4AB5D5] transition-colors"
                                    >
                                        <FaSearch size={16} />
                                    </button>
                                </form> */}
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* <SearchPage
                isOpen={isSearchOpen}
                onClose={handleSearchClose}
                initialQuery={searchInitialQuery}
            /> */}
        </>
    );
};

export default Navbar;