// "use client";

// import React, { useState, useMemo, useCallback } from "react";
// import Image from "next/image";
// import Link from "next/link";

// // ============================================
// // TYPE DEFINITIONS
// // ============================================

// interface Tag {
//     id: string;
//     name: string;
//     slug: string;
// }

// interface SocialLinks {
//     facebook?: string;
//     instagram?: string;
//     youtube?: string;
//     twitter?: string;
//     linkedin?: string;
// }

// interface Quote {
//     text: string;
//     author: string;
//     designation: string;
//     organization: string;
// }

// interface NewsSection {
//     id: string;
//     title: string;
//     logoUrl: string;
//     logoAlt: string;
//     content: string[]; // Array of paragraphs
//     quote?: Quote;
//     author?: {
//         name: string;
//         designation: string;
//         organization: string;
//     };
// }

// interface RelatedListicle {
//     id: string;
//     title: string;
//     slug: string;
//     bannerUrl: string;
//     publishedAt: string;
//     tags: Tag[];
// }

// interface ListicleData {
//     id: string;
//     title: string;
//     slug: string;
//     bannerUrl: string;
//     publishedAt: string;
//     tags: Tag[];
//     introduction: string;
//     socialLinks: SocialLinks;
//     newsSections: NewsSection[];
//     relatedListicles: RelatedListicle[];
// }

// interface ListiclePageProps {
//     data: ListicleData;
//     initialSectionsToShow?: number;
//     sectionsPerLoad?: number;
// }

// // ============================================
// // SOCIAL SHARE ICONS COMPONENT
// // ============================================

// const ShareIcon: React.FC = () => (
//     <svg
//         width="20"
//         height="20"
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth="2"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//     >
//         <circle cx="18" cy="5" r="3" />
//         <circle cx="6" cy="12" r="3" />
//         <circle cx="18" cy="19" r="3" />
//         <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
//         <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
//     </svg>
// );

// const FacebookIcon: React.FC = () => (
//     <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
//         <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
//     </svg>
// );

// const InstagramIcon: React.FC = () => (
//     <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
//         <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
//     </svg>
// );

// const YoutubeIcon: React.FC = () => (
//     <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
//         <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
//     </svg>
// );

// const TwitterIcon: React.FC = () => (
//     <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
//         <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
//     </svg>
// );

// const LinkedInIcon: React.FC = () => (
//     <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
//         <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
//     </svg>
// );

// // ============================================
// // SOCIAL SHARE BUTTONS COMPONENT
// // ============================================

// interface SocialShareButtonsProps {
//     socialLinks: SocialLinks;
//     title: string;
//     url?: string;
// }

// const SocialShareButtons: React.FC<SocialShareButtonsProps> = ({
//     socialLinks,
//     title,
//     url = typeof window !== "undefined" ? window.location.href : "",
// }) => {
//     const handleShare = useCallback(async () => {
//         if (navigator.share) {
//             try {
//                 await navigator.share({
//                     title: title,
//                     url: url,
//                 });
//             } catch (err) {
//                 console.log("Share cancelled");
//             }
//         } else {
//             // Fallback: copy to clipboard
//             navigator.clipboard.writeText(url);
//             alert("Link copied to clipboard!");
//         }
//     }, [title, url]);

//     return (
//         <div className="flex items-center gap-2">
//             <button
//                 onClick={handleShare}
//                 className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
//                 aria-label="Share"
//             >
//                 <ShareIcon />
//             </button>
//             {socialLinks.facebook && (
//                 <Link
//                     href={socialLinks.facebook}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="w-8 h-8 flex items-center justify-center rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white transition-colors"
//                     aria-label="Share on Facebook"
//                 >
//                     <FacebookIcon />
//                 </Link>
//             )}
//             {socialLinks.instagram && (
//                 <Link
//                     href={socialLinks.instagram}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] hover:opacity-90 text-white transition-opacity"
//                     aria-label="Follow on Instagram"
//                 >
//                     <InstagramIcon />
//                 </Link>
//             )}
//             {socialLinks.youtube && (
//                 <Link
//                     href={socialLinks.youtube}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="w-8 h-8 flex items-center justify-center rounded-full bg-[#FF0000] hover:bg-[#CC0000] text-white transition-colors"
//                     aria-label="Subscribe on YouTube"
//                 >
//                     <YoutubeIcon />
//                 </Link>
//             )}
//             {socialLinks.twitter && (
//                 <Link
//                     href={socialLinks.twitter}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="w-8 h-8 flex items-center justify-center rounded-full bg-black hover:bg-gray-800 text-white transition-colors"
//                     aria-label="Follow on X"
//                 >
//                     <TwitterIcon />
//                 </Link>
//             )}
//             {socialLinks.linkedin && (
//                 <Link
//                     href={socialLinks.linkedin}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="w-8 h-8 flex items-center justify-center rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white transition-colors"
//                     aria-label="Connect on LinkedIn"
//                 >
//                     <LinkedInIcon />
//                 </Link>
//             )}
//         </div>
//     );
// };

// // ============================================
// // TAG COMPONENT
// // ============================================

// interface TagBadgeProps {
//     tag: Tag;
// }

// const TagBadge: React.FC<TagBadgeProps> = ({ tag }) => (
//     <Link
//         href={`/tag/${tag.slug}`}
//         className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-md hover:bg-gray-50 hover:border-gray-300 transition-all"
//     >
//         {tag.name}
//     </Link>
// );

// // ============================================
// // LISTICLE HEADER COMPONENT
// // ============================================

// interface ListicleHeaderProps {
//     title: string;
//     bannerUrl: string;
//     publishedAt: string;
//     tags: Tag[];
//     introduction: string;
//     socialLinks: SocialLinks;
// }

// const ListicleHeader: React.FC<ListicleHeaderProps> = ({
//     title,
//     bannerUrl,
//     publishedAt,
//     tags,
//     introduction,
//     socialLinks,
// }) => {
//     const formattedDate = useMemo(() => {
//         const date = new Date(publishedAt);
//         return date.toLocaleDateString("en-US", {
//             day: "numeric",
//             month: "short",
//             year: "numeric",
//         }) + " | " + date.toLocaleTimeString("en-US", {
//             hour: "numeric",
//             minute: "2-digit",
//             hour12: true,
//         });
//     }, [publishedAt]);

//     return (
//         <section className="mb-10">
//             {/* Category Badge */}
//             <div className="flex justify-center mb-4">
//                 <span className="px-3 py-1 text-sm font-semibold text-[#0066B3] border border-[#0066B3] rounded">
//                     Listicles
//                 </span>
//             </div>

//             {/* Title */}
//             <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-6 leading-tight">
//                 {title}
//             </h1>

//             {/* Banner Image */}
//             <div className="relative w-full aspect-[16/9] md:aspect-[2/1] rounded-lg overflow-hidden mb-6">
//                 <Image
//                     src={bannerUrl}
//                     alt={title}
//                     fill
//                     className="object-cover"
//                     priority
//                     sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
//                 />
//             </div>

//             {/* Meta Info Row */}
//             <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
//                 <div className="text-sm text-gray-500">
//                     <span className="font-medium">Published on : </span>
//                     {formattedDate}
//                 </div>
//                 <SocialShareButtons socialLinks={socialLinks} title={title} />
//             </div>

//             {/* Tags */}
//             <div className="flex flex-wrap gap-2 mb-8">
//                 {tags.map((tag) => (
//                     <TagBadge key={tag.id} tag={tag} />
//                 ))}
//             </div>

//             {/* Introduction */}
//             <div className="prose prose-lg max-w-none">
//                 <h2 className="text-xl font-bold text-gray-900 mb-4">Introduction</h2>
//                 <p className="text-gray-700 leading-relaxed">{introduction}</p>
//             </div>
//         </section>
//     );
// };

// // ============================================
// // NEWS SECTION COMPONENT
// // ============================================

// interface NewsSectionItemProps {
//     section: NewsSection;
// }

// const NewsSectionItem: React.FC<NewsSectionItemProps> = ({ section }) => (
//     <article className="py-8 border-t border-gray-100 first:border-t-0">
//         {/* Section Title */}
//         <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-6">
//             {section.title}
//         </h3>

//         {/* Logo */}
//         <div className="flex justify-center mb-6">
//             <div className="relative w-auto h-16 md:h-20 max-w-[280px]">
//                 <Image
//                     src={section.logoUrl}
//                     alt={section.logoAlt}
//                     width={280}
//                     height={80}
//                     className="object-contain h-full w-auto"
//                 />
//             </div>
//         </div>

//         {/* Content Paragraphs */}
//         <div className="space-y-4 mb-6">
//             {section.content.map((paragraph, index) => (
//                 <p key={index} className="text-gray-700 leading-relaxed text-sm md:text-base">
//                     {paragraph}
//                 </p>
//             ))}
//         </div>

//         {/* Quote (if exists) */}
//         {section.quote && (
//             <blockquote className="my-6">
//                 <p className="text-base md:text-lg font-semibold text-gray-900 italic leading-relaxed mb-2">
//                     &ldquo;{section.quote.text}&rdquo;
//                 </p>
//                 <footer className="text-sm text-gray-600">
//                     — {section.quote.author}, {section.quote.designation}, {section.quote.organization}
//                 </footer>
//             </blockquote>
//         )}

//         {/* Author (if exists and no quote) */}
//         {section.author && !section.quote && (
//             <p className="text-sm font-medium text-gray-900 mt-4">
//                 By: {section.author.name}, {section.author.designation}, {section.author.organization}
//             </p>
//         )}
//     </article>
// );

// // ============================================
// // RELATED LISTICLES COMPONENT
// // ============================================

// interface RelatedListiclesProps {
//     listicles: RelatedListicle[];
// }

// const RelatedListicles: React.FC<RelatedListiclesProps> = ({ listicles }) => {
//     if (listicles.length === 0) return null;

//     return (
//         <section className="py-8 my-8 bg-gray-50 -mx-4 px-4 md:-mx-6 md:px-6 lg:-mx-8 lg:px-8 rounded-lg">
//             <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
//                 Related Listicles
//             </h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {listicles.map((listicle) => (
//                     <Link
//                         key={listicle.id}
//                         href={`/listicle/${listicle.slug}`}
//                         className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
//                     >
//                         <div className="relative aspect-[16/9]">
//                             <Image
//                                 src={listicle.bannerUrl}
//                                 alt={listicle.title}
//                                 fill
//                                 className="object-cover group-hover:scale-105 transition-transform duration-300"
//                                 sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//                             />
//                         </div>
//                         <div className="p-4">
//                             <h3 className="font-semibold text-gray-900 group-hover:text-[#0066B3] transition-colors line-clamp-2 mb-2">
//                                 {listicle.title}
//                             </h3>
//                             <p className="text-xs text-gray-500">
//                                 {new Date(listicle.publishedAt).toLocaleDateString("en-US", {
//                                     day: "numeric",
//                                     month: "short",
//                                     year: "numeric",
//                                 })}
//                             </p>
//                             <div className="flex flex-wrap gap-1 mt-2">
//                                 {listicle.tags.slice(0, 2).map((tag) => (
//                                     <span
//                                         key={tag.id}
//                                         className="px-2 py-0.5 text-xs text-gray-600 bg-gray-100 rounded"
//                                     >
//                                         {tag.name}
//                                     </span>
//                                 ))}
//                             </div>
//                         </div>
//                     </Link>
//                 ))}
//             </div>
//         </section>
//     );
// };

// // ============================================
// // LOAD MORE BUTTON COMPONENT
// // ============================================

// interface LoadMoreButtonProps {
//     onClick: () => void;
//     loading?: boolean;
//     hasMore: boolean;
// }

// const LoadMoreButton: React.FC<LoadMoreButtonProps> = ({
//     onClick,
//     loading = false,
//     hasMore,
// }) => {
//     if (!hasMore) return null;

//     return (
//         <div className="flex justify-center py-8">
//             <button
//                 onClick={onClick}
//                 disabled={loading}
//                 className="px-8 py-3 text-sm font-medium text-white bg-gray-800 rounded-full hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
//             >
//                 {loading ? (
//                     <span className="flex items-center gap-2">
//                         <svg
//                             className="animate-spin h-4 w-4"
//                             xmlns="http://www.w3.org/2000/svg"
//                             fill="none"
//                             viewBox="0 0 24 24"
//                         >
//                             <circle
//                                 className="opacity-25"
//                                 cx="12"
//                                 cy="12"
//                                 r="10"
//                                 stroke="currentColor"
//                                 strokeWidth="4"
//                             />
//                             <path
//                                 className="opacity-75"
//                                 fill="currentColor"
//                                 d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                             />
//                         </svg>
//                         Loading...
//                     </span>
//                 ) : (
//                     "Load More"
//                 )}
//             </button>
//         </div>
//     );
// };

// // ============================================
// // MAIN LISTICLE PAGE COMPONENT
// // ============================================

// const ListiclePage: React.FC<ListiclePageProps> = ({
//     data,
//     initialSectionsToShow = 3,
//     sectionsPerLoad = 3,
// }) => {
//     const [visibleSections, setVisibleSections] = useState(initialSectionsToShow);
//     const [loading, setLoading] = useState(false);

//     // Generate random position for related listicles (always after at least 1 news section)
//     const relatedListiclesPosition = useMemo(() => {
//         const maxPosition = Math.min(visibleSections, data.newsSections.length);
//         // Position between 1 and maxPosition (always after header, at least after 1 section)
//         return Math.max(1, Math.floor(Math.random() * maxPosition) + 1);
//     }, []); // Only calculate once on mount

//     const displayedSections = useMemo(
//         () => data.newsSections.slice(0, visibleSections),
//         [data.newsSections, visibleSections]
//     );

//     const hasMore = visibleSections < data.newsSections.length;

//     const handleLoadMore = useCallback(() => {
//         setLoading(true);
//         // Simulate API delay
//         setTimeout(() => {
//             setVisibleSections((prev) =>
//                 Math.min(prev + sectionsPerLoad, data.newsSections.length)
//             );
//             setLoading(false);
//         }, 500);
//     }, [sectionsPerLoad, data.newsSections.length]);

//     // Split sections for rendering with related listicles in between
//     const sectionsBeforeRelated = displayedSections.slice(0, relatedListiclesPosition);
//     const sectionsAfterRelated = displayedSections.slice(relatedListiclesPosition);

//     return (
//         <div className="min-h-screen bg-white">
//             <main className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-8">
//                 {/* Header Section */}
//                 <ListicleHeader
//                     title={data.title}
//                     bannerUrl={data.bannerUrl}
//                     publishedAt={data.publishedAt}
//                     tags={data.tags}
//                     introduction={data.introduction}
//                     socialLinks={data.socialLinks}
//                 />

//                 {/* News Sections before Related Listicles */}
//                 <div className="divide-y divide-gray-100">
//                     {sectionsBeforeRelated.map((section) => (
//                         <NewsSectionItem key={section.id} section={section} />
//                     ))}
//                 </div>

//                 {/* Related Listicles (rendered at random position) */}
//                 {data.relatedListicles.length > 0 && (
//                     <RelatedListicles listicles={data.relatedListicles} />
//                 )}

//                 {/* News Sections after Related Listicles */}
//                 {sectionsAfterRelated.length > 0 && (
//                     <div className="divide-y divide-gray-100">
//                         {sectionsAfterRelated.map((section) => (
//                             <NewsSectionItem key={section.id} section={section} />
//                         ))}
//                     </div>
//                 )}

//                 {/* Load More Button */}
//                 <LoadMoreButton
//                     onClick={handleLoadMore}
//                     loading={loading}
//                     hasMore={hasMore}
//                 />
//             </main>
//         </div>
//     );
// };

// export default ListiclePage;

// // ============================================
// // EXPORT TYPES FOR USE IN OTHER FILES
// // ============================================

// export type {
//     ListicleData,
//     ListiclePageProps,
//     NewsSection,
//     RelatedListicle,
//     Tag,
//     Quote,
//     SocialLinks,
// };




"use client";

import React, { useState, useMemo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

// ============================================
// TYPE DEFINITIONS
// ============================================

interface Tag {
    id: string;
    name: string;
    slug: string;
}

interface SocialLinks {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    twitter?: string;
    linkedin?: string;
}

interface Quote {
    text: string;
    author: string;
    designation: string;
    organization: string;
}

interface NewsSection {
    id: string;
    title: string;
    logoUrl: string;
    logoAlt: string;
    content: string[]; // Array of paragraphs
    quote?: Quote;
    author?: {
        name: string;
        designation: string;
        organization: string;
    };
}

interface RelatedListicle {
    id: string;
    title: string;
    slug: string;
    bannerUrl: string;
    publishedAt: string;
    tags: Tag[];
}

interface ListicleData {
    id: string;
    title: string;
    slug: string;
    bannerUrl: string;
    publishedAt: string;
    tags: Tag[];
    introduction: string;
    socialLinks: SocialLinks;
    newsSections: NewsSection[];
    relatedListicles: RelatedListicle[];
}

interface ListiclePageProps {
    data: ListicleData;
    initialSectionsToShow?: number;
    sectionsPerLoad?: number;
}

// ============================================
// SOCIAL SHARE ICONS COMPONENT
// ============================================

const ShareIcon: React.FC = () => (
    <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
);

const FacebookIcon: React.FC = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
);

const InstagramIcon: React.FC = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
);

const YoutubeIcon: React.FC = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
);

const TwitterIcon: React.FC = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const LinkedInIcon: React.FC = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

// ============================================
// SOCIAL SHARE BUTTONS COMPONENT
// ============================================

interface SocialShareButtonsProps {
    socialLinks: SocialLinks;
    title: string;
    url?: string;
}

const SocialShareButtons: React.FC<SocialShareButtonsProps> = ({
    socialLinks,
    title,
    url = typeof window !== "undefined" ? window.location.href : "",
}) => {
    const handleShare = useCallback(async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: title,
                    url: url,
                });
            } catch (err) {
                console.log("Share cancelled");
            }
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(url);
            alert("Link copied to clipboard!");
        }
    }, [title, url]);

    return (
        <div className="flex items-center gap-2">
            <button
                onClick={handleShare}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                aria-label="Share"
            >
                <ShareIcon />
            </button>
            {socialLinks.facebook && (
                <Link
                    href={socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white transition-colors"
                    aria-label="Share on Facebook"
                >
                    <FacebookIcon />
                </Link>
            )}
            {socialLinks.instagram && (
                <Link
                    href={socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] hover:opacity-90 text-white transition-opacity"
                    aria-label="Follow on Instagram"
                >
                    <InstagramIcon />
                </Link>
            )}
            {socialLinks.youtube && (
                <Link
                    href={socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-[#FF0000] hover:bg-[#CC0000] text-white transition-colors"
                    aria-label="Subscribe on YouTube"
                >
                    <YoutubeIcon />
                </Link>
            )}
            {socialLinks.twitter && (
                <Link
                    href={socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-black hover:bg-gray-800 text-white transition-colors"
                    aria-label="Follow on X"
                >
                    <TwitterIcon />
                </Link>
            )}
            {socialLinks.linkedin && (
                <Link
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white transition-colors"
                    aria-label="Connect on LinkedIn"
                >
                    <LinkedInIcon />
                </Link>
            )}
        </div>
    );
};

// ============================================
// TAG COMPONENT
// ============================================

interface TagBadgeProps {
    tag: Tag;
}

const TagBadge: React.FC<TagBadgeProps> = ({ tag }) => (
    <Link
        href={`/tag/${tag.slug}`}
        className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-md hover:bg-gray-50 hover:border-gray-300 transition-all"
    >
        {tag.name}
    </Link>
);

// ============================================
// LISTICLE HEADER COMPONENT
// ============================================

interface ListicleHeaderProps {
    title: string;
    bannerUrl: string;
    publishedAt: string;
    tags: Tag[];
    introduction: string;
    socialLinks: SocialLinks;
}

const ListicleHeader: React.FC<ListicleHeaderProps> = ({
    title,
    bannerUrl,
    publishedAt,
    tags,
    introduction,
    socialLinks,
}) => {
    const formattedDate = useMemo(() => {
        const date = new Date(publishedAt);
        return date.toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
        }) + " | " + date.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        });
    }, [publishedAt]);

    return (
        <section className="mb-10">
            {/* Category Badge */}
            <div className="flex justify-center mb-4">
                <span className="px-3 py-1 text-sm font-semibold text-[#0066B3] border border-[#0066B3] rounded">
                    Listicles
                </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-6 leading-tight">
                {title}
            </h1>

            {/* Banner Image */}
            <div className="relative w-full aspect-[16/9] md:aspect-[2/1] rounded-lg overflow-hidden mb-6">
                <Image
                    src={bannerUrl}
                    alt={title}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
            </div>

            {/* Meta Info Row */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <div className="text-sm text-gray-500">
                    <span className="font-medium">Published on : </span>
                    {formattedDate}
                </div>
                <SocialShareButtons socialLinks={socialLinks} title={title} />
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
                {tags.map((tag) => (
                    <TagBadge key={tag.id} tag={tag} />
                ))}
            </div>

            {/* Introduction */}
            <div className="prose prose-lg max-w-none">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Introduction</h2>
                <p className="text-gray-700 leading-relaxed">{introduction}</p>
            </div>
        </section>
    );
};

// ============================================
// NEWS SECTION COMPONENT
// ============================================

interface NewsSectionItemProps {
    section: NewsSection;
}

const NewsSectionItem: React.FC<NewsSectionItemProps> = ({ section }) => (
    <article className="py-8 border-t border-gray-100 first:border-t-0">
        {/* Section Title */}
        <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-6">
            {section.title}
        </h3>

        {/* Logo */}
        <div className="flex justify-center mb-6">
            <div className="relative w-auto h-16 md:h-20 max-w-[280px]">
                <Image
                    src={section.logoUrl}
                    alt={section.logoAlt}
                    width={280}
                    height={80}
                    className="object-contain h-full w-auto"
                />
            </div>
        </div>

        {/* Content Paragraphs */}
        <div className="space-y-4 mb-6">
            {section.content.map((paragraph, index) => (
                <p key={index} className="text-gray-700 leading-relaxed text-sm md:text-base">
                    {paragraph}
                </p>
            ))}
        </div>

        {/* Quote (if exists) */}
        {section.quote && (
            <blockquote className="my-6">
                <p className="text-base md:text-lg font-semibold text-gray-900 italic leading-relaxed mb-2">
                    &ldquo;{section.quote.text}&rdquo;
                </p>
                <footer className="text-sm text-gray-600">
                    — {section.quote.author}, {section.quote.designation}, {section.quote.organization}
                </footer>
            </blockquote>
        )}

        {/* Author (if exists and no quote) */}
        {section.author && !section.quote && (
            <p className="text-sm font-medium text-gray-900 mt-4">
                By: {section.author.name}, {section.author.designation}, {section.author.organization}
            </p>
        )}
    </article>
);

// ============================================
// RELATED LISTICLES COMPONENT
// ============================================

interface RelatedListiclesProps {
    listicles: RelatedListicle[];
}

const RelatedListicles: React.FC<RelatedListiclesProps> = ({ listicles }) => {
    if (listicles.length === 0) return null;

    return (
        <section className="py-8 my-8 bg-gray-50 -mx-4 px-4 md:-mx-6 md:px-6 lg:-mx-8 lg:px-8 rounded-lg">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
                Related Listicles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {listicles.map((listicle) => (
                    <Link
                        key={listicle.id}
                        href={`/listicle/${listicle.slug}`}
                        className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="relative aspect-[16/9]">
                            <Image
                                src={listicle.bannerUrl}
                                alt={listicle.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-gray-900 group-hover:text-[#0066B3] transition-colors line-clamp-2 mb-2">
                                {listicle.title}
                            </h3>
                            <p className="text-xs text-gray-500">
                                {new Date(listicle.publishedAt).toLocaleDateString("en-US", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                })}
                            </p>
                            <div className="flex flex-wrap gap-1 mt-2">
                                {listicle.tags.slice(0, 2).map((tag) => (
                                    <span
                                        key={tag.id}
                                        className="px-2 py-0.5 text-xs text-gray-600 bg-gray-100 rounded"
                                    >
                                        {tag.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

// ============================================
// LOAD MORE BUTTON COMPONENT
// ============================================

interface LoadMoreButtonProps {
    onClick: () => void;
    loading?: boolean;
    hasMore: boolean;
}

const LoadMoreButton: React.FC<LoadMoreButtonProps> = ({
    onClick,
    loading = false,
    hasMore,
}) => {
    if (!hasMore) return null;

    return (
        <div className="flex justify-center py-8">
            <button
                onClick={onClick}
                disabled={loading}
                className="px-8 py-3 text-sm font-medium text-white bg-gray-800 rounded-full hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
                {loading ? (
                    <span className="flex items-center gap-2">
                        <svg
                            className="animate-spin h-4 w-4"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                        </svg>
                        Loading...
                    </span>
                ) : (
                    "Load More"
                )}
            </button>
        </div>
    );
};

// ============================================
// MAIN LISTICLE PAGE COMPONENT
// ============================================

const ListiclePage: React.FC<ListiclePageProps> = ({
    data,
    initialSectionsToShow = 3,
    sectionsPerLoad = 3,
}) => {
    const [visibleSections, setVisibleSections] = useState(initialSectionsToShow);
    const [loading, setLoading] = useState(false);

    // Safely get news sections length with fallback
    const newsSectionsLength = data?.newsSections?.length ?? 0;

    // Generate random position for related listicles (always after at least 1 news section)
    const relatedListiclesPosition = useMemo(() => {
        if (newsSectionsLength === 0) return 1;
        const maxPosition = Math.min(initialSectionsToShow, newsSectionsLength);
        // Position between 1 and maxPosition (always after header, at least after 1 section)
        return Math.max(1, Math.floor(Math.random() * maxPosition) + 1);
    }, [initialSectionsToShow, newsSectionsLength]); // Only calculate once based on initial values

    const displayedSections = useMemo(
        () => data?.newsSections?.slice(0, visibleSections) ?? [],
        [data?.newsSections, visibleSections]
    );

    const hasMore = visibleSections < newsSectionsLength;

    const handleLoadMore = useCallback(() => {
        setLoading(true);
        // Simulate API delay
        setTimeout(() => {
            setVisibleSections((prev) =>
                Math.min(prev + sectionsPerLoad, newsSectionsLength)
            );
            setLoading(false);
        }, 500);
    }, [sectionsPerLoad, newsSectionsLength]);

    // Split sections for rendering with related listicles in between
    const sectionsBeforeRelated = displayedSections.slice(0, relatedListiclesPosition);
    const sectionsAfterRelated = displayedSections.slice(relatedListiclesPosition);

    // Early return if no data
    if (!data) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <p className="text-gray-500">Loading...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            <main className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-8">
                {/* Header Section */}
                <ListicleHeader
                    title={data.title}
                    bannerUrl={data.bannerUrl}
                    publishedAt={data.publishedAt}
                    tags={data.tags}
                    introduction={data.introduction}
                    socialLinks={data.socialLinks}
                />

                {/* News Sections before Related Listicles */}
                <div className="divide-y divide-gray-100">
                    {sectionsBeforeRelated.map((section) => (
                        <NewsSectionItem key={section.id} section={section} />
                    ))}
                </div>

                {/* Related Listicles (rendered at random position) */}
                {data.relatedListicles.length > 0 && (
                    <RelatedListicles listicles={data.relatedListicles} />
                )}

                {/* News Sections after Related Listicles */}
                {sectionsAfterRelated.length > 0 && (
                    <div className="divide-y divide-gray-100">
                        {sectionsAfterRelated.map((section) => (
                            <NewsSectionItem key={section.id} section={section} />
                        ))}
                    </div>
                )}

                {/* Load More Button */}
                <LoadMoreButton
                    onClick={handleLoadMore}
                    loading={loading}
                    hasMore={hasMore}
                />
            </main>
        </div>
    );
};

export default ListiclePage;

// ============================================
// EXPORT TYPES FOR USE IN OTHER FILES
// ============================================

export type {
    ListicleData,
    ListiclePageProps,
    NewsSection,
    RelatedListicle,
    Tag,
    Quote,
    SocialLinks,
};