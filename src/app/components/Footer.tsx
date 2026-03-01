'use client';

import React from 'react';
import { FaInstagram, FaYoutube } from 'react-icons/fa6';
import { RiTwitterXFill } from "react-icons/ri";
import { BiLogoFacebook } from "react-icons/bi";
import { AiFillLinkedin } from "react-icons/ai";
import Image from 'next/image';

interface LinkItem {
  label: string;
  href: string;
}

// ── Data ──────────────────────────────────────────────────────────────────────

const footerLinks = {
  news: {
    title: 'NEWS',
    links: [
      { label: 'Healthtech', href: '/news/healthtech' },
      { label: 'Pharma', href: '/news/pharma' },
      { label: 'Hospitals & Providers', href: '/news/hospitals-providers' },
      { label: 'Diagnostics', href: '/news/diagnostics' },
      { label: 'Precision Medicine', href: '/news/precision-medicine' },
    ],
  },
  vohTv: {
    title: 'VOH TV',
    links: [
      { label: 'Expert Speaks', href: '/voh-tv/expert-speaks' },
      { label: 'Daily Broadcast', href: '/voh-tv/daily-broadcast' },
    ],
  },
  podcast: {
    title: 'PODCAST',
    links: [
      { label: 'Podcast', href: '/podcast' },
    ],
  },
  vohExclusive: {
    title: 'VOH EXCLUSIVE',
    links: [
      { label: 'Brands In Focus', href: '/voh-exclusives/brand-in-focus' },
      { label: 'Idea Leader', href: '/voh-exclusives/idea-leader' },
      { label: 'Listicles', href: '/voh-exclusives/listicles' },
      { label: 'Editorials', href: '/voh-exclusives/editorials' },
      { label: 'Knowledge Hub', href: '/voh-exclusives/knowledge-hub' },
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
  vohProducts: {
    title: 'VOH PRODUCTS',
    links: [
      { label: 'VOH Products', href: '/voh-products' },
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
  { label: 'About Us', href: '/about-us' },
  { label: 'Careers', href: '/career' },
  { label: 'Ethics', href: '/ethics' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Refund Policy', href: '/refund-policy' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { label: 'AI Editorial Policy', href: '/ai-editorial-policy' },
];

// ── Sub-components (must be outside Footer to avoid "component during render" lint error) ──

function MobileLinkColumn({ title, links }: { title: string; links: LinkItem[] }) {
  return (
    <div className="flex flex-col">
      <h4 className="font-bold text-[9px] sm:text-xs mb-1 sm:mb-2 text-black">{title}</h4>
      <ul className="space-y-0.5 sm:space-y-1">
        {links.map((link, index) => (
          <li key={index}>
            <a
              href={link.href}
              target="_self"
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
}

function DesktopLinkColumn({ title, links }: { title: string; links: LinkItem[] }) {
  return (
    <div className="flex flex-col">
      <h4 className="font-bold text-base mb-3 text-black">{title}</h4>
      <ul className="space-y-2">
        {links.map((link, index) => (
          <li key={index}>
            <a
              href={link.href}
              target="_self"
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
}

function CombinedTvPodcastColumn() {
  return (
    <div className="flex flex-col">
      <div className="mb-4">
        <h4 className="font-bold text-base mb-3 text-black">{footerLinks.vohTv.title}</h4>
        <ul className="space-y-2">
          {footerLinks.vohTv.links.map((link, index) => (
            <li key={index}>
              <a href={link.href} target="_self" rel="noopener noreferrer" className="text-gray-700 hover:text-[#1CB3C2] transition-colors duration-200 text-sm">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-base mb-3 text-black">{footerLinks.podcast.title}</h4>
        <ul className="space-y-2">
          {footerLinks.podcast.links.map((link, index) => (
            <li key={index}>
              <a href={link.href} target="_self" rel="noopener noreferrer" className="text-gray-700 hover:text-[#1CB3C2] transition-colors duration-200 text-sm">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileCombinedTvPodcastColumn() {
  return (
    <div className="flex flex-col">
      <div className="mb-2">
        <h4 className="font-bold text-[9px] sm:text-xs mb-1 sm:mb-2 text-black">{footerLinks.vohTv.title}</h4>
        <ul className="space-y-0.5 sm:space-y-1">
          {footerLinks.vohTv.links.map((link, index) => (
            <li key={index}>
              <a href={link.href} target="_self" rel="noopener noreferrer" className="text-gray-600 hover:text-[#1CB3C2] transition-colors duration-200 text-[7px] sm:text-[9px] leading-tight block">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-[9px] sm:text-xs mb-1 sm:mb-2 text-black">{footerLinks.podcast.title}</h4>
        <ul className="space-y-0.5 sm:space-y-1">
          {footerLinks.podcast.links.map((link, index) => (
            <li key={index}>
              <a href={link.href} target="_self" rel="noopener noreferrer" className="text-gray-600 hover:text-[#1CB3C2] transition-colors duration-200 text-[7px] sm:text-[9px] leading-tight block">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CombinedEventsProductsColumn() {
  return (
    <div className="flex flex-col">
      <div className="mb-4">
        <h4 className="font-bold text-base mb-3 text-black">{footerLinks.events.title}</h4>
        <ul className="space-y-2">
          {footerLinks.events.links.map((link, index) => (
            <li key={index}>
              <a href={link.href} target="_self" rel="noopener noreferrer" className="text-gray-700 hover:text-[#1CB3C2] transition-colors duration-200 text-sm">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-base mb-3 text-black">{footerLinks.vohProducts.title}</h4>
        <ul className="space-y-2">
          {footerLinks.vohProducts.links.map((link, index) => (
            <li key={index}>
              <a href={link.href} target="_self" rel="noopener noreferrer" className="text-gray-700 hover:text-[#1CB3C2] transition-colors duration-200 text-sm">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileCombinedEventsProductsColumn() {
  return (
    <div className="flex flex-col">
      <div className="mb-2">
        <h4 className="font-bold text-[9px] sm:text-xs mb-1 sm:mb-2 text-black">{footerLinks.events.title}</h4>
        <ul className="space-y-0.5 sm:space-y-1">
          {footerLinks.events.links.map((link, index) => (
            <li key={index}>
              <a href={link.href} target="_self" rel="noopener noreferrer" className="text-gray-600 hover:text-[#1CB3C2] transition-colors duration-200 text-[7px] sm:text-[9px] leading-tight block">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-[9px] sm:text-xs mb-1 sm:mb-2 text-black">{footerLinks.vohProducts.title}</h4>
        <ul className="space-y-0.5 sm:space-y-1">
          {footerLinks.vohProducts.links.map((link, index) => (
            <li key={index}>
              <a href={link.href} target="_self" rel="noopener noreferrer" className="text-gray-600 hover:text-[#1CB3C2] transition-colors duration-200 text-[7px] sm:text-[9px] leading-tight block">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ── Main Footer ───────────────────────────────────────────────────────────────

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#EBF2F3]">
      <div
        className="bg-white rounded-t-[20px] sm:rounded-t-[40px] pt-6 sm:pt-8 lg:pt-10 pb-4 sm:pb-6"
        style={{ fontFamily: 'var(--font-poppins)' }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">

          {/* ── Mobile & Tablet Layout ── */}
          <div className="lg:hidden">
            <div className="flex justify-center mb-3 sm:mb-4">
              <Image
                src="/NewWebsiteLogo.jpg"
                alt="Voice of Healthcare Logo"
                width={120}
                height={70}
                className="object-contain h-auto w-24 sm:w-32 md:w-40"
              />
            </div>

            <p className="text-center text-gray-600 text-[10px] sm:text-xs md:text-sm leading-snug max-w-md mx-auto mb-4 sm:mb-6 px-2">
              Voice of Healthcare acts as an industry connect platform that sources ideas, synergizes stakeholders, and solves bottlenecks to advance healthcare relentlessly.
            </p>

            <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-4 sm:mb-6 px-2 sm:px-4">
              <MobileLinkColumn title={footerLinks.news.title} links={footerLinks.news.links} />
              <MobileCombinedTvPodcastColumn />
              <MobileLinkColumn title={footerLinks.vohExclusive.title} links={footerLinks.vohExclusive.links} />
              <MobileCombinedEventsProductsColumn />
            </div>

            <div className="flex justify-center items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
              {socialLinks.map(({ Icon, url, color, gradient }, index) => (
                <a key={index} href={url} target="_self" rel="noopener noreferrer" className="group">
                  <div
                    className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 ${
                      gradient ? 'bg-linear-to-tr from-[#FCAF45] via-[#E1306C] to-[#833AB4]' : ''
                    }`}
                    style={!gradient ? { backgroundColor: color } : {}}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                </a>
              ))}
            </div>

            <div className="flex flex-wrap justify-center items-center gap-x-1.5 sm:gap-x-3 gap-y-1 text-[9px] sm:text-xs">
              {bottomLinks.map((link, index) => (
                <React.Fragment key={index}>
                  <a
                    href={link.href}
                    target="_self"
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

          {/* ── Desktop Layout ── */}
          <div className="hidden lg:flex lg:gap-10 xl:gap-16">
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

            <div className="flex-1 grid grid-cols-4 gap-6 xl:gap-10 font-medium leading-tight">
              <DesktopLinkColumn title={footerLinks.news.title} links={footerLinks.news.links} />
              <CombinedTvPodcastColumn />
              <DesktopLinkColumn title={footerLinks.vohExclusive.title} links={footerLinks.vohExclusive.links} />
              <CombinedEventsProductsColumn />
            </div>
          </div>

          {/* Desktop Social Icons & Bottom Links */}
          <div className="hidden lg:block">
            <div className="flex justify-center items-center gap-5 mt-8 mb-5">
              {socialLinks.map(({ Icon, url, color, gradient }, index) => (
                <a key={index} href={url} target="_self" rel="noopener noreferrer" className="group">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 ${
                      gradient ? 'bg-gradient-to-tr from-[#FCAF45] via-[#E1306C] to-[#833AB4]' : ''
                    }`}
                    style={!gradient ? { backgroundColor: color } : {}}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </a>
              ))}
            </div>

            <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-base mt-5">
              {bottomLinks.map((link, index) => (
                <React.Fragment key={index}>
                  <a
                    href={link.href}
                    target="_self"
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
          <span>ALL RIGHTS RESERVED BY VOH {new Date().getFullYear()}</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
