// 'use client';

// import React, { useState, useEffect } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import { usePathname } from 'next/navigation';
// import { FaTwitter, FaFacebook, FaInstagram, FaYoutube, FaSearch, FaHome } from 'react-icons/fa';

// const Navbar = () => {
//     const pathname = usePathname();
//     const [searchQuery, setSearchQuery] = useState('');
//     const [isScrolled, setIsScrolled] = useState(false);

//     useEffect(() => {
//         const handleScroll = () => {
//             if (window.scrollY > 100) {
//                 setIsScrolled(true);
//             } else {
//                 setIsScrolled(false);
//             }
//         };

//         window.addEventListener('scroll', handleScroll);
//         return () => window.removeEventListener('scroll', handleScroll);
//     }, []);

//     const navItems = [
//         { name: 'News', href: '/news', hasDropdown: true },
//         { name: 'Podcast', href: '/podcast', hasDropdown: false },
//         { name: 'Insights', href: '/insights', hasDropdown: false },
//         { name: 'VOH Exclusive', href: '/voh-exclusive', hasDropdown: true },
//         { name: 'VOH Tv', href: '/voh-tv', hasDropdown: true },
//         { name: 'Events', href: '/events', hasDropdown: true },
//         { name: 'Impact Reports', href: '/impact-reports', hasDropdown: true },
//         { name: 'Careers', href: '/careers', hasDropdown: false },
//     ];

//     const handleSearch = (e: React.FormEvent) => {
//         e.preventDefault();
//         console.log('Searching for:', searchQuery);
//     };

//     const isActive = (href: string) => {
//         return pathname === href || pathname?.startsWith(href + '/');
//     };

//     return (
//         <nav className="w-full bg-white">
//             {/* Top Bar with Social Media and Auth Buttons */}
//             <div className="w-full bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8] py-1">
//                 <div className="max-w-full px-14 mx-auto flex justify-between items-center">
//                     {/* Social Media Icons */}
//                     <div className="flex items-center gap-4">
//                         <Link
//                             href="https://twitter.com"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-white hover:text-gray-200 transition-colors"
//                         >
//                             <FaTwitter size={20} />
//                         </Link>
//                         <Link
//                             href="https://facebook.com"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-white hover:text-gray-200 transition-colors"
//                         >
//                             <FaFacebook size={20} />
//                         </Link>
//                         <Link
//                             href="https://instagram.com"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-white hover:text-gray-200 transition-colors"
//                         >
//                             <FaInstagram size={20} />
//                         </Link>
//                         <Link
//                             href="https://youtube.com"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-white hover:text-gray-200 transition-colors"
//                         >
//                             <FaYoutube size={20} />
//                         </Link>
//                     </div>

//                     {/* Auth Buttons */}
//                     <div className="flex items-center gap-3">
//                         <Link
//                             href="/login"
//                             className="px-3 py-1 bg-transparent text-black rounded-lg font-medium text-[10px] border border-black hover:bg-gray-100 transition-colors"
//                         >
//                             LOGIN
//                         </Link>
//                         <Link
//                             href="/signup"
//                             className="px-3 py-1 bg-black text-[#1BC0A8] rounded-lg font-medium text-[10px] border border-black hover:bg-[#34495E] transition-colors"
//                         >
//                             SIGNUP
//                         </Link>
//                     </div>
//                 </div>
//             </div>

//             {/* Logo Section - Static */}
//             <div className="w-full bg-white shadow-sm">
//                 <div className="max-w-full mx-auto px-20">
//                     <div className="flex justify-center py-2">
//                         <Link href="/">
//                             <div className="text-center">
//                                 <Image
//                                     src="/NewWebsiteLogo.jpg"
//                                     alt="VOH Logo"
//                                     width={110}
//                                     height={60}
//                                     className="mx-auto"
//                                 />
//                             </div>
//                         </Link>
//                     </div>
//                 </div>
//             </div>

//             {/* Navigation Links Section - Sticky on Scroll */}
//             <div className={`w-full bg-white shadow-md transition-all duration-300 ${isScrolled ? 'fixed top-0 left-0 right-0 z-50' : 'relative'}`}>
//                 <div className="max-w-full mx-auto px-20">
//                     <div className={`grid grid-cols-[auto_1fr_auto] items-center gap-6 transition-all duration-300 ${isScrolled ? 'py-2' : 'py-2'}`}>
//                         {/* Home Icon */}
//                         <Link
//                             href="/"
//                             className="text-[#5CC5E5] hover:text-[#4AB5D5] transition-colors"
//                         >
//                             <FaHome size={24} />
//                         </Link>

//                         {/* Navigation Links */}
//                         <div className="flex items-center justify-center gap-8 ml-24">
//                             {navItems.map((item) => (
//                                 <Link
//                                     key={item.name}
//                                     href={item.href}
//                                     className={`relative text-black hover:text-[#5CC5E5] font-medium text-sm transition-colors group whitespace-nowrap ${isActive(item.href) ? "text-[#5CC5E5]" : ""
//                                         }`}
//                                 >
//                                     {item.name}
//                                     {item.hasDropdown && <span className="ml-1">+</span>}

//                                     {/* ACTIVE underline (always visible when active) */}
//                                     <span
//                                         className={`absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-[#048DEF] to-[#02BD9A] transition-all duration-300 ${isActive(item.href) ? "opacity-100" : "opacity-0"
//                                             }`}
//                                     />

//                                     {/* HOVER gradient underline (only when NOT active) */}
//                                     <span
//                                         className={`absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-[#048DEF] to-[#02BD9A] transform transition-transform duration-300 origin-left ${isActive(item.href) ? "scale-x-0" : "scale-x-0 group-hover:scale-x-100"
//                                             }`}
//                                     />
//                                 </Link>
//                             ))}
//                         </div>


//                         {/* Search Bar */}
//                         <div className="relative">
//                             <input
//                                 type="text"
//                                 placeholder="Search...."
//                                 value={searchQuery}
//                                 onChange={(e) => setSearchQuery(e.target.value)}
//                                 onKeyDown={(e) => {
//                                     if (e.key === 'Enter') {
//                                         handleSearch(e);
//                                     }
//                                 }}
//                                 className="w-56 px-4 pr-10 py-0 border border-black rounded focus:outline-none focus:ring-2 focus:ring-[#5CC5E5] focus:border-transparent"
//                             />
//                             <button
//                                 onClick={handleSearch}
//                                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-black hover:text-[#5CC5E5] transition-colors"
//                             >
//                                 <FaSearch size={16} />
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </nav>
//     );
// };

// export default Navbar;




'use client';

import React, { useState, useEffect } from 'react';
import { FaTwitter, FaFacebook, FaInstagram, FaYoutube, FaSearch, FaHome } from 'react-icons/fa';

const Navbar = () => {
    const [pathname, setPathname] = useState('/');
    const [searchQuery, setSearchQuery] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'News', href: '/news', hasDropdown: true },
        { name: 'Podcast', href: '/podcast', hasDropdown: false },
        { name: 'Insights', href: '/insights', hasDropdown: false },
        { name: 'VOH Exclusive', href: '/voh-exclusive', hasDropdown: true },
        { name: 'VOH Tv', href: '/voh-tv', hasDropdown: true },
        { name: 'Events', href: '/events', hasDropdown: true },
        { name: 'Impact Reports', href: '/impact-reports', hasDropdown: true },
        { name: 'Careers', href: '/careers', hasDropdown: false },
    ];

    const handleSearch = (e: React.FormEvent | React.KeyboardEvent) => {
        e.preventDefault();
        console.log('Searching for:', searchQuery);
    };

    const isActive = (href: string) => {
        return pathname === href || pathname?.startsWith(href + '/');
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    // Custom Hamburger Icon Component
    const HamburgerIcon = ({ isOpen }: { isOpen: boolean }) => (
        <div className="flex flex-col justify-center items-center w-8 h-8 cursor-pointer">
            <span
                className={`block w-7 h-[3px] rounded-full bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8] transition-all duration-300 ${
                    isOpen ? 'rotate-45 translate-y-[7px]' : ''
                }`}
            />
            <span
                className={`block w-7 h-[3px] rounded-full bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8] my-[5px] transition-all duration-300 ${
                    isOpen ? 'opacity-0' : ''
                }`}
            />
            <span
                className={`block w-7 h-[3px] rounded-full bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8] transition-all duration-300 ${
                    isOpen ? '-rotate-45 -translate-y-[7px]' : ''
                }`}
            />
        </div>
    );

    return (
        <nav className="w-full bg-white">
            {/* Top Bar with Social Media and Auth Buttons - Hidden on mobile/tablet */}
            <div className="hidden lg:block w-full bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8] py-1" style={{ fontFamily: "var(--font-ibm)" }}>
                <div className="max-w-full px-4 md:px-8 lg:px-14 mx-auto flex justify-between items-center">
                    {/* Social Media Icons */}
                    <div className="flex items-center gap-2 md:gap-4">
                        <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-gray-200 transition-colors"
                        >
                            <FaTwitter size={20} />
                        </a>
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-gray-200 transition-colors"
                        >
                            <FaFacebook size={20} />
                        </a>
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-gray-200 transition-colors"
                        >
                            <FaInstagram size={20} />
                        </a>
                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-gray-200 transition-colors"
                        >
                            <FaYoutube size={20} />
                        </a>
                    </div>

                    {/* Auth Buttons */}
                    <div className="flex items-center gap-2 md:gap-3">
                        <a
                            href="/login"
                            className="px-3 py-1 bg-transparent text-black rounded-lg font-medium text-[10px] border border-black hover:bg-gray-100 transition-colors"
                        >
                            LOGIN
                        </a>
                        <a
                            href="/signup"
                            className="px-3 py-1 bg-black text-[#1BC0A8] rounded-lg font-medium text-[10px] border border-black hover:bg-[#34495E] transition-colors"
                        >
                            SIGNUP
                        </a>
                    </div>
                </div>
            </div>

            {/* Logo Section - Static for Desktop, Part of Sticky for Mobile/Tablet */}
            <div className="hidden lg:block w-full bg-white shadow-sm">
                <div className="max-w-full mx-auto px-4 md:px-8 lg:px-20">
                    <div className="flex justify-center py-2">
                        <a href="/">
                            <div className="text-center">
                                <img
                                    src="/NewWebsiteLogo.jpg"
                                    alt="VOH Logo"
                                    className="mx-auto h-12 w-auto"
                                />
                            </div>
                        </a>
                    </div>
                </div>
            </div>

            {/* Mobile & Tablet Header - Sticky with Shadow */}
            <div className="lg:hidden sticky top-0 left-0 right-0 z-50 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
                <div className="flex items-center justify-between px-4 md:px-8 py-3 md:py-4">
                    {/* Logo */}
                    <a href="/">
                        <img
                            src="/NewWebsiteLogo.jpg"
                            alt="VOH Logo"
                            className="h-8 md:h-12 w-auto"
                        />
                    </a>

                    {/* Custom Hamburger Button */}
                    <button
                        onClick={toggleMobileMenu}
                        className="p-2 focus:outline-none"
                        aria-label="Toggle menu"
                    >
                        <HamburgerIcon isOpen={isMobileMenuOpen} />
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        isMobileMenuOpen ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                    <div className="px-4 md:px-8 py-4 bg-white border-t border-gray-100">
                        {/* Mobile Search */}
                        <div className="relative mb-4">
                            <input
                                type="text"
                                placeholder="Search...."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        handleSearch(e);
                                    }
                                }}
                                className="w-full px-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5CC5E5] focus:border-transparent text-sm"
                            />
                            <button
                                onClick={handleSearch}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#5CC5E5] transition-colors"
                            >
                                <FaSearch size={16} />
                            </button>
                        </div>

                        {/* Mobile Navigation Links */}
                        <div className="flex flex-col space-y-1">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`flex items-center justify-between text-gray-700 hover:text-[#5CC5E5] hover:bg-gray-50 font-medium text-base transition-colors py-3 px-2 rounded-lg ${
                                        isActive(item.href) ? 'text-[#5CC5E5] bg-gray-50' : ''
                                    }`}
                                >
                                    <span>{item.name}</span>
                                    {item.hasDropdown && (
                                        <span className="text-gray-400">+</span>
                                    )}
                                </a>
                            ))}
                        </div>

                        {/* Mobile Auth Buttons */}
                        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
                            <a
                                href="/login"
                                className="flex-1 px-4 py-2.5 bg-transparent text-center text-black rounded-lg font-medium text-sm border border-black hover:bg-gray-100 transition-colors"
                            >
                                LOGIN
                            </a>
                            <a
                                href="/signup"
                                className="flex-1 px-4 py-2.5 bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8] text-center text-white rounded-lg font-medium text-sm hover:opacity-90 transition-opacity"
                            >
                                SIGNUP
                            </a>
                        </div>

                        {/* Mobile Social Media */}
                        <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-gray-100">
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-500 hover:text-[#1D9AEC] transition-colors"
                            >
                                <FaTwitter size={20} />
                            </a>
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-500 hover:text-[#1D9AEC] transition-colors"
                            >
                                <FaFacebook size={20} />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-500 hover:text-[#1D9AEC] transition-colors"
                            >
                                <FaInstagram size={20} />
                            </a>
                            <a
                                href="https://youtube.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-500 hover:text-[#1D9AEC] transition-colors"
                            >
                                <FaYoutube size={20} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Desktop Navigation Links Section - Sticky on Scroll */}
            <div
                className={`hidden lg:block w-full bg-white shadow-md transition-all duration-300 ${
                    isScrolled ? 'fixed top-0 left-0 right-0 z-50' : 'relative'
                }`}
            >
                <div className="max-w-full mx-auto px-4 md:px-8 lg:px-20">
                    <div className="flex items-center justify-between py-2">
                        {/* Desktop: Full Navigation */}
                        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-6 w-full">
                            {/* Home Icon */}
                            <a
                                href="/"
                                className="text-[#5CC5E5] hover:text-[#4AB5D5] transition-colors"
                            >
                                <FaHome size={24} />
                            </a>

                            {/* Navigation Links */}
                            <div className="flex items-center justify-center gap-8 ml-24">
                                {navItems.map((item) => (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className={`relative text-black hover:text-[#5CC5E5] font-medium text-sm transition-colors group whitespace-nowrap ${
                                            isActive(item.href) ? 'text-[#5CC5E5]' : ''
                                        }`}
                                    >
                                        {item.name}
                                        {item.hasDropdown && <span className="ml-1">+</span>}

                                        {/* ACTIVE underline */}
                                        <span
                                            className={`absolute -bottom-2 left-0 w-full h-[3px] bg-linear-to-r from-[#048DEF] to-[#02BD9A] transition-all duration-300 ${
                                                isActive(item.href) ? 'opacity-100' : 'opacity-0'
                                            }`}
                                        />

                                        {/* HOVER gradient underline */}
                                        <span
                                            className={`absolute -bottom-2 left-0 w-full h-[3px] bg-linear-to-r from-[#048DEF] to-[#02BD9A] transform transition-transform duration-300 origin-left ${
                                                isActive(item.href)
                                                    ? 'scale-x-0'
                                                    : 'scale-x-0 group-hover:scale-x-100'
                                            }`}
                                        />
                                    </a>
                                ))}
                            </div>

                            {/* Search Bar */}
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search...."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleSearch(e);
                                        }
                                    }}
                                    className="w-56 px-4 pr-10 py-1 border border-black rounded focus:outline-none focus:ring-2 focus:ring-[#5CC5E5] focus:border-transparent"
                                />
                                <button
                                    onClick={handleSearch}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-black hover:text-[#5CC5E5] transition-colors"
                                >
                                    <FaSearch size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;