// "use client";

// import WhyChooseUs from "@/app/home/components/WhyChooseUs";
// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useRef, useState } from "react";
// import Podcast from "@/app/home/components/Podcast";
// import { News } from "@/types/news.types";

// interface NewsDetailClientProps {
//   news: News;
// }

// // Share Icon Component
// const ShareIcon = () => (
//   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
//   </svg>
// );

// // Social Icons Components
// const FacebookIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
//   </svg>
// );

// const TwitterIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
//   </svg>
// );

// const LinkedInIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
//   </svg>
// );

// // Related News Item Component
// const RelatedNewsItem = ({ item }: { item: News }) => {
//   // Get category name (prefer subsection over section)
//   const category = item.subsections && item.subsections.length > 0 
//     ? item.subsections[0].name 
//     : item.sections[0]?.name || 'News';

//   return (
//     <Link 
//       href={item.url || `/news/${item.slug}`}
//       className="flex gap-3 group cursor-pointer"
//     >
//       <div className="relative w-24 h-16 shrink-0 overflow-hidden rounded">
//         <Image 
//           src={item.hero_image || '/placeholder-news.png'} 
//           alt={item.title} 
//           fill 
//           className="object-cover group-hover:scale-105 transition-transform duration-300" 
//         />
//       </div>
//       <div className="flex-1 min-w-0">
//         <span className="px-2 py-0 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-[10px] font-semibold rounded">
//           {category}
//         </span>
//         <p className="text-sm font-semibold text-gray-800 leading-tight line-clamp-3 group-hover:text-[#0A9AB8] transition-colors">
//           {item.title}
//         </p>
//       </div>
//     </Link>
//   );
// };

// // Content Block Renderer
// const ContentBlockRenderer = ({ block }: { block: any }) => {
//   switch (block.block_type) {
//     case 'text':
//       return (
//         <p className="text-gray-700 leading-relaxed mb-4">
//           {block.content}
//         </p>
//       );

//     case 'bold_text':
//       return (
//         <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//           {block.content}
//         </p>
//       );

//     case 'summary':
//       return (
//         <div className="my-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r">
//           <p className="text-gray-800 italic">{block.content}</p>
//         </div>
//       );

//     case 'image':
//       const imageData = typeof block.content === 'string' 
//         ? JSON.parse(block.content) 
//         : block.content;
      
//       return (
//         <figure className="my-8">
//           <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-gray-100">
//             <Image
//               src={imageData.url}
//               alt={imageData.alt || ''}
//               fill
//               className="object-cover"
//             />
//           </div>
//           {imageData.caption && (
//             <figcaption className="mt-2 text-sm text-gray-600 text-center italic">
//               {imageData.caption}
//             </figcaption>
//           )}
//         </figure>
//       );

//     case 'embed':
//       return (
//         <div className="my-8">
//           <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-gray-100">
//             <iframe
//               src={block.metadata?.url}
//               className="w-full h-full"
//               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//               allowFullScreen
//             />
//           </div>
//         </div>
//       );

//     case 'also_read':
//       return (
//         <div className="my-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
//           <p className="text-sm font-semibold text-gray-500 mb-2">Also Read:</p>
//           <a 
//             href={block.metadata?.url} 
//             className="text-[#00A7B5] font-semibold hover:underline"
//           >
//             {block.metadata?.title}
//           </a>
//         </div>
//       );

//     case 'cta':
//       return (
//         <div className="my-8 text-center">
//           <a
//             href={block.metadata?.url}
//             className="inline-block px-8 py-3 bg-[#00A7B5] text-white font-semibold rounded-full hover:bg-[#008a96] transition-colors"
//           >
//             {block.metadata?.button_text || 'Learn More'}
//           </a>
//         </div>
//       );

//     case 'attachment':
//       return (
//         <div className="my-6 p-4 bg-gray-50 border border-gray-200 rounded-lg flex items-center gap-3">
//           <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
//           </svg>
//           <div className="flex-1">
//             <p className="font-semibold text-gray-700">{block.content}</p>
//             <a 
//               href={block.metadata?.url}
//               download
//               className="text-sm text-[#00A7B5] hover:underline"
//             >
//               Download
//             </a>
//           </div>
//         </div>
//       );

//     default:
//       return null;
//   }
// };

// export default function NewsDetailClient({ news }: NewsDetailClientProps) {
//   const leftColumnRef = useRef<HTMLDivElement>(null);
//   const rightColumnRef = useRef<HTMLDivElement>(null);
//   const containerRef = useRef<HTMLDivElement>(null);
//   const [sidebarStyle, setSidebarStyle] = useState<React.CSSProperties>({});
//   const [relatedNews, setRelatedNews] = useState<News[]>([]);

//   // Format date
//   const formattedDate = new Date(news.date).toLocaleDateString('en-US', {
//     year: 'numeric',
//     month: 'long',
//     day: 'numeric'
//   });

//   // Get category name (prefer subsection over section)
//   const categoryName = news.subsections && news.subsections.length > 0 
//     ? news.subsections[0].name 
//     : news.sections[0]?.name || 'News';

//   // Fetch related news
//   useEffect(() => {
//     const fetchRelatedNews = async () => {
//       try {
//         // Try subsection first
//         if (news.subsections && news.subsections.length > 0) {
//           const response = await fetch(
//             `/api/news/${news.id}/related-by-subsection?limit=5`
//           );
//           if (response.ok) {
//             const data = await response.json();
//             setRelatedNews(data.related_news || []);
//             return;
//           }
//         }
        
//         // Fallback to section
//         if (news.sections && news.sections.length > 0) {
//           const response = await fetch(
//             `/api/news/${news.id}/related-by-section?limit=5`
//           );
//           if (response.ok) {
//             const data = await response.json();
//             setRelatedNews(data.related_news || []);
//           }
//         }
//       } catch (error) {
//         console.error('Error fetching related news:', error);
//       }
//     };

//     fetchRelatedNews();
//   }, [news.id, news.sections, news.subsections]);

//   // Sticky sidebar logic
//   useEffect(() => {
//     const handleScroll = () => {
//       if (!leftColumnRef.current || !rightColumnRef.current || !containerRef.current) return;
      
//       const container = containerRef.current;
//       const leftColumn = leftColumnRef.current;
//       const rightColumn = rightColumnRef.current;
      
//       const containerRect = container.getBoundingClientRect();
//       const leftRect = leftColumn.getBoundingClientRect();
      
//       const viewportHeight = window.innerHeight;
//       const sidebarHeight = rightColumn.scrollHeight;
//       const topOffset = 24;
      
//       if (sidebarHeight > viewportHeight - topOffset * 2) {
//         const leftColumnBottom = leftRect.bottom;
//         const containerTop = containerRect.top;
        
//         if (containerTop > topOffset) {
//           setSidebarStyle({
//             position: 'relative',
//             top: 0,
//           });
//         } else if (leftColumnBottom > viewportHeight) {
//           setSidebarStyle({
//             position: 'sticky',
//             top: topOffset,
//             maxHeight: `calc(100vh - ${topOffset * 2}px)`,
//             overflowY: 'auto',
//           });
//         } else {
//           setSidebarStyle({
//             position: 'relative',
//             top: 0,
//           });
//         }
//       } else {
//         setSidebarStyle({
//           position: 'sticky',
//           top: topOffset,
//         });
//       }
//     };

//     window.addEventListener('scroll', handleScroll, { passive: true });
//     window.addEventListener('resize', handleScroll, { passive: true });
//     handleScroll();
    
//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//       window.removeEventListener('resize', handleScroll);
//     };
//   }, []);

//   const handleShare = async () => {
//     if (navigator.share) {
//       try {
//         await navigator.share({
//           title: news.title,
//           url: window.location.href,
//         });
//       } catch (err) {
//         console.log('Share cancelled');
//       }
//     } else {
//       navigator.clipboard.writeText(window.location.href);
//       alert('Link copied to clipboard!');
//     }
//   };

//   return (
//     <>
//       <div className="max-w-7xl mx-auto px-4 md:px-6 py-8" ref={containerRef} style={{ fontFamily: "var(--font-poppins)" }}>
//         <div className="flex flex-col lg:flex-row gap-8">
          
//           {/*------------------ LEFT MAIN ARTICLE ------------------*/}
//           <div className="flex-1 lg:max-w-[calc(100%-340px)]" ref={leftColumnRef}>
            
//             {/* Category Badge */}
//             <div className="text-center">
//               <span className="px-3 py-1 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-sm md:text-base font-semibold rounded">
//                 {categoryName}
//               </span>
//             </div>

//             {/* Title */}
//             <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mt-4 leading-tight text-gray-900" style={{ fontFamily: "var(--font-ibm)" }}>
//               {news.title}
//             </h1>

//             {/* Subtitle */}
//             {news.subtitle && (
//               <p className="text-lg text-gray-600 mt-4">
//                 {news.subtitle}
//               </p>
//             )}

//             {/* Date, Author and Social Icons Row */}
//             <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
//               <div>
//                 <p className="text-[#000000] text-sm">
//                   By <span className="font-semibold">{news.author_name}</span>
//                 </p>
//                 <p className="text-gray-500 text-sm">
//                   Published on: {formattedDate}
//                 </p>
//               </div>
              
//               {/* Share and Social Icons */}
//               <div className="flex items-center gap-2">
//                 <button 
//                   onClick={handleShare}
//                   className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
//                   aria-label="Share"
//                 >
//                   <ShareIcon />
//                 </button>
//                 <a 
//                   href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="p-2 rounded-full bg-[#1877F2] text-white hover:opacity-90 transition-opacity"
//                   aria-label="Share on Facebook"
//                 >
//                   <FacebookIcon />
//                 </a>
//                 <a 
//                   href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}&text=${encodeURIComponent(news.title)}`}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="p-2 rounded-full bg-black text-white hover:opacity-90 transition-opacity"
//                   aria-label="Share on X (Twitter)"
//                 >
//                   <TwitterIcon />
//                 </a>
//                 <a 
//                   href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}&title=${encodeURIComponent(news.title)}`}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="p-2 rounded-full bg-[#0A66C2] text-white hover:opacity-90 transition-opacity"
//                   aria-label="Share on LinkedIn"
//                 >
//                   <LinkedInIcon />
//                 </a>
//               </div>
//             </div>

//             {/* Tag Pills */}
//             {news.tags && news.tags.length > 0 && (
//               <div className="flex flex-wrap gap-2 mt-4">
//                 {news.tags.map((tag) => (
//                   <Link 
//                     href={`/tags/${tag.slug}`}
//                     key={tag.id} 
//                     className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-sm text-gray-700 transition-colors rounded"
//                   >
//                     #{tag.name}
//                   </Link>
//                 ))}
//               </div>
//             )}

//             {/* Main Image */}
//             {news.hero_image && (
//               <div className="relative w-full aspect-video my-6 overflow-hidden rounded-lg shadow-md">
//                 <Image 
//                   src={news.hero_image} 
//                   alt={news.title} 
//                   fill 
//                   className="object-cover" 
//                   priority
//                 />
//               </div>
//             )}

//             {/* Content Blocks */}
//             <div className="space-y-4">
//               {news.content_blocks && news.content_blocks.length > 0 ? (
//                 news.content_blocks.map((block, index) => (
//                   <ContentBlockRenderer key={index} block={block} />
//                 ))
//               ) : (
//                 <p className="text-gray-500">No content available.</p>
//               )}
//             </div>
//           </div>

//           {/*------------------ RIGHT SIDEBAR ------------------*/}
//           <aside className="w-full lg:w-[320px] shrink-0">
//             <div 
//               ref={rightColumnRef}
//               style={sidebarStyle}
//               className="scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
//             >
//               {/* Related News Header */}
//               <div className="bg-[#494444] text-white px-4 py-3 rounded-t-lg" style={{ fontFamily: "var(--font-ibm)" }}>
//                 <h3 className="text-lg font-bold">Related News</h3>
//               </div>

//               {/* Related News Items */}
//               <div className="bg-white border-gray-200 rounded-b-lg p-4 shadow-lg">
//                 {relatedNews.length > 0 ? (
//                   <div className="flex flex-col gap-5">
//                     {relatedNews.map((item) => (
//                       <RelatedNewsItem key={item.id} item={item} />
//                     ))}
//                   </div>
//                 ) : (
//                   <p className="text-gray-500 text-sm text-center py-4">
//                     No related articles available.
//                   </p>
//                 )}
//               </div>
//             </div>
//           </aside>

//         </div>
//       </div>
      
//       <Podcast />
//       <WhyChooseUs />
//     </>
//   );
// }