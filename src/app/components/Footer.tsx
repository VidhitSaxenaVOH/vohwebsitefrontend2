// 'use client';

// import React from 'react';
// import {
//   FaInstagram,
//   FaYoutube,
// } from 'react-icons/fa6';
// import { RiTwitterXFill } from "react-icons/ri";
// import { BiLogoFacebook } from "react-icons/bi";
// import { AiFillLinkedin } from "react-icons/ai";
// import Image from 'next/image';
// import { Copyright } from 'lucide-react';

// const Footer: React.FC = () => {
//   return (
//     <section className="bg-[#EBF2F3] overflow-hidden">
//       <link
//         href="https://fonts.googleapis.com/css2?family=Libertinus+Sans:ital,wght@0,400;0,700;1,400&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Roboto:ital,wght@0,100..900;1,100..900&family=Rozha+One&display=swap"
//         rel="stylesheet"
//       />

//       <div className="relative bg-white text-black pt-8 pb-4 overflow-hidden rounded-t-[40px]">
//         {/* Background Video Overlay */}
//         {/* <video
//           className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
//           autoPlay
//           loop
//           muted
//           playsInline
//         >
//           <source src="/beat/sinus-wave.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video> */}

//         {/* Content */}
//         <div className="relative z-10 max-w-7xl mx-auto text-center px-4 sm:px-6">
//           {/* Logo and Tagline */}
//           <div className="mb-4">
//             <div className="flex justify-center mb-4">
//               <Image
//                 src="/NewWebsiteLogo.jpg"
//                 alt="logo"
//                 width={200}
//                 height={200}
//                 className="object-contain w-28 sm:w-40 md:w-48 lg:w-[200px] h-auto"
//               />
//             </div>
//             <p className="max-w-3xl mx-auto text-sm sm:text-sm md:text-base font-semibold leading-relaxed">
//               Voice of Healthcare acts as an industry connect platform that
//               sources ideas, synergizes stakeholders, and solves bottlenecks to
//               advance healthcare relentlessly.
//             </p>
//           </div>
//           {/* Footer Links */}
//           <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto mt-8 mb-2">
//             {/* NEWS */}
//             <div className="flex flex-col items-center md:items-start text-left text-sm sm:text-base">
//               <h4 className="font-bold mb-3 sm:mb-4">NEWS</h4>
//               <ul className="space-y-1 font-semibold">
//                 <li>
//                   <a href="https://vohnetwork.com/news/healthtech" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Healthtech
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://vohnetwork.com/news/pharma" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Pharma
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://vohnetwork.com/news/hospitals-providers" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Hospitals & Providers
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://vohnetwork.com/news/diagnostics" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Diagnostics
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://vohnetwork.com/news/precision-medicine" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Precision Medicine
//                   </a>
//                 </li>
//               </ul>
//             </div>

//             {/* VOH TV */}
//             <div className="flex flex-col items-center md:items-start text-left text-sm sm:text-base">
//               <h4 className="font-bold mb-3 sm:mb-4">VOH TV</h4>
//               <ul className="space-y-1 font-semibold">
//                 <li>
//                   <a href="https://vohnetwork.com/voh-tv/expert-speaks" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Expert Speaks
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://vohnetwork.com/voh-tv/the-big-idea" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     The Big Idea
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://vohnetwork.com/voh-tv/daily-broadcast" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Daily Broadcast
//                   </a>
//                 </li>
//               </ul>
//             </div>

//             {/* EVENTS */}
//             <div className="flex flex-col items-center md:items-start text-left text-sm sm:text-base">
//               <h4 className="font-bold mb-3 sm:mb-4">EVENTS</h4>
//               <ul className="space-y-1 font-semibold">
//                 <li>
//                   <a href="https://event.vohnetwork.com/events/publichealthawareness" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Health Awareness
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://event.vohnetwork.com/events/flagshipevent" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Conferences & Summits
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://event.vohnetwork.com/events/brandsolutions" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Brand Solutions
//                   </a>
//                 </li>
//               </ul>
//             </div>

//             {/* VOH EXCLUSIVE */}
//             <div className="flex flex-col items-center md:items-start text-left text-sm sm:text-base">
//               <h4 className="font-bold mb-3 sm:mb-4">VOH EXCLUSIVE</h4>
//               <ul className="space-y-1 font-semibold">
//                 <li>
//                   <a href="https://vohnetwork.com/voh-exclusives/brands-in-focus" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Brands In Focus
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://vohnetwork.com/voh-exclusives/idea-leader" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Idea Leader
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://vohnetwork.com/voh-exclusives/listicles" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Listicles
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://vohnetwork.com/voh-exclusives/editorials" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Editorials
//                   </a>
//                 </li>
//               </ul>
//             </div>
//           </div>




//           {/* Social Icons */}
//           <div className="flex justify-center gap-4 sm:gap-6 mt-6 flex-wrap">
//             {[
//               { Icon: BiLogoFacebook, url: "https://www.facebook.com/vohglobal" },
//               { Icon: FaInstagram, url: "https://www.instagram.com/vohglobal/?igshid=NDk5N2NlZjQ%3D" },
//               { Icon: FaYoutube, url: "https://www.youtube.com/@VoiceofHealthcare" },
//               { Icon: RiTwitterXFill, url: "https://x.com/vohglobal" },
//               { Icon: AiFillLinkedin, url: "https://www.linkedin.com/company/vohglobal/?viewAsMember=true" },
//             ].map(({ Icon, url }, index) => (
//               <a
//                 key={index}
//                 href={url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center justify-center"
//               >
//                 <Icon
//                   className="w-8 h-8 sm:w-10 sm:h-10 cursor-pointer text-[#1CB3C2] p-1 bg-white rounded-full 
//         hover:bg-[#1CB3C2] hover:text-white transition-all duration-300 transform hover:scale-110"
//                 />
//               </a>
//             ))}
//           </div>


//           {/* Bottom Links */}
//           <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 text-xs sm:text-sm mt-4 font-semibold">
//             <span className="hover:text-[#1CB3C2]"><a href="https://vohnetwork.com/about-us" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     About Us
//                   </a></span>
//             <span className="hidden sm:inline text-lg">•</span>
//             <span className="hover:text-[#1CB3C2]"><a href="https://vohnetwork.com/mission-statement" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Ethics
//                   </a></span>
//             <span className="hidden sm:inline text-lg">•</span>
//             <span className="hover:text-[#1CB3C2]"><a href="https://vohnetwork.com/privacy-policy" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Privacy Policy
//                   </a></span>
//             <span className="hidden sm:inline text-lg">•</span>
//             <span className="hover:text-[#1CB3C2]"><a href="https://vohnetwork.com/refund-policy" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Refund Policy
//                   </a></span>
//             <span className="hidden sm:inline text-lg">•</span>
//             <span className="hover:text-[#1CB3C2]"><a href="https://vohnetwork.com/terms-and-conditions" target="_blank" rel="noopener noreferrer" className="hover:text-[#1CB3C2]">
//                     Terms & Conditions
//                   </a></span>
//           </div>
//         </div>
//       </div>

//       <div className="bg-[#1CB3C2] text-center py-2 px-2">
//         <p className="text-white text-xs sm:text-sm md:text-md font-bold flex justify-center items-center gap-1 sm:gap-2">
//           <Copyright size={18} className="sm:w-5 sm:h-5" /> ALL RIGHTS RESERVED BY VOH 2025
//         </p>
//       </div>
//     </section>
//   );
// };

// export default Footer;




// 'use client';

// import React from 'react';
// import {
//   FaInstagram,
//   FaYoutube,
// } from 'react-icons/fa6';
// import { RiTwitterXFill } from "react-icons/ri";
// import { BiLogoFacebook } from "react-icons/bi";
// import { AiFillLinkedin } from "react-icons/ai";
// import Image from 'next/image';

// const Footer: React.FC = () => {
//   const footerLinks = {
//     news: {
//       title: 'NEWS',
//       links: [
//         { label: 'Healthtech', href: 'https://vohnetwork.com/news/healthtech' },
//         { label: 'Pharma', href: 'https://vohnetwork.com/news/pharma' },
//         { label: 'Hospitals & Providers', href: 'https://vohnetwork.com/news/hospitals-providers' },
//         { label: 'Diagnostics', href: 'https://vohnetwork.com/news/diagnostics' },
//         { label: 'Precision Medicine', href: 'https://vohnetwork.com/news/precision-medicine' },
//       ],
//     },
//     vohTv: {
//       title: 'VOH TV',
//       links: [
//         { label: 'Expert Speaks', href: 'https://vohnetwork.com/voh-tv/expert-speaks' },
//         { label: 'The Big Idea', href: 'https://vohnetwork.com/voh-tv/the-big-idea' },
//         { label: 'Daily Broadcast', href: 'https://vohnetwork.com/voh-tv/daily-broadcast' },
//       ],
//     },
//     events: {
//       title: 'EVENTS',
//       links: [
//         { label: 'Health Awareness', href: 'https://event.vohnetwork.com/events/publichealthawareness' },
//         { label: 'Conferences & Summits', href: 'https://event.vohnetwork.com/events/flagshipevent' },
//         { label: 'Brand Solutions', href: 'https://event.vohnetwork.com/events/brandsolutions' },
//       ],
//     },
//     vohExclusive: {
//       title: 'VOH EXCLUSIVE',
//       links: [
//         { label: 'Brands In Focus', href: 'https://vohnetwork.com/voh-exclusives/brands-in-focus' },
//         { label: 'Idea Leader', href: 'https://vohnetwork.com/voh-exclusives/idea-leader' },
//         { label: 'Listicles', href: 'https://vohnetwork.com/voh-exclusives/listicles' },
//         { label: 'Editorials', href: 'https://vohnetwork.com/voh-exclusives/editorials' },
//       ],
//     },
//   };

//   const socialLinks = [
//     { Icon: BiLogoFacebook, url: 'https://www.facebook.com/vohglobal', color: '#1877F2' },
//     { Icon: FaInstagram, url: 'https://www.instagram.com/vohglobal/?igshid=NDk5N2NlZjQ%3D', gradient: true },
//     { Icon: FaYoutube, url: 'https://www.youtube.com/@VoiceofHealthcare', color: '#FF0000' },
//     { Icon: RiTwitterXFill, url: 'https://x.com/vohglobal', color: '#000000' },
//     { Icon: AiFillLinkedin, url: 'https://www.linkedin.com/company/vohglobal/?viewAsMember=true', color: '#0A66C2' },
//   ];

//   const bottomLinks = [
//     { label: 'About Us', href: 'https://vohnetwork.com/about-us' },
//     { label: 'Ethics', href: 'https://vohnetwork.com/mission-statement' },
//     { label: 'Privacy Policy', href: 'https://vohnetwork.com/privacy-policy' },
//     { label: 'Refund Policy', href: 'https://vohnetwork.com/refund-policy' },
//     { label: 'Terms & Conditions', href: 'https://vohnetwork.com/terms-and-conditions' },
//   ];

//   const LinkColumn = ({ title, links }: { title: string; links: { label: string; href: string }[] }) => (
//     <div className="flex flex-col">
//       <h4 className="font-bold text-base md:text-lg mb-3 text-black">{title}</h4>
//       <ul className="space-y-2">
//         {links.map((link, index) => (
//           <li key={index}>
//             <a
//               href={link.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-gray-700 hover:text-[#1CB3C2] transition-colors duration-200 text-sm md:text-base"
//             >
//               {link.label}
//             </a>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );

//   return (
//     <footer className="bg-[#EBF2F3]">
//       <div className="bg-white rounded-t-[40px] pt-10 pb-6">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           {/* Desktop Layout */}
//           <div className="hidden lg:flex lg:gap-12 xl:gap-16">
//             {/* Logo and Tagline - Left Side */}
//             <div className="shrink-0 max-w-sm">
//               <div className="mb-4">
//                 <Image
//                   src="/NewWebsiteLogo.jpg"
//                   alt="Voice of Healthcare Logo"
//                   width={180}
//                   height={100}
//                   className="object-contain h-auto"
//                 />
//               </div>
//               <p className="text-[#3F3F3F] font-medium text-base leading-tight">
//                 Voice of Healthcare acts as an industry connect platform that sources ideas, synergizes stakeholders, and solves bottlenecks to advance healthcare relentlessly.
//               </p>
//             </div>

//             {/* Links Columns - Right Side */}
//             <div className="flex-1 grid grid-cols-4 gap-8 font-medium leading-tight">
//               <LinkColumn title={footerLinks.news.title} links={footerLinks.news.links} />
//               <LinkColumn title={footerLinks.vohTv.title} links={footerLinks.vohTv.links} />
//               <LinkColumn title={footerLinks.events.title} links={footerLinks.events.links} />
//               <LinkColumn title={footerLinks.vohExclusive.title} links={footerLinks.vohExclusive.links} />
//             </div>
//           </div>

//           {/* Mobile/Tablet Layout */}
//           <div className="lg:hidden">
//             {/* Centered Logo */}
//             <div className="flex justify-center mb-4">
//               <Image
//                 src="/NewWebsiteLogo.jpg"
//                 alt="Voice of Healthcare Logo"
//                 width={160}
//                 height={90}
//                 className="object-contain h-auto w-36 sm:w-44 md:w-52"
//               />
//             </div>

//             {/* Centered Tagline */}
//             <p className="text-center text-[#3F3F3F] font-medium text-base sm:text-lg leading-tight max-w-2xl mx-auto mb-8 px-2">
//               Voice of Healthcare acts as an industry connect platform that sources ideas, synergizes stakeholders, and solves bottlenecks to advance healthcare relentlessly.
//             </p>

//             {/* Links Grid - 2 columns on mobile, 4 on tablet */}
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-6 mb-8 leading-tight">
//               <LinkColumn title={footerLinks.news.title} links={footerLinks.news.links} />
//               <LinkColumn title={footerLinks.vohTv.title} links={footerLinks.vohTv.links} />
//               <LinkColumn title={footerLinks.events.title} links={footerLinks.events.links} />
//               <LinkColumn title={footerLinks.vohExclusive.title} links={footerLinks.vohExclusive.links} />
//             </div>
//           </div>

//           {/* Social Icons - Centered */}
//           <div className="flex justify-center items-center gap-9 sm:gap-6 mt-6 lg:mt-8 mb-4">
//             {socialLinks.map(({ Icon, url, color, gradient }, index) => (
//               <a
//                 key={index}
//                 href={url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="group"
//               >
//                 <div
//                   className={`w-6 h-6 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 ${
//                     gradient
//                       ? 'bg-linear-to-tr from-[#FCAF45] via-[#E1306C] to-[#833AB4]'
//                       : ''
//                   }`}
//                   style={!gradient ? { backgroundColor: color } : {}}
//                 >
//                   <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
//                 </div>
//               </a>
//             ))}
//           </div>

//           {/* Bottom Links */}
//           <div className="flex flex-wrap justify-center items-center gap-x-2 sm:gap-x-4 gap-y-2 text-base mt-4">
//             {bottomLinks.map((link, index) => (
//               <React.Fragment key={index}>
//                 <a
//                   href={link.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-[#3F3F3F] font-medium hover:text-[#1CB3C2] transition-colors duration-200"
//                 >
//                   {link.label}
//                 </a>
//                 {index < bottomLinks.length - 1 && (
//                   <span className="text-[#3F3F3F] text-lg hidden sm:inline">•</span>
//                 )}
//               </React.Fragment>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Copyright Bar */}
//       <div className="bg-[#1CB3C2] py-3">
//         <p className="text-white text-sm sm:text-base font-bold text-center flex items-center justify-center gap-1">
//           <span>©</span>
//           <span>ALL RIGHTS RESERVED BY VOH 2025</span>
//         </p>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


// 'use client';

// import React from 'react';
// import {
//   FaInstagram,
//   FaYoutube,
// } from 'react-icons/fa6';
// import { RiTwitterXFill } from "react-icons/ri";
// import { BiLogoFacebook } from "react-icons/bi";
// import { AiFillLinkedin } from "react-icons/ai";
// import Image from 'next/image';

// const Footer: React.FC = () => {
//   const footerLinks = {
//     news: {
//       title: 'NEWS',
//       links: [
//         { label: 'Healthtech', href: 'https://vohnetwork.com/news/healthtech' },
//         { label: 'Pharma', href: 'https://vohnetwork.com/news/pharma' },
//         { label: 'Hospitals & Providers', href: 'https://vohnetwork.com/news/hospitals-providers' },
//         { label: 'Diagnostics', href: 'https://vohnetwork.com/news/diagnostics' },
//         { label: 'Precision Medicine', href: 'https://vohnetwork.com/news/precision-medicine' },
//       ],
//     },
//     vohTv: {
//       title: 'VOH TV',
//       links: [
//         { label: 'Expert Speaks', href: 'https://vohnetwork.com/voh-tv/expert-speaks' },
//         { label: 'The Big Idea', href: 'https://vohnetwork.com/voh-tv/the-big-idea' },
//         { label: 'Daily Broadcast', href: 'https://vohnetwork.com/voh-tv/daily-broadcast' },
//       ],
//     },
//     events: {
//       title: 'EVENTS',
//       links: [
//         { label: 'Health Awareness', href: 'https://event.vohnetwork.com/events/publichealthawareness' },
//         { label: 'Conferences & Summits', href: 'https://event.vohnetwork.com/events/flagshipevent' },
//         { label: 'Brand Solutions', href: 'https://event.vohnetwork.com/events/brandsolutions' },
//       ],
//     },
//     vohExclusive: {
//       title: 'VOH EXCLUSIVE',
//       links: [
//         { label: 'Brands In Focus', href: 'https://vohnetwork.com/voh-exclusives/brands-in-focus' },
//         { label: 'Idea Leader', href: 'https://vohnetwork.com/voh-exclusives/idea-leader' },
//         { label: 'Listicles', href: 'https://vohnetwork.com/voh-exclusives/listicles' },
//         { label: 'Editorials', href: 'https://vohnetwork.com/voh-exclusives/editorials' },
//       ],
//     },
//   };

//   const socialLinks = [
//     { Icon: BiLogoFacebook, url: 'https://www.facebook.com/vohglobal', color: '#1877F2' },
//     { Icon: FaInstagram, url: 'https://www.instagram.com/vohglobal/?igshid=NDk5N2NlZjQ%3D', gradient: true },
//     { Icon: FaYoutube, url: 'https://www.youtube.com/@VoiceofHealthcare', color: '#FF0000' },
//     { Icon: RiTwitterXFill, url: 'https://x.com/vohglobal', color: '#000000' },
//     { Icon: AiFillLinkedin, url: 'https://www.linkedin.com/company/vohglobal/?viewAsMember=true', color: '#0A66C2' },
//   ];

//   const bottomLinks = [
//     { label: 'About Us', href: 'https://vohnetwork.com/about-us' },
//     { label: 'Ethics', href: 'https://vohnetwork.com/mission-statement' },
//     { label: 'Privacy Policy', href: 'https://vohnetwork.com/privacy-policy' },
//     { label: 'Refund Policy', href: 'https://vohnetwork.com/refund-policy' },
//     { label: 'Terms & Conditions', href: 'https://vohnetwork.com/terms-and-conditions' },
//   ];

//   // Mobile Link Column - Compact
//   const MobileLinkColumn = ({ title, links }: { title: string; links: { label: string; href: string }[] }) => (
//     <div className="flex flex-col">
//       <h4 className="font-bold text-[10px] sm:text-xs mb-1.5 sm:mb-2 text-black">{title}</h4>
//       <ul className="space-y-0 sm:space-y-1">
//         {links.map((link, index) => (
//           <li key={index}>
//             <a
//               href={link.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-gray-600 hover:text-[#1CB3C2] transition-colors duration-200 text-[8px] sm:text-[10px] leading-tight"
//             >
//               {link.label}
//             </a>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );

//   // Desktop Link Column
//   const DesktopLinkColumn = ({ title, links }: { title: string; links: { label: string; href: string }[] }) => (
//     <div className="flex flex-col">
//       <h4 className="font-bold text-base md:text-lg mb-3 text-black">{title}</h4>
//       <ul className="space-y-2">
//         {links.map((link, index) => (
//           <li key={index}>
//             <a
//               href={link.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-gray-700 hover:text-[#1CB3C2] transition-colors duration-200 text-sm md:text-base"
//             >
//               {link.label}
//             </a>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );

//   return (
//     <footer className="bg-[#EBF2F3]">
//       <div className="bg-white rounded-t-[20px] sm:rounded-t-[40px] pt-6 sm:pt-8 lg:pt-10 pb-4 sm:pb-6" style={{ fontFamily: "var(--font-ibm)" }}>
//         <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">

//           {/* Mobile & Tablet Layout */}
//           <div className="lg:hidden">
//             {/* Centered Logo */}
//             <div className="flex justify-center mb-3 sm:mb-4">
//               <Image
//                 src="/NewWebsiteLogo.jpg"
//                 alt="Voice of Healthcare Logo"
//                 width={120}
//                 height={70}
//                 className="object-contain h-auto w-24 sm:w-32 md:w-40"
//               />
//             </div>

//             {/* Centered Tagline */}
//             <p className="text-center text-gray-600 text-[10px] sm:text-xs md:text-sm leading-snug max-w-md mx-auto mb-4 sm:mb-6 px-2">
//               Voice of Healthcare acts as an industry connect platform that sources ideas, synergizes stakeholders, and solves bottlenecks to advance healthcare relentlessly.
//             </p>

//             {/* Links Grid - 4 columns */}
//             <div className="grid grid-cols-4 gap-2 sm:gap-4 mb-4 sm:mb-6 px-4 space-y-1 sm:space-y-0">
//               <MobileLinkColumn title={footerLinks.news.title} links={footerLinks.news.links} />
//               <MobileLinkColumn title={footerLinks.vohTv.title} links={footerLinks.vohTv.links} />
//               <MobileLinkColumn title={footerLinks.events.title} links={footerLinks.events.links} />
//               <MobileLinkColumn title={footerLinks.vohExclusive.title} links={footerLinks.vohExclusive.links} />
//             </div>

//             {/* Social Icons */}
//             <div className="flex justify-center items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
//               {socialLinks.map(({ Icon, url, color, gradient }, index) => (
//                 <a
//                   key={index}
//                   href={url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="group"
//                 >
//                   <div
//                     className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 ${
//                       gradient
//                         ? 'bg-linear-to-tr from-[#FCAF45] via-[#E1306C] to-[#833AB4]'
//                         : ''
//                     }`}
//                     style={!gradient ? { backgroundColor: color } : {}}
//                   >
//                     <Icon className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-white" />
//                   </div>
//                 </a>
//               ))}
//             </div>

//             {/* Bottom Links */}
//             <div className="flex flex-wrap justify-center items-center gap-x-1.5 sm:gap-x-2 gap-y-1 text-[9px] sm:text-xs">
//               {bottomLinks.map((link, index) => (
//                 <React.Fragment key={index}>
//                   <a
//                     href={link.href}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-gray-600 hover:text-[#1CB3C2] transition-colors duration-200"
//                   >
//                     {link.label}
//                   </a>
//                   {index < bottomLinks.length - 1 && (
//                     <span className="text-gray-400 text-[8px] sm:text-xs">•</span>
//                   )}
//                 </React.Fragment>
//               ))}
//             </div>
//           </div>

//           {/* Desktop Layout */}
//           <div className="hidden lg:flex lg:gap-12 xl:gap-16">
//             {/* Logo and Tagline - Left Side */}
//             <div className="shrink-0 max-w-sm">
//               <div className="mb-4">
//                 <Image
//                   src="/NewWebsiteLogo.jpg"
//                   alt="Voice of Healthcare Logo"
//                   width={180}
//                   height={100}
//                   className="object-contain h-auto"
//                 />
//               </div>
//               <p className="text-[#3F3F3F]/80 font-medium text-sm leading-tight">
//                 Voice of Healthcare acts as an industry connect platform that sources ideas, synergizes stakeholders, and solves bottlenecks to advance healthcare relentlessly.
//               </p>
//             </div>

//             {/* Links Columns - Right Side */}
//             <div className="flex-1 grid grid-cols-4 gap-8 font-medium leading-tight">
//               <DesktopLinkColumn title={footerLinks.news.title} links={footerLinks.news.links} />
//               <DesktopLinkColumn title={footerLinks.vohTv.title} links={footerLinks.vohTv.links} />
//               <DesktopLinkColumn title={footerLinks.events.title} links={footerLinks.events.links} />
//               <DesktopLinkColumn title={footerLinks.vohExclusive.title} links={footerLinks.vohExclusive.links} />
//             </div>
//           </div>

//           {/* Desktop Social Icons & Bottom Links */}
//           <div className="hidden lg:block">
//             {/* Social Icons */}
//             <div className="flex justify-center items-center gap-6 mt-6 mb-4">
//               {socialLinks.map(({ Icon, url, color, gradient }, index) => (
//                 <a
//                   key={index}
//                   href={url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="group"
//                 >
//                   <div
//                     className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 ${
//                       gradient
//                         ? 'bg-linear-to-tr from-[#FCAF45] via-[#E1306C] to-[#833AB4]'
//                         : ''
//                     }`}
//                     style={!gradient ? { backgroundColor: color } : {}}
//                   >
//                     <Icon className="w-6 h-6 text-white" />
//                   </div>
//                 </a>
//               ))}
//             </div>

//             {/* Bottom Links */}
//             <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-base mt-4">
//               {bottomLinks.map((link, index) => (
//                 <React.Fragment key={index}>
//                   <a
//                     href={link.href}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-[#3F3F3F] font-medium hover:text-[#1CB3C2] transition-colors duration-200"
//                   >
//                     {link.label}
//                   </a>
//                   {index < bottomLinks.length - 1 && (
//                     <span className="text-[#3F3F3F] text-lg">•</span>
//                   )}
//                 </React.Fragment>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Copyright Bar */}
//       <div className="bg-[#1CB3C2] py-2 sm:py-3">
//         <p className="text-white text-[10px] sm:text-sm md:text-base font-bold text-center flex items-center justify-center gap-1">
//           <span>©</span>
//           <span>ALL RIGHTS RESERVED BY VOH 2025</span>
//         </p>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


'use client';

import React from 'react';
import {
  FaInstagram,
  FaYoutube,
} from 'react-icons/fa6';
import { RiTwitterXFill } from "react-icons/ri";
import { BiLogoFacebook } from "react-icons/bi";
import { AiFillLinkedin } from "react-icons/ai";
import Image from 'next/image';

const Footer: React.FC = () => {
  const footerLinks = {
    news: {
      title: 'NEWS',
      links: [
        { label: 'Healthtech', href: 'https://vohnetwork.com/news/healthtech' },
        { label: 'Pharma', href: 'https://vohnetwork.com/news/pharma' },
        { label: 'Hospitals & Providers', href: 'https://vohnetwork.com/news/hospitals-providers' },
        { label: 'Diagnostics', href: 'https://vohnetwork.com/news/diagnostics' },
        { label: 'Precision Medicine', href: 'https://vohnetwork.com/news/precision-medicine' },
      ],
    },
    vohTv: {
      title: 'VOH TV',
      links: [
        { label: 'Expert Speaks', href: 'https://vohnetwork.com/voh-tv/expert-speaks' },
        { label: 'Daily Broadcast', href: 'https://vohnetwork.com/voh-tv/daily-broadcast' },
      ],
    },
    podcast: {
      title: 'PODCAST',
      links: [
        { label: 'The Big Idea', href: 'https://vohnetwork.com/podcast/daily-broadcast' },
        { label: 'Bold Voices', href: 'https://vohnetwork.com/podcast/expert-speaks' },
      ],
    },
    vohExclusive: {
      title: 'VOH EXCLUSIVE',
      links: [
        { label: 'Brands In Focus', href: 'https://vohnetwork.com/voh-exclusives/brands-in-focus' },
        { label: 'Idea Leader', href: 'https://vohnetwork.com/voh-exclusives/idea-leader' },
        { label: 'Listicles', href: 'https://vohnetwork.com/voh-exclusives/listicles' },
        { label: 'Editorials', href: 'https://vohnetwork.com/voh-exclusives/editorials' },
      ],
    },
    events: {
      title: 'EVENTS',
      links: [
        { label: 'Health Awareness', href: 'https://event.vohnetwork.com/events/publichealthawareness' },
        { label: 'Conferences & Summits', href: 'https://event.vohnetwork.com/events/flagshipevent' },
        { label: 'Brand Solutions', href: 'https://event.vohnetwork.com/events/brandsolutions' },
      ],
    },
  };

  const socialLinks = [
    { Icon: BiLogoFacebook, url: 'https://www.facebook.com/vohglobal', color: '#1877F2' },
    { Icon: FaInstagram, url: 'https://www.instagram.com/vohglobal/?igshid=NDk5N2NlZjQ%3D', gradient: true },
    { Icon: FaYoutube, url: 'https://www.youtube.com/@VoiceofHealthcare', color: '#FF0000' },
    { Icon: RiTwitterXFill, url: 'https://x.com/vohglobal', color: '#000000' },
    { Icon: AiFillLinkedin, url: 'https://www.linkedin.com/company/vohglobal/?viewAsMember=true', color: '#0A66C2' },
  ];

  const bottomLinks = [
    { label: 'About Us', href: 'https://vohnetwork.com/about-us' },
    { label: 'Ethics', href: 'https://vohnetwork.com/mission-statement' },
    { label: 'Privacy Policy', href: 'https://vohnetwork.com/privacy-policy' },
    { label: 'Refund Policy', href: 'https://vohnetwork.com/refund-policy' },
    { label: 'Terms & Conditions', href: 'https://vohnetwork.com/terms-and-conditions' },
  ];

  // Mobile Link Column - Compact
  const MobileLinkColumn = ({ title, links }: { title: string; links: { label: string; href: string }[] }) => (
    <div className="flex flex-col">
      <h4 className="font-bold text-[9px] sm:text-xs mb-1 sm:mb-2 text-black">{title}</h4>
      <ul className="space-y-0.5 sm:space-y-1">
        {links.map((link, index) => (
          <li key={index}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#1CB3C2] transition-colors duration-200 text-[7px] sm:text-[9px] leading-tight block"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  // Desktop Link Column
  const DesktopLinkColumn = ({ title, links }: { title: string; links: { label: string; href: string }[] }) => (
    <div className="flex flex-col">
      <h4 className="font-bold text-base mb-3 text-black">{title}</h4>
      <ul className="space-y-2">
        {links.map((link, index) => (
          <li key={index}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-[#1CB3C2] transition-colors duration-200 text-sm"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  // Combined Column for VOH TV + PODCAST (Desktop)
  const CombinedTvPodcastColumn = () => (
    <div className="flex flex-col">
      {/* VOH TV Section */}
      <div className="mb-4">
        <h4 className="font-bold text-base mb-3 text-black">{footerLinks.vohTv.title}</h4>
        <ul className="space-y-2">
          {footerLinks.vohTv.links.map((link, index) => (
            <li key={index}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-[#1CB3C2] transition-colors duration-200 text-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* PODCAST Section */}
      <div>
        <h4 className="font-bold text-base mb-3 text-black">{footerLinks.podcast.title}</h4>
        <ul className="space-y-2">
          {footerLinks.podcast.links.map((link, index) => (
            <li key={index}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-[#1CB3C2] transition-colors duration-200 text-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  // Combined Column for VOH TV + PODCAST (Mobile)
  const MobileCombinedTvPodcastColumn = () => (
    <div className="flex flex-col">
      {/* VOH TV Section */}
      <div className="mb-2">
        <h4 className="font-bold text-[9px] sm:text-xs mb-1 sm:mb-2 text-black">{footerLinks.vohTv.title}</h4>
        <ul className="space-y-0.5 sm:space-y-1">
          {footerLinks.vohTv.links.map((link, index) => (
            <li key={index}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-[#1CB3C2] transition-colors duration-200 text-[7px] sm:text-[9px] leading-tight block"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* PODCAST Section */}
      <div>
        <h4 className="font-bold text-[9px] sm:text-xs mb-1 sm:mb-2 text-black">{footerLinks.podcast.title}</h4>
        <ul className="space-y-0.5 sm:space-y-1">
          {footerLinks.podcast.links.map((link, index) => (
            <li key={index}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-[#1CB3C2] transition-colors duration-200 text-[7px] sm:text-[9px] leading-tight block"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <footer className="bg-[#EBF2F3]">
      <div className="bg-white rounded-t-[20px] sm:rounded-t-[40px] pt-6 sm:pt-8 lg:pt-10 pb-4 sm:pb-6" style={{ fontFamily: "var(--font-poppins)" }}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">

          {/* Mobile & Tablet Layout */}
          <div className="lg:hidden">
            {/* Centered Logo */}
            <div className="flex justify-center mb-3 sm:mb-4">
              <Image
                src="/NewWebsiteLogo.jpg"
                alt="Voice of Healthcare Logo"
                width={120}
                height={70}
                className="object-contain h-auto w-24 sm:w-32 md:w-40"
              />
            </div>

            {/* Centered Tagline */}
            <p className="text-center text-gray-600 text-[10px] sm:text-xs md:text-sm leading-snug max-w-md mx-auto mb-4 sm:mb-6 px-2">
              Voice of Healthcare acts as an industry connect platform that sources ideas, synergizes stakeholders, and solves bottlenecks to advance healthcare relentlessly.
            </p>

            {/* Links Grid - 5 columns for mobile (News, VOH TV+Podcast combined, VOH Exclusive, Events) */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-4 sm:mb-6 px-2 sm:px-4">
              <MobileLinkColumn title={footerLinks.news.title} links={footerLinks.news.links} />
              <MobileCombinedTvPodcastColumn />
              <MobileLinkColumn title={footerLinks.vohExclusive.title} links={footerLinks.vohExclusive.links} />
              <MobileLinkColumn title={footerLinks.events.title} links={footerLinks.events.links} />
            </div>

            {/* Social Icons */}
            <div className="flex justify-center items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
              {socialLinks.map(({ Icon, url, color, gradient }, index) => (
                <a
                  key={index}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <div
                    className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 ${gradient
                      ? 'bg-linear-to-tr from-[#FCAF45] via-[#E1306C] to-[#833AB4]'
                      : ''
                      }`}
                    style={!gradient ? { backgroundColor: color } : {}}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                </a>
              ))}
            </div>

            {/* Bottom Links */}
            <div className="flex flex-wrap justify-center items-center gap-x-1.5 sm:gap-x-3 gap-y-1 text-[9px] sm:text-xs">
              {bottomLinks.map((link, index) => (
                <React.Fragment key={index}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-[#1CB3C2] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                  {index < bottomLinks.length - 1 && (
                    <span className="text-gray-400 text-[8px] sm:text-xs">•</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden lg:flex lg:gap-10 xl:gap-16">
            {/* Logo and Tagline - Left Side */}
            <div className="shrink-0 max-w-xs xl:max-w-sm">
              <div className="mb-4">
                <Image
                  src="/NewWebsiteLogo.jpg"
                  alt="Voice of Healthcare Logo"
                  width={180}
                  height={100}
                  className="object-contain h-auto"
                />
              </div>
              <p className="text-[#3F3F3F]/80 font-medium text-[11px] leading-relaxed">
                Voice of Healthcare acts as an industry connect platform that sources ideas, synergizes stakeholders, and solves bottlenecks to advance healthcare relentlessly.
              </p>
            </div>

            {/* Links Columns - Right Side (5 columns: News, VOH TV + Podcast, VOH Exclusive, Events) */}
            <div className="flex-1 grid grid-cols-4 gap-6 xl:gap-10 font-medium leading-tight">
              <DesktopLinkColumn title={footerLinks.news.title} links={footerLinks.news.links} />
              <CombinedTvPodcastColumn />
              <DesktopLinkColumn title={footerLinks.vohExclusive.title} links={footerLinks.vohExclusive.links} />
              <DesktopLinkColumn title={footerLinks.events.title} links={footerLinks.events.links} />
            </div>
          </div>

          {/* Desktop Social Icons & Bottom Links */}
          <div className="hidden lg:block">
            {/* Social Icons */}
            <div className="flex justify-center items-center gap-5 mt-8 mb-5">
              {socialLinks.map(({ Icon, url, color, gradient }, index) => (
                <a
                  key={index}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 ${gradient
                      ? 'bg-gradient-to-tr from-[#FCAF45] via-[#E1306C] to-[#833AB4]'
                      : ''
                      }`}
                    style={!gradient ? { backgroundColor: color } : {}}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </a>
              ))}
            </div>

            {/* Bottom Links */}
            <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-base mt-5">
              {bottomLinks.map((link, index) => (
                <React.Fragment key={index}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3F3F3F] font-medium hover:text-[#1CB3C2] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                  {index < bottomLinks.length - 1 && (
                    <span className="text-[#3F3F3F] text-lg">•</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#1CB3C2] py-2.5 sm:py-3">
        <p className="text-white text-[10px] sm:text-sm md:text-base font-bold text-center flex items-center justify-center gap-1">
          <span>©</span>
          <span>
            ALL RIGHTS RESERVED BY VOH {new Date().getFullYear()}
          </span>
        </p>
      </div>

    </footer>
  );
};

export default Footer;