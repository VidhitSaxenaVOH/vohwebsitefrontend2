"use client";

import WhyChooseUs from "@/app/Home/components/WhyChooseUs";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Podcast from "./Podcast";

interface NewsData {
  title: string;
  date: string;
  category: string;
  tags: string[];
  image: string;
  contentBlocks: { type: string; content: string }[];
  relatedNews: { title: string; image: string; category: string; slug: string }[];
  alsoRead: { title: string; image: string; category: string }[];
  promotionBanner: { image: string; alt: string; link: string };
}

// Share Icon Component
const ShareIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                            </svg>
);

// Social Icons Components
const FacebookIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const YouTubeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// Also Read Component
// const AlsoReadSection = ({ items }: { items: { title: string; image: string; category: string }[] }) => (
//   <div className="my-8 border-b border-gray-300 pb-6"> {/* Bottom divider */}
    
//     {/* Top Title + Divider */}
//     <h2 
//     //   href="#" 
//       className="text-[#0A9AB8] font-semibold text-base block" 
//       style={{ fontFamily: "var(--font-ibm)" }}
//     >
//       Also Read this
//     </h2>

//     <div className="w-full border-b border-gray-300 my-3" /> {/* Divider under title */}

//     {/* Items with vertical divider */}
//     <div 
//       className="grid grid-cols-2 md:grid-cols-4 md:divide-x gap-4" 
//       style={{ fontFamily: "var(--font-poppins)" }}
//     >
//       {items.map((item, idx) => (
//         <Link 
//           href="#" 
//           key={idx} 
//           className="group cursor-pointer px-10 md:first:pl-0 md:last:pr-0"
//         >
//           <p className="text-bases text-left font-semibold text-gray-800 leading-tight line-clamp-6 group-hover:text-[#0A9AB8] transition-colors">
//             {item.title}
//           </p>
//         </Link>
//       ))}
//     </div>

//   </div>
// );
const AlsoReadSection = ({ items }: { items: { title: string; image: string; category: string }[] }) => (
  <div className="my-10">
    
    {/* Title */}
    <h1 

      className="text-[#0A9AB8] font-semibold text-lg block mb-3"
      style={{ fontFamily: "var(--font-ibm)" }}
    >
      Also Read this
    </h1>

    {/* Divider under title */}
    <div className="border-t border-gray-300 mb-4"></div>

    {/* Items Section */}
    <div 
      className="grid grid-cols-2 md:grid-cols-4"
      style={{ fontFamily: "var(--font-poppins)" }}
    >
      {items.map((item, idx) => (
        <Link 
          href="#" 
          key={idx}
          className={`
            p-4
            ${idx !== items.length - 1 ? "border-r border-gray-300" : ""} 
            ${(idx % 2 === 0 && idx+1 === items.length) ? "" : ""} 
          `}
        >
          <p className="font-semibold text-gray-800 leading-tight hover:text-[#0A9AB8] transition-colors">
            {item.title}
          </p>
        </Link>
      ))}
    </div>

    {/* Bottom Divider */}
    <div className="border-b border-gray-300 mt-4"></div>
  </div>
);



// Promotion Banner Component
const PromotionBanner = ({ banner }: { banner: { image: string; alt: string; link: string } }) => (
  <div className="my-8">
    <Link href={banner.link} className="block">
      <div className="relative w-full h-24 md:h-32 overflow-hidden rounded-lg bg-linear-to-r from-[#1a1a2e] to-[#16213e]">
        <div className="absolute inset-0 flex items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-4">
            <div className="bg-[#0A9AB8] text-white px-3 py-2 rounded text-center">
              <div className="text-[10px] font-medium">JANUARY</div>
              <div className="text-2xl font-bold leading-none">21<sup className="text-xs">st</sup></div>
              <div className="text-[10px] font-medium">2026</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-[#d4af37] text-4xl font-bold">D</div>
              <div className="text-white">
                <div className="text-lg md:text-xl font-bold leading-tight">DIAGNOSTICS INNOVATIONS &</div>
                <div className="text-lg md:text-xl font-bold leading-tight">EXCELLENCE AWARDS 2026</div>
              </div>
            </div>
          </div>
          <div className="text-right text-white text-xs hidden md:block">
            <div className="text-[10px] text-gray-400">14<sup>TH</sup> EDITION</div>
            <div className="font-medium">COURTYARD</div>
            <div className="text-gray-400">BY MARRIOTT,</div>
            <div className="text-gray-400">MUMBAI</div>
          </div>
        </div>
      </div>
    </Link>
  </div>
);

// Related News Item Component
const RelatedNewsItem = ({ item }: { item: { title: string; image: string; category: string; slug: string } }) => (
  <Link 
    href={`/News/${item.slug}`}
    className="flex gap-3 group cursor-pointer"
  >
    <div className="relative w-24 h-16 shrink-0 overflow-hidden ">
      <Image 
        src={item.image} 
        alt={item.title} 
        fill 
        className="object-cover group-hover:scale-105 transition-transform duration-300" 
      />
    </div>
    <div className="flex-1 min-w-0">
      <span className="px-2 py-0 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-[10px] font-semibold rounded">
        {item.category}
      </span>
      <p className="text-sm font-semibold text-gray-800 leading-tight line-clamp-3 group-hover:text-[#0A9AB8] transition-colors">
        {item.title}
      </p>
    </div>
  </Link>
);

// Function to randomly insert elements between content blocks
function insertRandomElements(
  contentBlocks: { type: string; content: string }[],
  alsoRead: { title: string; image: string; category: string }[],
  promotionBanner: { image: string; alt: string; link: string },
  seed: number
) {
  const result: { type: string; content?: string; data?: any }[] = [];
  const totalBlocks = contentBlocks.length;
  
  // Use seed for deterministic random positions (to avoid hydration mismatch)
  const random = (min: number, max: number) => {
    const x = Math.sin(seed++) * 10000;
    return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min;
  };
  
  const minPosition = 2;
  const maxPosition = totalBlocks - 1;
  
  const alsoReadPosition = random(minPosition, maxPosition);
  let bannerPosition = random(minPosition, maxPosition);
  
  if (bannerPosition <= alsoReadPosition) {
    bannerPosition = Math.min(alsoReadPosition + 2, totalBlocks);
  }
  
  let alsoReadInserted = false;
  let bannerInserted = false;
  
  contentBlocks.forEach((block, index) => {
    result.push({ type: 'content', content: block.content });
    
    if (index === alsoReadPosition - 1 && !alsoReadInserted) {
      result.push({ type: 'alsoRead', data: alsoRead });
      alsoReadInserted = true;
    }
    
    if (index === bannerPosition - 1 && !bannerInserted) {
      result.push({ type: 'banner', data: promotionBanner });
      bannerInserted = true;
    }
  });
  
  if (!alsoReadInserted) {
    result.push({ type: 'alsoRead', data: alsoRead });
  }
  if (!bannerInserted) {
    result.push({ type: 'banner', data: promotionBanner });
  }
  
  return result;
}

interface NewsDetailClientProps {
  data: NewsData;
}

export default function NewsDetailClient({ data }: NewsDetailClientProps) {
  const leftColumnRef = useRef<HTMLDivElement>(null);
  const rightColumnRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [sidebarStyle, setSidebarStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    const handleScroll = () => {
      if (!leftColumnRef.current || !rightColumnRef.current || !containerRef.current) return;
      
      const container = containerRef.current;
      const leftColumn = leftColumnRef.current;
      const rightColumn = rightColumnRef.current;
      
      const containerRect = container.getBoundingClientRect();
      const leftRect = leftColumn.getBoundingClientRect();
      
      const viewportHeight = window.innerHeight;
      const sidebarHeight = rightColumn.scrollHeight;
      const topOffset = 24; // 1.5rem
      
      // Check if sidebar content is taller than viewport
      if (sidebarHeight > viewportHeight - topOffset * 2) {
        // If sidebar is taller, calculate when left column ends
        const leftColumnBottom = leftRect.bottom;
        const containerTop = containerRect.top;
        
        if (containerTop > topOffset) {
          // Container hasn't reached top yet - no sticky
          setSidebarStyle({
            position: 'relative',
            top: 0,
          });
        } else if (leftColumnBottom > viewportHeight) {
          // Left column still has content below viewport - sticky sidebar
          setSidebarStyle({
            position: 'sticky',
            top: topOffset,
            maxHeight: `calc(100vh - ${topOffset * 2}px)`,
            overflowY: 'auto',
          });
        } else {
          // Left column ended - let sidebar scroll with page
          setSidebarStyle({
            position: 'relative',
            top: 0,
          });
        }
      } else {
        // Sidebar fits in viewport - always sticky
        setSidebarStyle({
          position: 'sticky',
          top: topOffset,
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll(); // Initial call
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Use a fixed seed based on the title for consistent random positions
  const seed = data.title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  const contentWithInserts = insertRandomElements(
    data.contentBlocks,
    data.alsoRead,
    data.promotionBanner,
    seed
  );

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: data.title,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <>
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8" ref={containerRef} style={{ fontFamily: "var(--font-poppins)" }}>
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/*------------------ LEFT MAIN ARTICLE ------------------*/}
        <div className="flex-1 lg:max-w-[calc(100%-340px)]" ref={leftColumnRef}>
          
          {/* Category Badge */}
          <div className="text-center">
            <span className="px-3 py-1 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-sm md:text-base font-semibold rounded">
            {data.category}
          </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mt-4 leading-tight text-gray-900" style={{ fontFamily: "var(--font-ibm)" }}>
            {data.title}
          </h1>

          {/* Date and Social Icons Row */}
          <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
            <p className="text-[#000000] text-sm">Published on: {data.date}</p>
            
            {/* Share and Social Icons */}
            <div className="flex items-center gap-2">
              <button 
                onClick={handleShare}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                aria-label="Share"
              >
                <ShareIcon />
              </button>
              <a 
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-[#1877F2] text-white hover:opacity-90 transition-opacity"
                aria-label="Share on Facebook"
              >
                <FacebookIcon />
              </a>
              <a 
                href="#" 
                className="p-2 rounded-full bg-linear-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white hover:opacity-90 transition-opacity"
                aria-label="Share on Instagram"
              >
                <InstagramIcon />
              </a>
              <a 
                href={`https://www.youtube.com/`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-[#FF0000] text-white hover:opacity-90 transition-opacity"
                aria-label="YouTube"
              >
                <YouTubeIcon />
              </a>
              <a 
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}&text=${encodeURIComponent(data.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-black text-white hover:opacity-90 transition-opacity"
                aria-label="Share on X (Twitter)"
              >
                <TwitterIcon />
              </a>
              <a 
                href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}&title=${encodeURIComponent(data.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-[#0A66C2] text-white hover:opacity-90 transition-opacity"
                aria-label="Share on LinkedIn"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          {/* Tag Pills */}
          <div className="flex flex-wrap gap-2 mt-4">
            {data.tags.map((t, i) => (
              <Link 
                href={`/tags/${t.toLowerCase().replace(/\s+/g, '-')}`}
                key={i} 
                className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-sm text-gray-700 transition-colors"
              >
                {t}
              </Link>
            ))}
          </div>

          {/* Main Image */}
          <div className="relative w-full aspect-video my-6 overflow-hidden rounded-lg shadow-md">
            <Image 
              src={data.image} 
              alt={data.title} 
              fill 
              className="object-cover" 
              priority
            />
          </div>

          {/* Image Caption */}
          <p className="italic text-gray-500 text-sm mb-6">
            {data.title}
          </p>

          {/* Content with randomly inserted elements */}
          <div className="space-y-4">
            {contentWithInserts.map((block, index) => {
              if (block.type === 'content') {
                return (
                  <div
                    key={index}
                    className="prose prose-lg max-w-none text-[#000000] leading-supertight"
                    dangerouslySetInnerHTML={{ __html: block.content || '' }}
                  />
                );
              } else if (block.type === 'alsoRead') {
                return <AlsoReadSection key={index} items={block.data} />;
              } else if (block.type === 'banner') {
                return <PromotionBanner key={index} banner={block.data} />;
              }
              return null;
            })}
          </div>
        </div>

        {/*------------------ RIGHT SIDEBAR ------------------*/}
        <aside className="w-full lg:w-[320px] shrink-0">
          <div 
            ref={rightColumnRef}
            style={sidebarStyle}
            className="scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
          >
            {/* Related News Header */}
            <div className="bg-[#494444] text-white px-4 py-3" style={{ fontFamily: "var(--font-ibm)" }}>
              <h3 className="text-lg font-bold">Related News</h3>
            </div>

            {/* Related News Items */}
            <div className="bg-white  border-gray-200 rounded-b-lg p-4">
              <div className="flex flex-col gap-5">
                {data.relatedNews.map((item, i) => (
                  <RelatedNewsItem key={i} item={item} />
                ))}
              </div>
            </div>
          </div>
        </aside>

      </div>
    </div>
    
    <Podcast />
    <WhyChooseUs />
    </>
  );
}