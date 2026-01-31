// 'use client';

// import React, { useState, useEffect, useRef } from 'react';
// import { FaFacebook, FaInstagram, FaYoutube, FaSearch, FaHome, FaLinkedin, FaPlus, FaMinus, FaChevronRight, FaExternalLinkAlt } from 'react-icons/fa';
// import { FaXTwitter } from "react-icons/fa6";

// // Dropdown data structure
// const dropdownData: Record<string, { name: string; href: string; description?: string; isExternal?: boolean }[]> = {
//     'News': [
//         { name: 'Pharma', href: '/News/pharma', description: 'Breaking healthcare updates' },
//         { name: 'HealthTech', href: '/News/healthtech', description: 'Sector-wide developments' },
//         { name: 'Hospital & Provider', href: '/News/finance', description: 'Healthcare policy changes' },
//         { name: 'Finance', href: '/News/finance', description: 'Health tech innovations' },
//     ],
//     'VOH Exclusive': [
//         { name: 'Listicles', href: '/Exclusives/Listicles', description: 'Expert conversations' },
//         { name: 'Brand In Focus', href: '/Exclusives/BrandInFocus', description: 'Thought leadership' },
//     ],
//     'Events': [
//         { name: 'Health Awareness', href: 'https://event.vohnetwork.com/events/publichealthawareness', description: 'Future conferences', isExternal: true },
//         { name: 'Conference and Summits', href: 'https://event.vohnetwork.com/events/flagshipevent', description: 'Event archives', isExternal: true },
//         { name: 'Brand Solutions', href: 'https://event.vohnetwork.com/events/brandsolutions', description: 'Online sessions', isExternal: true },
//     ],
//     'Impact Reports': [
//         { name: 'IVF', href: '/impact-reports/annual', description: 'Yearly summaries' },
//     ],
// };

// // Nav items with external link flag
// const navItems = [
//     { name: 'News', href: '/News', hasDropdown: true, isExternal: false },
//     { name: 'Podcast', href: '/Podcast', hasDropdown: false, isExternal: false },
//     { name: 'Insights', href: '/Insights', hasDropdown: false, isExternal: false },
//     { name: 'VOH Exclusive', href: '/Exclusives', hasDropdown: true, isExternal: false },
//     { name: 'VOH TV', href: '/Voh-Tv', hasDropdown: false, isExternal: false },
//     { name: 'Events', href: 'https://event.vohnetwork.com/events', hasDropdown: true, isExternal: true },
//     { name: 'Impact Reports', href: '/Impact-Reports', hasDropdown: true, isExternal: false },
//     { name: 'Collaborations', href: '/careers', hasDropdown: false, isExternal: false },
// ];

// const Navbar = () => {
//     const [pathname, setPathname] = useState('/');
//     const [searchQuery, setSearchQuery] = useState('');
//     const [isScrolled, setIsScrolled] = useState(false);
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//     const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
//     const [mobileExpandedItem, setMobileExpandedItem] = useState<string | null>(null);
//     const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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

//     // Close dropdown when clicking outside
//     useEffect(() => {
//         const handleClickOutside = (event: MouseEvent) => {
//             const target = event.target as HTMLElement;
//             if (!target.closest('.dropdown-container')) {
//                 setActiveDropdown(null);
//             }
//         };

//         document.addEventListener('click', handleClickOutside);
//         return () => document.removeEventListener('click', handleClickOutside);
//     }, []);

//     const handleSearch = (e: React.FormEvent | React.KeyboardEvent) => {
//         e.preventDefault();
//         console.log('Searching for:', searchQuery);
//     };

//     const isActive = (href: string) => {
//         return pathname === href || pathname?.startsWith(href + '/');
//     };

//     const toggleMobileMenu = () => {
//         setIsMobileMenuOpen(!isMobileMenuOpen);
//         setMobileExpandedItem(null);
//     };

//     const handleMouseEnter = (itemName: string) => {
//         if (dropdownTimeoutRef.current) {
//             clearTimeout(dropdownTimeoutRef.current);
//         }
//         setActiveDropdown(itemName);
//     };

//     const handleMouseLeave = () => {
//         dropdownTimeoutRef.current = setTimeout(() => {
//             setActiveDropdown(null);
//         }, 150);
//     };

//     const toggleMobileDropdown = (itemName: string) => {
//         setMobileExpandedItem(mobileExpandedItem === itemName ? null : itemName);
//     };

//     // Custom Hamburger Icon Component
//     const HamburgerIcon = ({ isOpen }: { isOpen: boolean }) => (
//         <div className="flex flex-col justify-center items-center w-8 h-8 cursor-pointer">
//             <span
//                 className={`block w-7 h-[3px] rounded-full bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8] transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[7px]' : ''
//                     }`}
//             />
//             <span
//                 className={`block w-7 h-[3px] rounded-full bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8] my-[5px] transition-all duration-300 ${isOpen ? 'opacity-0' : ''
//                     }`}
//             />
//             <span
//                 className={`block w-7 h-[3px] rounded-full bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8] transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[7px]' : ''
//                     }`}
//             />
//         </div>
//     );

//     // Desktop Dropdown Component
//     const DesktopDropdown = ({ itemName }: { itemName: string }) => {
//         const items = dropdownData[itemName];
//         if (!items) return null;

//         const navItem = navItems.find(n => n.name === itemName);
//         const isExternalNav = navItem?.isExternal || false;

//         return (
//             <div
//                 className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50"
//                 onMouseEnter={() => handleMouseEnter(itemName)}
//                 onMouseLeave={handleMouseLeave}
//             >
//                 <div className="bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.25)] border border-gray-100 overflow-hidden min-w-[280px]">
//                     {/* Dropdown Header with Gradient */}
//                     <div className="bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8] px-5 py-3">
//                         <h3 className="text-white font-semibold text-sm tracking-wide flex items-center gap-2">
//                             {itemName}
//                             {isExternalNav && <FaExternalLinkAlt className="w-2.5 h-2.5" />}
//                         </h3>
//                     </div>

//                     {/* Dropdown Items */}
//                     <div className="py-2">
//                         {items.map((item) => (
//                             <a
//                                 key={item.name}
//                                 href={item.href}
//                                 target={item.isExternal ? '_blank' : '_self'}
//                                 rel={item.isExternal ? 'noopener noreferrer' : undefined}
//                                 className="group flex items-center px-5 py-3 hover:bg-linear-to-r hover:from-[#1D9AEC]/5 hover:to-[#1BC0A8]/5 transition-all duration-200"
//                             >
//                                 <div className="flex-1">
//                                     <div className="flex items-center gap-2">
//                                         <span className="w-1.5 h-1.5 rounded-full bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8] opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
//                                         <span className="text-gray-800 font-medium text-sm group-hover:text-[#1D9AEC] transition-colors duration-200">
//                                             {item.name}
//                                         </span>
//                                         {item.isExternal && (
//                                             <FaExternalLinkAlt className="w-2.5 h-2.5 text-gray-400 group-hover:text-[#1D9AEC]" />
//                                         )}
//                                     </div>
//                                 </div>
//                                 <FaChevronRight className="w-3 h-3 text-gray-300 group-hover:text-[#1BC0A8] group-hover:translate-x-1 transition-all duration-200" />
//                             </a>
//                         ))}
//                     </div>

//                     {/* Dropdown Footer */}
//                     <div className="border-t border-gray-100 px-5 py-3 bg-gray-50/50">
//                         <a
//                             href={navItem?.href || '#'}
//                             target={isExternalNav ? '_blank' : '_self'}
//                             rel={isExternalNav ? 'noopener noreferrer' : undefined}
//                             className="text-xs font-medium text-[#1D9AEC] hover:text-[#1BC0A8] transition-colors flex items-center gap-1"
//                         >
//                             View All {itemName}
//                             {isExternalNav ? (
//                                 <FaExternalLinkAlt className="w-2.5 h-2.5" />
//                             ) : (
//                                 <FaChevronRight className="w-2.5 h-2.5" />
//                             )}
//                         </a>
//                     </div>
//                 </div>
//             </div>
//         );
//     };

//     // Mobile Dropdown Component
//     const MobileDropdown = ({ itemName }: { itemName: string }) => {
//         const items = dropdownData[itemName];
//         if (!items) return null;

//         const navItem = navItems.find(n => n.name === itemName);
//         const isExternalNav = navItem?.isExternal || false;

//         return (
//             <div className="bg-linear-to-r from-[#1D9AEC]/5 to-[#1BC0A8]/5 rounded-lg mt-1 overflow-hidden">
//                 {items.map((item) => (
//                     <a
//                         key={item.name}
//                         href={item.href}
//                         target={item.isExternal ? '_blank' : '_self'}
//                         rel={item.isExternal ? 'noopener noreferrer' : undefined}
//                         onClick={() => !item.isExternal && setIsMobileMenuOpen(false)}
//                         className="flex items-center justify-between py-3 px-4 border-b border-gray-100 last:border-b-0 hover:bg-white/50 transition-colors"
//                     >
//                         <div>
//                             <span className="text-gray-700 font-medium text-sm flex items-center gap-2">
//                                 {item.name}
//                                 {item.isExternal && (
//                                     <FaExternalLinkAlt className="w-2.5 h-2.5 text-gray-400" />
//                                 )}
//                             </span>
//                             {item.description && (
//                                 <p className="text-gray-400 text-xs mt-0.5">{item.description}</p>
//                             )}
//                         </div>
//                         <FaChevronRight className="w-3 h-3 text-gray-400" />
//                     </a>
//                 ))}
//                 <a
//                     href={navItem?.href || '#'}
//                     target={isExternalNav ? '_blank' : '_self'}
//                     rel={isExternalNav ? 'noopener noreferrer' : undefined}
//                     onClick={() => !isExternalNav && setIsMobileMenuOpen(false)}
//                     className="flex items-center justify-center gap-2 py-3 px-4 bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8] text-white text-sm font-medium"
//                 >
//                     View All {itemName}
//                     {isExternalNav ? (
//                         <FaExternalLinkAlt className="w-3 h-3" />
//                     ) : (
//                         <FaChevronRight className="w-3 h-3" />
//                     )}
//                 </a>
//             </div>
//         );
//     };

//     return (
//         <nav className="w-full bg-white">
//             {/* Top Bar with Social Media and Auth Buttons - Hidden on mobile/tablet */}
//             <div className="hidden lg:block w-full bg-linear-to-r from-[#1D9AEC]/70 to-[#1BC0A8]/70 py-1" style={{ fontFamily: "var(--font-ibm)" }}>
//                 <div className="max-w-full px-4 md:px-8 lg:px-14 mx-auto flex justify-between items-center">
//                     {/* Social Media Icons - With Brand Colors */}
//                     <div className="flex items-center gap-2 md:gap-4">
//                         <a
//                             href="https://twitter.com"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-black hover:opacity-80 transition-opacity"
//                         >
//                             <FaXTwitter size={20} />
//                         </a>
//                         <a
//                             href="https://facebook.com"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-blue-700 hover:opacity-80 transition-opacity"
//                         >
//                             <FaFacebook size={20} />
//                         </a>
//                         <a
//                             href="https://instagram.com"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-[#E4405F] hover:opacity-80 transition-opacity"
//                         >
//                             <FaInstagram size={20} />
//                         </a>
//                         <a
//                             href="https://youtube.com"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-[#FF0000] hover:opacity-80 transition-opacity"
//                         >
//                             <FaYoutube size={20} />
//                         </a>
//                         <a
//                             href="https://youtube.com"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-blue-700 hover:opacity-80 transition-opacity"
//                         >
//                             <FaLinkedin size={20} />
//                         </a>
//                     </div>

//                     {/* Auth Buttons */}
//                     <div className="flex items-center gap-2 md:gap-3">
//                         <a
//                             href="/login"
//                             className="px-3 py-1 bg-transparent text-black rounded-lg font-medium text-[10px] border border-black hover:bg-gray-100 transition-colors"
//                         >
//                             LOGIN
//                         </a>
//                         <a
//                             href="/signup"
//                             className="px-3 py-1 bg-black text-[#1BC0A8] rounded-lg font-medium text-[10px] border border-black hover:bg-[#34495E] transition-colors"
//                         >
//                             SIGNUP
//                         </a>
//                     </div>
//                 </div>
//             </div>

//             {/* Logo Section - Static for Desktop, Part of Sticky for Mobile/Tablet */}
//             <div className="hidden lg:block w-full bg-white shadow-sm">
//                 <div className="max-w-full mx-auto px-4 md:px-8 lg:px-20">
//                     <div className="flex justify-center py-2">
//                         <a href="/">
//                             <div className="text-center">
//                                 <img
//                                     src="/NewWebsiteLogo.jpg"
//                                     alt="VOH Logo"
//                                     className="mx-auto h-12 w-auto"
//                                 />
//                             </div>
//                         </a>
//                     </div>
//                 </div>
//             </div>

//             {/* Mobile & Tablet Header - Sticky with Shadow */}
//             <div className="lg:hidden sticky top-0 left-0 right-0 z-50 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
//                 <div className="flex items-center justify-between px-4 md:px-8 py-3 md:py-4">
//                     {/* Logo */}
//                     <a href="/">
//                         <img
//                             src="/NewWebsiteLogo.jpg"
//                             alt="VOH Logo"
//                             className="h-8 md:h-12 w-auto"
//                         />
//                     </a>

//                     {/* Custom Hamburger Button */}
//                     <button
//                         onClick={toggleMobileMenu}
//                         className="p-2 focus:outline-none"
//                         aria-label="Toggle menu"
//                     >
//                         <HamburgerIcon isOpen={isMobileMenuOpen} />
//                     </button>
//                 </div>

//                 {/* Mobile Menu Dropdown */}
//                 <div
//                     className={`overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-[80vh] opacity-100 overflow-y-auto' : 'max-h-0 opacity-0'
//                         }`}
//                 >
//                     <div className="px-4 md:px-8 py-4 bg-white border-t border-gray-100">
//                         {/* Mobile Search */}
//                         <div className="relative mb-4">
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
//                                 className="w-full px-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5CC5E5] focus:border-transparent text-sm"
//                             />
//                             <button
//                                 onClick={handleSearch}
//                                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#5CC5E5] transition-colors"
//                             >
//                                 <FaSearch size={16} />
//                             </button>
//                         </div>

//                         {/* Mobile Navigation Links */}
//                         <div className="flex flex-col space-y-1">
//                             {navItems.map((item) => (
//                                 <div key={item.name}>
//                                     {item.hasDropdown ? (
//                                         <>
//                                             <button
//                                                 onClick={() => toggleMobileDropdown(item.name)}
//                                                 className={`w-full flex items-center justify-between text-gray-700 hover:text-[#5CC5E5] hover:bg-gray-50 font-medium text-base transition-colors py-3 px-2 rounded-lg ${isActive(item.href) ? 'text-[#5CC5E5] bg-gray-50' : ''
//                                                     }`}
//                                             >
//                                                 <span className="flex items-center gap-2">
//                                                     {item.name}
//                                                     {item.isExternal && (
//                                                         <FaExternalLinkAlt className="w-2.5 h-2.5 text-gray-400" />
//                                                     )}
//                                                 </span>
//                                                 {mobileExpandedItem === item.name ? (
//                                                     <FaMinus
//                                                         className="w-3 h-3 text-[#1BC0A8] transition-all duration-200"
//                                                     />
//                                                 ) : (
//                                                     <FaPlus
//                                                         className="w-3 h-3 text-gray-400 transition-all duration-200"
//                                                     />
//                                                 )}
//                                             </button>
//                                             <div
//                                                 className={`overflow-hidden transition-all duration-300 ease-in-out ${mobileExpandedItem === item.name ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
//                                                     }`}
//                                             >
//                                                 <MobileDropdown itemName={item.name} />
//                                             </div>
//                                         </>
//                                     ) : (
//                                         <a
//                                             href={item.href}
//                                             target={item.isExternal ? '_blank' : '_self'}
//                                             rel={item.isExternal ? 'noopener noreferrer' : undefined}
//                                             onClick={() => !item.isExternal && setIsMobileMenuOpen(false)}
//                                             className={`flex items-center justify-between text-gray-700 hover:text-[#5CC5E5] hover:bg-gray-50 font-medium text-base transition-colors py-3 px-2 rounded-lg ${isActive(item.href) ? 'text-[#5CC5E5] bg-gray-50' : ''
//                                                 }`}
//                                         >
//                                             <span className="flex items-center gap-2">
//                                                 {item.name}
//                                                 {item.isExternal && (
//                                                     <FaExternalLinkAlt className="w-2.5 h-2.5 text-gray-400" />
//                                                 )}
//                                             </span>
//                                         </a>
//                                     )}
//                                 </div>
//                             ))}
//                         </div>

//                         {/* Mobile Auth Buttons */}
//                         <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
//                             <a
//                                 href="/login"
//                                 className="flex-1 px-4 py-2.5 bg-transparent text-center text-black rounded-lg font-medium text-sm border border-black hover:bg-gray-100 transition-colors"
//                             >
//                                 LOGIN
//                             </a>
//                             <a
//                                 href="/signup"
//                                 className="flex-1 px-4 py-2.5 bg-linear-to-r from-[#1D9AEC] to-[#1BC0A8] text-center text-white rounded-lg font-medium text-sm hover:opacity-90 transition-opacity"
//                             >
//                                 SIGNUP
//                             </a>
//                         </div>

//                         {/* Mobile Social Media - With Brand Colors */}
//                         <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-gray-100">
//                             <a
//                                 href="https://twitter.com"
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="text-black hover:opacity-80 transition-opacity"
//                             >
//                                 <FaXTwitter size={20} />
//                             </a>
//                             <a
//                                 href="https://facebook.com"
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="text-blue-900 hover:opacity-80 transition-opacity"
//                             >
//                                 <FaFacebook size={20} />
//                             </a>
//                             <a
//                                 href="https://instagram.com"
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="text-[#E4405F] hover:opacity-80 transition-opacity"
//                             >
//                                 <FaInstagram size={20} />
//                             </a>
//                             <a
//                                 href="https://youtube.com"
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="text-[#FF0000] hover:opacity-80 transition-opacity"
//                             >
//                                 <FaYoutube size={20} />
//                             </a>
//                             <a
//                                 href="https://youtube.com"
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="text-blue-900 hover:opacity-80 transition-opacity"
//                             >
//                                 <FaLinkedin size={20} />
//                             </a>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Desktop Navigation Links Section - Sticky on Scroll */}
//             <div
//                 className={`hidden lg:block w-full bg-white shadow-md transition-all duration-300 ${isScrolled ? 'fixed top-0 left-0 right-0 z-50' : 'relative'
//                     }`}
//             >
//                 <div className="max-w-full mx-auto px-4 md:px-8 lg:px-20">
//                     <div className="flex items-center justify-between py-2">
//                         {/* Desktop: Full Navigation */}
//                         <div className="grid grid-cols-[auto_1fr_auto] items-center gap-6 w-full">
//                             {/* Home Icon */}
//                             <a
//                                 href="/"
//                                 className="text-[#5CC5E5] hover:text-[#4AB5D5] transition-colors"
//                             >
//                                 <FaHome size={24} />
//                             </a>

//                             {/* Navigation Links */}
//                             <div className="flex items-center justify-center gap-8 ml-24">
//                                 {navItems.map((item) => (
//                                     <div
//                                         key={item.name}
//                                         className="relative dropdown-container"
//                                         onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.name)}
//                                         onMouseLeave={() => item.hasDropdown && handleMouseLeave()}
//                                     >
//                                         <a
//                                             href={item.hasDropdown ? undefined : item.href}
//                                             target={!item.hasDropdown && item.isExternal ? '_blank' : '_self'}
//                                             rel={!item.hasDropdown && item.isExternal ? 'noopener noreferrer' : undefined}
//                                             onClick={(e) => item.hasDropdown && e.preventDefault()}
//                                             className={`relative flex items-center gap-1 text-black hover:text-[#5CC5E5] font-medium text-base transition-colors group whitespace-nowrap cursor-pointer ${isActive(item.href) ? 'text-[#5CC5E5]' : ''
//                                                 }`}
//                                         >
//                                             <span className="flex items-center gap-1.5 justify-center align-bottom">
//                                                 {item.name}
//                                                 {item.hasDropdown && (
//                                                     activeDropdown === item.name ? (
//                                                         <FaMinus
//                                                             className="w-2.5 h-2.5 transition-all duration-200 inline-block align-middle text-[#1BC0A8]"
//                                                         />
//                                                     ) : (
//                                                         <FaPlus
//                                                             className="w-2.5 h-2.5 transition-all duration-200 inline-block align-middle"
//                                                         />
//                                                     )
//                                                 )}
//                                             </span>

//                                             {/* ACTIVE underline */}
//                                             <span
//                                                 className={`absolute -bottom-2 left-0 w-full h-[3px] bg-linear-to-r from-[#048DEF] to-[#02BD9A] transition-all duration-300 ${isActive(item.href) ? 'opacity-100' : 'opacity-0'
//                                                     }`}
//                                             />

//                                             {/* HOVER gradient underline */}
//                                             <span
//                                                 className={`absolute -bottom-2 left-0 w-full h-[3px] bg-linear-to-r from-[#048DEF] to-[#02BD9A] transform transition-transform duration-300 origin-left ${isActive(item.href)
//                                                     ? 'scale-x-0'
//                                                     : 'scale-x-0 group-hover:scale-x-100'
//                                                     }`}
//                                             />
//                                         </a>

//                                         {/* Desktop Dropdown */}
//                                         {item.hasDropdown && activeDropdown === item.name && (
//                                             <DesktopDropdown itemName={item.name} />
//                                         )}
//                                     </div>
//                                 ))}
//                             </div>

//                             {/* Search Bar */}
//                             <div className="relative">
//                                 <input
//                                     type="text"
//                                     placeholder="Search...."
//                                     value={searchQuery}
//                                     onChange={(e) => setSearchQuery(e.target.value)}
//                                     onKeyDown={(e) => {
//                                         if (e.key === 'Enter') {
//                                             handleSearch(e);
//                                         }
//                                     }}
//                                     className="w-56 px-4 pr-10 py-1 border border-black rounded focus:outline-none focus:ring-2 focus:ring-[#5CC5E5] focus:border-transparent"
//                                 />
//                                 <button
//                                     onClick={handleSearch}
//                                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-black hover:text-[#5CC5E5] transition-colors"
//                                 >
//                                     <FaSearch size={16} />
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </nav>
//     );
// };

// export default Navbar;


// 'use client';

// import React, { useState, useEffect, useRef } from 'react';
// import { FaFacebook, FaInstagram, FaYoutube, FaSearch, FaHome, FaLinkedin, FaPlus, FaMinus, FaChevronRight, FaExternalLinkAlt } from 'react-icons/fa';
// import { FaXTwitter } from "react-icons/fa6";
// import Image from "next/image";
// import Link from "next/link";

// // Dropdown data structure
// const dropdownData: Record<string, { name: string; href: string; description?: string; isExternal?: boolean }[]> = {
//     'News': [
//         { name: 'Pharma', href: '/News/pharma', description: 'Breaking healthcare updates' },
//         { name: 'HealthTech', href: '/News/healthtech', description: 'Sector-wide developments' },
//         { name: 'Hospital & Provider', href: '/News/finance', description: 'Healthcare policy changes' },
//         { name: 'Finance', href: '/News/finance', description: 'Health tech innovations' },
//     ],
//     'VOH Exclusive': [
//         { name: 'Listicles', href: '/Exclusives/Listicles', description: 'Expert conversations' },
//         { name: 'Brand In Focus', href: '/Exclusives/BrandInFocus', description: 'Thought leadership' },
//     ],
//     'VOH Tv': [
//         { name: 'Expert Speaks', href: '/Voh-Tv/expert-speaks', description: 'Expert conversations' },
//         { name: 'Daily Broadcast', href: '/Voh-Tv/daily-broadcast', description: 'Daily updates' },
//     ],
//     'Events': [
//         { name: 'Health Awareness', href: 'https://event.vohnetwork.com/events/publichealthawareness', description: 'Future conferences', isExternal: true },
//         { name: 'Conference and Summits', href: 'https://event.vohnetwork.com/events/flagshipevent', description: 'Event archives', isExternal: true },
//         { name: 'Brand Solutions', href: 'https://event.vohnetwork.com/events/brandsolutions', description: 'Online sessions', isExternal: true },
//     ],
//     'Impact Reports': [
//         { name: 'IVF', href: '/impact-reports/annual', description: 'Yearly summaries' },
//     ],
// };

// // Nav items with external link flag
// const navItems = [
//     { name: 'News', href: '/News', hasDropdown: true, isExternal: false },
//     { name: 'Podcast', href: '/Podcast', hasDropdown: false, isExternal: false },
//     { name: 'Insights', href: '/Insights', hasDropdown: false, isExternal: false },
//     { name: 'VOH Exclusive', href: '/Exclusives', hasDropdown: true, isExternal: false },
//     { name: 'VOH TV', href: '/Voh-Tv', hasDropdown: true, isExternal: false },
//     { name: 'Events', href: 'https://event.vohnetwork.com/events', hasDropdown: true, isExternal: true },
//     { name: 'Impact Reports', href: '/Impact-Reports', hasDropdown: true, isExternal: false },
//     { name: 'Collaborations', href: '/careers', hasDropdown: false, isExternal: false },
// ];

// const Navbar = () => {
//     const [pathname, setPathname] = useState('/');
//     const [searchQuery, setSearchQuery] = useState('');
//     const [isScrolled, setIsScrolled] = useState(false);
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//     const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
//     const [mobileExpandedItem, setMobileExpandedItem] = useState<string | null>(null);
//     const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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

//     // Close dropdown when clicking outside
//     useEffect(() => {
//         const handleClickOutside = (event: MouseEvent) => {
//             const target = event.target as HTMLElement;
//             if (!target.closest('.dropdown-container')) {
//                 setActiveDropdown(null);
//             }
//         };

//         document.addEventListener('click', handleClickOutside);
//         return () => document.removeEventListener('click', handleClickOutside);
//     }, []);

//     const handleSearch = (e: React.FormEvent | React.KeyboardEvent) => {
//         e.preventDefault();
//         console.log('Searching for:', searchQuery);
//     };

//     const isActive = (href: string) => {
//         return pathname === href || pathname?.startsWith(href + '/');
//     };

//     const toggleMobileMenu = () => {
//         setIsMobileMenuOpen(!isMobileMenuOpen);
//         setMobileExpandedItem(null);
//     };

//     const handleMouseEnter = (itemName: string) => {
//         if (dropdownTimeoutRef.current) {
//             clearTimeout(dropdownTimeoutRef.current);
//         }
//         setActiveDropdown(itemName);
//     };

//     const handleMouseLeave = () => {
//         dropdownTimeoutRef.current = setTimeout(() => {
//             setActiveDropdown(null);
//         }, 150);
//     };

//     const toggleMobileDropdown = (itemName: string) => {
//         setMobileExpandedItem(mobileExpandedItem === itemName ? null : itemName);
//     };

//     // Custom Hamburger Icon Component
//     const HamburgerIcon = ({ isOpen }: { isOpen: boolean }) => (
//         <div className="flex flex-col justify-center items-center w-8 h-8 cursor-pointer">
//             <span
//                 className={`block w-7 h-[3px] rounded-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[7px]' : ''
//                     }`}
//             />
//             <span
//                 className={`block w-7 h-[3px] rounded-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] my-[5px] transition-all duration-300 ${isOpen ? 'opacity-0' : ''
//                     }`}
//             />
//             <span
//                 className={`block w-7 h-[3px] rounded-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[7px]' : ''
//                     }`}
//             />
//         </div>
//     );

//     // Desktop Dropdown Component
//     const DesktopDropdown = ({ itemName }: { itemName: string }) => {
//         const items = dropdownData[itemName];
//         if (!items) return null;

//         const navItem = navItems.find(n => n.name === itemName);
//         const isExternalNav = navItem?.isExternal || false;

//         return (
//             <div
//                 className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50"
//                 onMouseEnter={() => handleMouseEnter(itemName)}
//                 onMouseLeave={handleMouseLeave}
//             >
//                 <div className="bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.25)] border border-gray-100 overflow-hidden min-w-[280px]">
//                     {/* Dropdown Header with Gradient */}
//                     <div className="bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] px-5 py-3">
//                         <h3 className="text-white font-semibold text-sm tracking-wide flex items-center gap-2">
//                             {itemName}
//                             {isExternalNav && <FaExternalLinkAlt className="w-2.5 h-2.5" />}
//                         </h3>
//                     </div>

//                     {/* Dropdown Items */}
//                     <div className="py-2">
//                         {items.map((item) => (
//                             <a
//                                 key={item.name}
//                                 href={item.href}
//                                 target={item.isExternal ? '_blank' : '_self'}
//                                 rel={item.isExternal ? 'noopener noreferrer' : undefined}
//                                 className="group flex items-center px-5 py-3 hover:bg-gradient-to-r hover:from-[#1D9AEC]/5 hover:to-[#1BC0A8]/5 transition-all duration-200"
//                             >
//                                 <div className="flex-1">
//                                     <div className="flex items-center gap-2">
//                                         <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
//                                         <span className="text-gray-800 font-medium text-sm group-hover:text-[#1D9AEC] transition-colors duration-200">
//                                             {item.name}
//                                         </span>
//                                         {item.isExternal && (
//                                             <FaExternalLinkAlt className="w-2.5 h-2.5 text-gray-400 group-hover:text-[#1D9AEC]" />
//                                         )}
//                                     </div>
//                                 </div>
//                                 <FaChevronRight className="w-3 h-3 text-gray-300 group-hover:text-[#1BC0A8] group-hover:translate-x-1 transition-all duration-200" />
//                             </a>
//                         ))}
//                     </div>

//                     {/* Dropdown Footer */}
//                     <div className="border-t border-gray-100 px-5 py-3 bg-gray-50/50">
//                         <a
//                             href={navItem?.href || '#'}
//                             target={isExternalNav ? '_blank' : '_self'}
//                             rel={isExternalNav ? 'noopener noreferrer' : undefined}
//                             className="text-xs font-medium text-[#1D9AEC] hover:text-[#1BC0A8] transition-colors flex items-center gap-1"
//                         >
//                             View All {itemName}
//                             {isExternalNav ? (
//                                 <FaExternalLinkAlt className="w-2.5 h-2.5" />
//                             ) : (
//                                 <FaChevronRight className="w-2.5 h-2.5" />
//                             )}
//                         </a>
//                     </div>
//                 </div>
//             </div>
//         );
//     };

//     // Mobile Dropdown Component
//     const MobileDropdown = ({ itemName }: { itemName: string }) => {
//         const items = dropdownData[itemName];
//         if (!items) return null;

//         const navItem = navItems.find(n => n.name === itemName);
//         const isExternalNav = navItem?.isExternal || false;

//         return (
//             <div className="bg-gradient-to-r from-[#1D9AEC]/5 to-[#1BC0A8]/5 rounded-lg mt-1 overflow-hidden">
//                 {items.map((item) => (
//                     <a
//                         key={item.name}
//                         href={item.href}
//                         target={item.isExternal ? '_blank' : '_self'}
//                         rel={item.isExternal ? 'noopener noreferrer' : undefined}
//                         onClick={() => !item.isExternal && setIsMobileMenuOpen(false)}
//                         className="flex items-center justify-between py-3 px-4 border-b border-gray-100 last:border-b-0 hover:bg-white/50 transition-colors"
//                     >
//                         <div>
//                             <span className="text-gray-700 font-medium text-sm flex items-center gap-2">
//                                 {item.name}
//                                 {item.isExternal && (
//                                     <FaExternalLinkAlt className="w-2.5 h-2.5 text-gray-400" />
//                                 )}
//                             </span>
//                             {item.description && (
//                                 <p className="text-gray-400 text-xs mt-0.5">{item.description}</p>
//                             )}
//                         </div>
//                         <FaChevronRight className="w-3 h-3 text-gray-400" />
//                     </a>
//                 ))}
//                 <a
//                     href={navItem?.href || '#'}
//                     target={isExternalNav ? '_blank' : '_self'}
//                     rel={isExternalNav ? 'noopener noreferrer' : undefined}
//                     onClick={() => !isExternalNav && setIsMobileMenuOpen(false)}
//                     className="flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] text-white text-sm font-medium"
//                 >
//                     View All {itemName}
//                     {isExternalNav ? (
//                         <FaExternalLinkAlt className="w-3 h-3" />
//                     ) : (
//                         <FaChevronRight className="w-3 h-3" />
//                     )}
//                 </a>
//             </div>
//         );
//     };

//     // Social media links with colored backgrounds
//     const socialLinks = [
//         { Icon: FaFacebook, url: 'https://facebook.com', bgColor: '#1877F2' },
//         { Icon: FaInstagram, url: 'https://instagram.com', gradient: true },
//         { Icon: FaYoutube, url: 'https://youtube.com', bgColor: '#FF0000' },
//         { Icon: FaXTwitter, url: 'https://twitter.com', bgColor: '#000000' },
//         { Icon: FaLinkedin, url: 'https://linkedin.com', bgColor: '#0A66C2' },
//     ];

//     return (
//         <nav className="w-full bg-white">
//             {/* Top Bar with Auth Buttons (Left) and Social Icons (Right) - Hidden on mobile/tablet */}
//             <div className="hidden lg:block w-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] py-1" style={{ fontFamily: "var(--font-ibm)" }}>
//                 <div className="max-w-full px-4 md:px-8 lg:px-14 mx-auto flex justify-between items-center">
//                     {/* Auth Buttons - Left Side */}
//                     <div className="flex items-center gap-2">
//                         <a
//                             href="/login"
//                             className="px-2 py-1 bg-transparent text-white rounded-lg text-[10px] font-bold border border-white hover:bg-white hover:text-[#1D9AEC] transition-colors"
//                         >
//                             LOGIN
//                         </a>
//                         <a
//                             href="/signup"
//                             className="px-2 py-1 bg-white text-[#1D9AEC] rounded-lg text-[10px] font-bold border border-white hover:bg-transparent hover:text-white transition-colors"
//                         >
//                             SIGNUP
//                         </a>
//                     </div>

//                     {/* Social Media Icons - Right Side with Colored Circular Backgrounds */}
//                     <div className="flex items-center gap-3">
//                         {socialLinks.map(({ Icon, url, bgColor, gradient }, index) => (
//                             <a
//                                 key={index}
//                                 href={url}
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="group"
//                             >
//                                 <div
//                                     className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 ${gradient
//                                         ? 'bg-gradient-to-tr from-[#FCAF45] via-[#E1306C] to-[#833AB4]'
//                                         : ''
//                                         }`}
//                                     style={!gradient ? { backgroundColor: bgColor } : {}}
//                                 >
//                                     <Icon className="w-4 h-4 text-white" />
//                                 </div>
//                             </a>
//                         ))}
//                     </div>
//                 </div>
//             </div>

//             {/* Logo Section - Static for Desktop, Part of Sticky for Mobile/Tablet */}
//             <div className="hidden lg:block w-full bg-white shadow-sm">
//                 <div className="max-w-full mx-auto px-4 md:px-8 lg:px-20">
//                     <div className="flex justify-center py-2">
//                         <a href="/">
//                             <div className="text-center">
//                                 <img
//                                     src="/NewWebsiteLogo.jpg"
//                                     alt="VOH Logo"
//                                     className="mx-auto h-14 w-auto"
//                                 />
//                             </div>
//                         </a>
//                     </div>
//                 </div>
//             </div>

//             {/* Mobile & Tablet Header - Sticky with Shadow */}
//             <div className="lg:hidden sticky top-0 left-0 right-0 z-50 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
//                 <div className="flex items-center justify-between px-4 md:px-8 py-3 md:py-4">
//                     {/* Logo */}
//                     <a href="/">
//                         <img
//                             src="/NewWebsiteLogo.jpg"
//                             alt="VOH Logo"
//                             className="h-8 md:h-12 w-auto"
//                         />
//                     </a>

//                     {/* Custom Hamburger Button */}
//                     <button
//                         onClick={toggleMobileMenu}
//                         className="p-2 focus:outline-none"
//                         aria-label="Toggle menu"
//                     >
//                         <HamburgerIcon isOpen={isMobileMenuOpen} />
//                     </button>
//                 </div>

//                 {/* Mobile Menu Dropdown */}
//                 <div
//                     className={`overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-[80vh] opacity-100 overflow-y-auto' : 'max-h-0 opacity-0'
//                         }`}
//                 >
//                     <div className="px-4 md:px-8 py-4 bg-white border-t border-gray-100">
//                         {/* Mobile Search */}
//                         <div className="relative mb-4">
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
//                                 className="w-full px-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5CC5E5] focus:border-transparent text-sm"
//                             />
//                             <button
//                                 onClick={handleSearch}
//                                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#5CC5E5] transition-colors"
//                             >
//                                 <FaSearch size={16} />
//                             </button>
//                         </div>

//                         {/* Mobile Navigation Links */}
//                         <div className="flex flex-col space-y-1">
//                             {navItems.map((item) => (
//                                 <div key={item.name}>
//                                     {item.hasDropdown ? (
//                                         <>
//                                             <button
//                                                 onClick={() => toggleMobileDropdown(item.name)}
//                                                 className={`w-full flex items-center justify-between text-gray-700 hover:text-[#5CC5E5] hover:bg-gray-50 font-medium text-base transition-colors py-3 px-2 rounded-lg ${isActive(item.href) ? 'text-[#5CC5E5] bg-gray-50' : ''
//                                                     }`}
//                                             >
//                                                 <span className="flex items-center gap-2">
//                                                     {item.name}
//                                                     {item.isExternal && (
//                                                         <FaExternalLinkAlt className="w-2.5 h-2.5 text-gray-400" />
//                                                     )}
//                                                 </span>
//                                                 {mobileExpandedItem === item.name ? (
//                                                     <FaMinus
//                                                         className="w-3 h-3 text-[#1BC0A8] transition-all duration-200"
//                                                     />
//                                                 ) : (
//                                                     <FaPlus
//                                                         className="w-3 h-3 text-gray-400 transition-all duration-200"
//                                                     />
//                                                 )}
//                                             </button>
//                                             <div
//                                                 className={`overflow-hidden transition-all duration-300 ease-in-out ${mobileExpandedItem === item.name ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
//                                                     }`}
//                                             >
//                                                 <MobileDropdown itemName={item.name} />
//                                             </div>
//                                         </>
//                                     ) : (
//                                         <a
//                                             href={item.href}
//                                             target={item.isExternal ? '_blank' : '_self'}
//                                             rel={item.isExternal ? 'noopener noreferrer' : undefined}
//                                             onClick={() => !item.isExternal && setIsMobileMenuOpen(false)}
//                                             className={`flex items-center justify-between text-gray-700 hover:text-[#5CC5E5] hover:bg-gray-50 font-medium text-base transition-colors py-3 px-2 rounded-lg ${isActive(item.href) ? 'text-[#5CC5E5] bg-gray-50' : ''
//                                                 }`}
//                                         >
//                                             <span className="flex items-center gap-2">
//                                                 {item.name}
//                                                 {item.isExternal && (
//                                                     <FaExternalLinkAlt className="w-2.5 h-2.5 text-gray-400" />
//                                                 )}
//                                             </span>
//                                         </a>
//                                     )}
//                                 </div>
//                             ))}
//                         </div>

//                         {/* Mobile Auth Buttons */}
//                         <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
//                             <a
//                                 href="/login"
//                                 className="flex-1 px-4 py-2.5 bg-transparent text-center text-black rounded-lg font-medium text-sm border border-black hover:bg-gray-100 transition-colors"
//                             >
//                                 LOGIN
//                             </a>
//                             <a
//                                 href="/signup"
//                                 className="flex-1 px-4 py-2.5 bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] text-center text-white rounded-lg font-medium text-sm hover:opacity-90 transition-opacity"
//                             >
//                                 SIGNUP
//                             </a>
//                         </div>

//                         {/* Mobile Social Media - With Colored Circular Backgrounds */}
//                         <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-gray-100">
//                             {socialLinks.map(({ Icon, url, bgColor, gradient }, index) => (
//                                 <a
//                                     key={index}
//                                     href={url}
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="group"
//                                 >
//                                     <div
//                                         className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 ${gradient
//                                             ? 'bg-gradient-to-tr from-[#FCAF45] via-[#E1306C] to-[#833AB4]'
//                                             : ''
//                                             }`}
//                                         style={!gradient ? { backgroundColor: bgColor } : {}}
//                                     >
//                                         <Icon className="w-4 h-4 text-white" />
//                                     </div>
//                                 </a>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Desktop Navigation Links Section - Sticky on Scroll */}
//             <div
//                 className={`hidden lg:block w-full bg-white shadow-md transition-all duration-300 ${isScrolled ? 'fixed top-0 left-0 right-0 z-50' : 'relative'
//                     }`}
//             >
//                 <div className="max-w-full mx-auto px-4 md:px-8 lg:px-16">
//                     <div className="flex items-center justify-between py-1">
//                         {/* Desktop: Full Navigation */}
//                         <div className="grid grid-cols-[auto_1fr_auto] items-center gap-6 w-full">
//                             {/* Home Icon */}
//                             {/* <a
//                                 href="/"
//                                 className="text-[#5CC5E5] hover:text-[#4AB5D5] transition-colors"
//                             >
//                                 <FaHome size={24} />
//                             </a> */}
//                             <Link href="/" className="hover:opacity-90 transition-opacity">
//                                 <Image
//                                     src="/home.png"
//                                     alt="Home"
//                                     width={22}
//                                     height={22}
//                                 />
//                             </Link>

//                             {/* Navigation Links */}
//                             <div className="flex items-center justify-center gap-8 ml-24">
//                                 {navItems.map((item) => (
//                                     <div
//                                         key={item.name}
//                                         className="relative dropdown-container"
//                                         onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.name)}
//                                         onMouseLeave={() => item.hasDropdown && handleMouseLeave()}
//                                     >
//                                         <a
//                                             href={item.hasDropdown ? undefined : item.href}
//                                             target={!item.hasDropdown && item.isExternal ? '_blank' : '_self'}
//                                             rel={!item.hasDropdown && item.isExternal ? 'noopener noreferrer' : undefined}
//                                             onClick={(e) => item.hasDropdown && e.preventDefault()}
//                                             className={`relative flex items-center gap-1 text-black hover:text-[#5CC5E5] font-medium text-base transition-colors group whitespace-nowrap cursor-pointer ${isActive(item.href) ? 'text-[#5CC5E5]' : ''
//                                                 }`}
//                                         >
//                                             <span className="flex items-center gap-1.5 justify-center align-bottom">
//                                                 {item.name}
//                                                 {item.hasDropdown && (
//                                                     activeDropdown === item.name ? (
//                                                         <FaMinus
//                                                             className="w-2.5 h-2.5 transition-all duration-200 inline-block align-middle text-[#1BC0A8]"
//                                                         />
//                                                     ) : (
//                                                         <FaPlus
//                                                             className="w-2.5 h-2.5 transition-all duration-200 inline-block align-middle"
//                                                         />
//                                                     )
//                                                 )}
//                                             </span>

//                                             {/* ACTIVE underline */}
//                                             <span
//                                                 className={`absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-[#048DEF] to-[#02BD9A] transition-all duration-300 ${isActive(item.href) ? 'opacity-100' : 'opacity-0'
//                                                     }`}
//                                             />

//                                             {/* HOVER gradient underline */}
//                                             <span
//                                                 className={`absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-[#048DEF] to-[#02BD9A] transform transition-transform duration-300 origin-left ${isActive(item.href)
//                                                     ? 'scale-x-0'
//                                                     : 'scale-x-0 group-hover:scale-x-100'
//                                                     }`}
//                                             />
//                                         </a>

//                                         {/* Desktop Dropdown */}
//                                         {item.hasDropdown && activeDropdown === item.name && (
//                                             <DesktopDropdown itemName={item.name} />
//                                         )}
//                                     </div>
//                                 ))}
//                             </div>

//                             {/* Search Bar */}
//                             <div className="relative">
//                                 <input
//                                     type="text"
//                                     placeholder="Search...."
//                                     value={searchQuery}
//                                     onChange={(e) => setSearchQuery(e.target.value)}
//                                     onKeyDown={(e) => {
//                                         if (e.key === 'Enter') {
//                                             handleSearch(e);
//                                         }
//                                     }}
//                                     className="w-56 px-3 pr-10 py-1.5 border border-black rounded-full focus:outline-none focus:ring-2 focus:ring-[#5CC5E5] focus:border-transparent text-sm"
//                                 />
//                                 <button
//                                     onClick={handleSearch}
//                                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#5CC5E5] hover:text-[#4AB5D5] transition-colors"
//                                 >
//                                     <FaSearch size={16} />
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Bottom gradient line */}
//             {/* <div className="hidden lg:block h-[3px] bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8]"></div> */}
//         </nav>
//     );
// };

// export default Navbar;





'use client';

import React, { useState, useEffect, useRef } from 'react';
import { FaFacebook, FaInstagram, FaYoutube, FaSearch, FaHome, FaLinkedin, FaPlus, FaMinus, FaChevronRight, FaExternalLinkAlt } from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";
import SearchPage from './SearchPage';

// Dropdown data structure
const dropdownData: Record<string, { name: string; href: string; description?: string; isExternal?: boolean }[]> = {
    'News': [
        { name: 'Pharma', href: '/news/pharma', description: 'Breaking healthcare updates' },
        { name: 'HealthTech', href: '/news/healthtech', description: 'Sector-wide developments' },
        { name: 'Hospital & Provider', href: '/news/finance', description: 'Healthcare policy changes' },
        { name: 'Finance', href: '/news/finance', description: 'Health tech innovations' },
    ],
    'VOH Exclusive': [
        { name: 'Listicles', href: '/exclusives/listicles', description: 'Expert conversations' },
        { name: 'Brand In Focus', href: '/exclusives/brand-in-focus', description: 'Thought leadership' },
    ],
    'VOH TV': [
        { name: 'Expert Speaks', href: '/voh-tv/expert-speaks', description: 'Expert conversations' },
        { name: 'Daily Broadcast', href: '/voh-tv/daily-broadcast', description: 'Daily updates' },
    ],
    'Events': [
        { name: 'Health Awareness', href: 'https://event.vohnetwork.com/events/publichealthawareness', description: 'Future conferences', isExternal: true },
        { name: 'Conference and Summits', href: 'https://event.vohnetwork.com/events/flagshipevent', description: 'Event archives', isExternal: true },
        { name: 'Brand Solutions', href: 'https://event.vohnetwork.com/events/brandsolutions', description: 'Online sessions', isExternal: true },
        { name: 'Impact Reports', href: '/impact-reports', description: 'Online sessions', isExternal: false },
    ],
    'Impact Reports': [
        { name: 'IVF', href: '/impact-reports/annual', description: 'Yearly summaries' },
    ],
};

// Nav items with external link flag
const navItems = [
    { name: 'News', href: '/news', hasDropdown: true, isExternal: false },
    { name: 'Podcast', href: '/podcast', hasDropdown: false, isExternal: false },
    { name: 'Insights', href: '/insights', hasDropdown: false, isExternal: false },
    { name: 'VOH Exclusive', href: '/exclusives', hasDropdown: true, isExternal: false },
    { name: 'VOH TV', href: '/voh-tv', hasDropdown: true, isExternal: false },
    { name: 'Events', href: 'https://event.vohnetwork.com/events', hasDropdown: true, isExternal: true },
    // { name: 'Impact Reports', href: '/Impact-Reports', hasDropdown: true, isExternal: false },
    { name: 'Collaborations', href: '/career', hasDropdown: false, isExternal: false },
];

const Navbar = () => {
    const [pathname, setPathname] = useState('/');
    const [searchQuery, setSearchQuery] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [mobileExpandedItem, setMobileExpandedItem] = useState<string | null>(null);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchInitialQuery, setSearchInitialQuery] = useState('');
    const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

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

    // Close dropdown when clicking outside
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

    // Open search page when user starts typing or clicks search
    const handleSearchFocus = () => {
        setSearchInitialQuery(searchQuery);
        setIsSearchOpen(true);
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchQuery(value);
        // Open search page when user starts typing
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

    // Custom Hamburger Icon Component
    const HamburgerIcon = ({ isOpen }: { isOpen: boolean }) => (
        <div className="flex flex-col justify-center items-center w-8 h-8 cursor-pointer">
            <span
                className={`block w-7 h-[3px] rounded-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[7px]' : ''}`}
            />
            <span
                className={`block w-7 h-[3px] rounded-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] my-[5px] transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}
            />
            <span
                className={`block w-7 h-[3px] rounded-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}
            />
        </div>
    );

    // Desktop Dropdown Component
    const DesktopDropdown = ({ itemName }: { itemName: string }) => {
        const items = dropdownData[itemName];
        if (!items) return null;

        const navItem = navItems.find(n => n.name === itemName);
        const isExternalNav = navItem?.isExternal || false;

        return (
            <div
                className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50"
                onMouseEnter={() => handleMouseEnter(itemName)}
                onMouseLeave={handleMouseLeave}
            >
                <div className="bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.25)] border border-gray-100 overflow-hidden min-w-[280px]">
                    <div className="bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] px-5 py-3">
                        <h3 className="text-white font-semibold text-sm tracking-wide flex items-center gap-2">
                            {itemName}
                            {isExternalNav && <FaExternalLinkAlt className="w-2.5 h-2.5" />}
                        </h3>
                    </div>
                    <div className="py-2">
                        {items.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                target={item.isExternal ? '_blank' : '_self'}
                                rel={item.isExternal ? 'noopener noreferrer' : undefined}
                                className="group flex items-center px-5 py-3 hover:bg-gradient-to-r hover:from-[#1D9AEC]/5 hover:to-[#1BC0A8]/5 transition-all duration-200"
                            >
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                                        <span className="text-gray-800 font-medium text-sm group-hover:text-[#1D9AEC] transition-colors duration-200">
                                            {item.name}
                                        </span>
                                        {item.isExternal && (
                                            <FaExternalLinkAlt className="w-2.5 h-2.5 text-gray-400 group-hover:text-[#1D9AEC]" />
                                        )}
                                    </div>
                                </div>
                                <FaChevronRight className="w-3 h-3 text-gray-300 group-hover:text-[#1BC0A8] group-hover:translate-x-1 transition-all duration-200" />
                            </a>
                        ))}
                    </div>
                    <div className="border-t border-gray-100 px-5 py-3 bg-gray-50/50">
                        <a
                            href={navItem?.href || '#'}
                            target={isExternalNav ? '_blank' : '_self'}
                            rel={isExternalNav ? 'noopener noreferrer' : undefined}
                            className="text-xs font-medium text-[#1D9AEC] hover:text-[#1BC0A8] transition-colors flex items-center gap-1"
                        >
                            View All {itemName}
                            {isExternalNav ? <FaExternalLinkAlt className="w-2.5 h-2.5" /> : <FaChevronRight className="w-2.5 h-2.5" />}
                        </a>
                    </div>
                </div>
            </div>
        );
    };

    // Mobile Dropdown Component
    const MobileDropdown = ({ itemName }: { itemName: string }) => {
        const items = dropdownData[itemName];
        if (!items) return null;

        const navItem = navItems.find(n => n.name === itemName);
        const isExternalNav = navItem?.isExternal || false;

        return (
            <div className="bg-gradient-to-r from-[#1D9AEC]/5 to-[#1BC0A8]/5 rounded-lg mt-1 overflow-hidden">
                {items.map((item) => (
                    <a
                        key={item.name}
                        href={item.href}
                        target={item.isExternal ? '_blank' : '_self'}
                        rel={item.isExternal ? 'noopener noreferrer' : undefined}
                        onClick={() => !item.isExternal && setIsMobileMenuOpen(false)}
                        className="flex items-center justify-between py-3 px-4 border-b border-gray-100 last:border-b-0 hover:bg-white/50 transition-colors"
                    >
                        <div>
                            <span className="text-gray-700 font-medium text-sm flex items-center gap-2">
                                {item.name}
                                {item.isExternal && <FaExternalLinkAlt className="w-2.5 h-2.5 text-gray-400" />}
                            </span>
                            {item.description && <p className="text-gray-400 text-xs mt-0.5">{item.description}</p>}
                        </div>
                        <FaChevronRight className="w-3 h-3 text-gray-400" />
                    </a>
                ))}
                <a
                    href={navItem?.href || '#'}
                    target={isExternalNav ? '_blank' : '_self'}
                    rel={isExternalNav ? 'noopener noreferrer' : undefined}
                    onClick={() => !isExternalNav && setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] text-white text-sm font-medium"
                >
                    View All {itemName}
                    {isExternalNav ? <FaExternalLinkAlt className="w-3 h-3" /> : <FaChevronRight className="w-3 h-3" />}
                </a>
            </div>
        );
    };

    // Social media links with colored backgrounds
    const socialLinks = [
        { Icon: FaFacebook, url: 'https://facebook.com', bgColor: '#1877F2' },
        { Icon: FaInstagram, url: 'https://instagram.com', gradient: true },
        { Icon: FaYoutube, url: 'https://youtube.com', bgColor: '#FF0000' },
        { Icon: FaXTwitter, url: 'https://twitter.com', bgColor: '#000000' },
        { Icon: FaLinkedin, url: 'https://linkedin.com', bgColor: '#0A66C2' },
    ];

    return (
        <>
            <nav className="w-full bg-white">
                {/* Top Bar with Auth Buttons (Left) and Social Icons (Right) - Hidden on mobile/tablet */}
                <div className="hidden lg:block w-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] py-1" style={{ fontFamily: "var(--font-ibm)" }}>
                    <div className="max-w-full px-4 md:px-8 lg:px-14 mx-auto flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <a href="/login" className="px-2 py-1 bg-transparent text-white rounded-lg text-[10px] font-bold border border-white hover:bg-white hover:text-[#1D9AEC] transition-colors">
                                LOGIN
                            </a>
                            <a href="/sign-up" className="px-2 py-1 bg-white text-[#1D9AEC] rounded-lg text-[10px] font-bold border border-white hover:bg-transparent hover:text-white transition-colors">
                                SIGNUP
                            </a>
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
                            <a href="/">
                                <img src="/NewWebsiteLogo.jpg" alt="VOH Logo" className="mx-auto h-14 w-auto" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Mobile & Tablet Header */}
                <div className="lg:hidden sticky top-0 left-0 right-0 z-50 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
                    <div className="flex items-center justify-between px-4 md:px-8 py-3 md:py-4">
                        <a href="/">
                            <img src="/NewWebsiteLogo.jpg" alt="VOH Logo" className="h-8 md:h-12 w-auto" />
                        </a>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setIsSearchOpen(true)}
                                className="p-2 text-gray-600 hover:text-[#1D9AEC] transition-colors"
                            >
                                <FaSearch size={20} />
                            </button>
                            <button onClick={toggleMobileMenu} className="p-2 focus:outline-none" aria-label="Toggle menu">
                                <HamburgerIcon isOpen={isMobileMenuOpen} />
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu Dropdown */}
                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-[80vh] opacity-100 overflow-y-auto' : 'max-h-0 opacity-0'}`}>
                        <div className="px-4 md:px-8 py-4 bg-white border-t border-gray-100">
                            <div className="flex flex-col space-y-1">
                                {navItems.map((item) => (
                                    <div key={item.name}>
                                        {item.hasDropdown ? (
                                            <>
                                                <button
                                                    onClick={() => toggleMobileDropdown(item.name)}
                                                    className={`w-full flex items-center justify-between text-gray-700 hover:text-[#5CC5E5] hover:bg-gray-50 font-medium text-base transition-colors py-3 px-2 rounded-lg ${isActive(item.href) ? 'text-[#5CC5E5] bg-gray-50' : ''}`}
                                                >
                                                    <span className="flex items-center gap-2">
                                                        {item.name}
                                                        {item.isExternal && <FaExternalLinkAlt className="w-2.5 h-2.5 text-gray-400" />}
                                                    </span>
                                                    {mobileExpandedItem === item.name ? (
                                                        <FaMinus className="w-3 h-3 text-[#1BC0A8] transition-all duration-200" />
                                                    ) : (
                                                        <FaPlus className="w-3 h-3 text-gray-400 transition-all duration-200" />
                                                    )}
                                                </button>
                                                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${mobileExpandedItem === item.name ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                                    <MobileDropdown itemName={item.name} />
                                                </div>
                                            </>
                                        ) : (
                                            <a
                                                href={item.href}
                                                target={item.isExternal ? '_blank' : '_self'}
                                                rel={item.isExternal ? 'noopener noreferrer' : undefined}
                                                onClick={() => !item.isExternal && setIsMobileMenuOpen(false)}
                                                className={`flex items-center justify-between text-gray-700 hover:text-[#5CC5E5] hover:bg-gray-50 font-medium text-base transition-colors py-3 px-2 rounded-lg ${isActive(item.href) ? 'text-[#5CC5E5] bg-gray-50' : ''}`}
                                            >
                                                <span className="flex items-center gap-2">
                                                    {item.name}
                                                    {item.isExternal && <FaExternalLinkAlt className="w-2.5 h-2.5 text-gray-400" />}
                                                </span>
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
                                <a href="/login" className="flex-1 px-4 py-2.5 bg-transparent text-center text-black rounded-lg font-medium text-sm border border-black hover:bg-gray-100 transition-colors">
                                    LOGIN
                                </a>
                                <a href="/sign-up" className="flex-1 px-4 py-2.5 bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8] text-center text-white rounded-lg font-medium text-sm hover:opacity-90 transition-opacity">
                                    SIGNUP
                                </a>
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
                                {/* Home Icon */}
                                <Link href="/" className="hover:opacity-90 transition-opacity">
                                    <Image src="/home.png" alt="Home" width={22} height={22} />
                                </Link>

                                {/* Navigation Links */}
                                <div className="flex items-center justify-center gap-8 ml-24">
                                    {navItems.map((item) => (
                                        <div
                                            key={item.name}
                                            className="relative dropdown-container"
                                            onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.name)}
                                            onMouseLeave={() => item.hasDropdown && handleMouseLeave()}
                                        >
                                            <a
                                                href={item.hasDropdown ? undefined : item.href}
                                                target={!item.hasDropdown && item.isExternal ? '_blank' : '_self'}
                                                rel={!item.hasDropdown && item.isExternal ? 'noopener noreferrer' : undefined}
                                                onClick={(e) => item.hasDropdown && e.preventDefault()}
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
                                            </a>
                                            {item.hasDropdown && activeDropdown === item.name && <DesktopDropdown itemName={item.name} />}
                                        </div>
                                    ))}
                                </div>

                                {/* Search Bar - Opens Search Page on Focus/Type */}
                                <form onSubmit={handleSearchSubmit} className="relative">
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
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Search Page Overlay */}
            <SearchPage
                isOpen={isSearchOpen}
                onClose={handleSearchClose}
                initialQuery={searchInitialQuery}
            />
        </>
    );
};

export default Navbar;