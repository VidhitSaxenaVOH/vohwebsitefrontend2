"use client";

import { useEffect, useRef, useState } from "react";
import { News } from "@/types/news.types";
import ContentRenderer from "./ContentRenderer";
import RelatedNewsSidebar from "./RelatedNewsSidebar";
import ShareButtons from "./ShareButtons";
import WhyChooseUs from "@/app/home/components/WhyChooseUs";
import Podcast from "@/app/home/components/Podcast";
import Link from "next/link";
import Image from "next/image";
import SafeDate from "@/app/components/SafeDate";
import NewsTicker from "@/app/home/components/NewsTicker";

interface TextContentLayoutProps {
  content: News;
}

export default function TextContentLayout({ content }: TextContentLayoutProps) {
  const leftColumnRef = useRef<HTMLDivElement>(null);
  const rightColumnRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [sidebarStyle, setSidebarStyle] = useState<React.CSSProperties>({});




  // Get category name (prefer subsection over section)
  const categoryName = content.subsections && content.subsections.length > 0
    ? content.subsections[0].name
    : content.sections[0]?.name || 'News';

  const categorySlug = content.subsections && content.subsections.length > 0
    ? content.subsections[0].slug
    : content.sections[0]?.slug || 'news';

  // Sticky sidebar logic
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
      const topOffset = 24;

      if (sidebarHeight > viewportHeight - topOffset * 2) {
        const leftColumnBottom = leftRect.bottom;
        const containerTop = containerRect.top;

        if (containerTop > topOffset) {
          setSidebarStyle({ position: 'relative', top: 0 });
        } else if (leftColumnBottom > viewportHeight) {
          setSidebarStyle({
            position: 'sticky',
            top: topOffset,
            maxHeight: `calc(100vh - ${topOffset * 2}px)`,
            overflowY: 'auto',
          });
        } else {
          setSidebarStyle({ position: 'relative', top: 0 });
        }
      } else {
        setSidebarStyle({ position: 'sticky', top: topOffset });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <>
      <section className="bg-[#EBF2F3]">
        <div className="max-w-full  rounded-b-[20px] md:rounded-b-[40px] bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-8" ref={containerRef}>
            <div className="flex flex-col lg:flex-row gap-8">

              {/*------------------ LEFT MAIN ARTICLE ------------------*/}
              <div className="flex-1 lg:max-w-[calc(100%-340px)]" ref={leftColumnRef}>

                {/* Category Badge */}
                <div className="mb-3">
                  <span
                    className="inline-block px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded"
                    style={{ fontFamily: "var(--font-ibm)" }}
                  >
                    {categoryName}
                  </span>
                </div>


                {/* Title */}
                <h1
                  className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-gray-900 mb-2"
                  style={{ fontFamily: "var(--font-ibm)" }}
                >
                  {content.title}
                </h1>

                {/* Author Name */}
                {content.author_name && (
                  <div className="mb-3" style={{ fontFamily: "var(--font-poppins)" }}>
                    {content.author_id ? (
                      <Link
                        href={`/author/${content.author_id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-500 inline-block" />
                        {content.author_name}
                      </Link>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 border border-gray-300 text-gray-700 text-sm font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-500 inline-block" />
                        {content.author_name}
                      </span>
                    )}
                  </div>
                )}

                {/* Metadata Row */}
                <div
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-2 mb-6 border-b border-gray-300"
                  style={{ fontFamily: "var(--font-poppins)" }}
                >
                  {/* Published Date */}
                  <div className="flex items-center gap-1.5 text-sm flex-wrap">
                    <span className="font-semibold text-gray-900">Published on:</span>
                    <span className="text-gray-600"><SafeDate dateString={content.published_at || content.date} withTime /></span>
                  </div>

                  {/* Social Share Buttons */}
                  <ShareButtons
                    url={content.url || `${typeof window !== 'undefined' ? window.location.href : ''}`}
                    title={content.title}
                  />
                </div>


                {/* Bold Links Row (if available) */}


                {/* Hero Image */}
                {content.hero_image && (
                  <>
                    <div className="relative w-full aspect-video mb-3 overflow-hidden rounded-lg">
                      <Image
                        src={content.hero_image}
                        alt={content.hero_image_alt || content.title}
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>

                    {/* Image Caption */}
                    {content.subtitle && (
                      <p
                        className="italic text-gray-500 text-sm mb-8"
                        style={{ fontFamily: "var(--font-poppins)" }}
                      >
                        {content.subtitle}
                      </p>
                    )}
                  </>
                )}

                {/* Article Content */}
                <div
                  className="prose prose-lg max-w-none"
                  style={{ fontFamily: "var(--font-poppins)" }}
                >
                  <ContentRenderer blocks={content.content_blocks || []} />
                </div>

                {/* Bottom Tags */}
                {content.tags && content.tags.length > 0 && (
                  <div
                    className="flex flex-wrap gap-3 mb-6"
                    style={{ fontFamily: "var(--font-poppins)" }}
                  >
                    {content.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag.id}
                        className="px-4 py-2 rounded-lg bg-[#EEF5F6] text-[#4A4A4A] text-sm font-medium border border-[#D6E7EA]"
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>
                )}

              </div>

              {/*------------------ RIGHT SIDEBAR ------------------*/}
              <aside className="w-full lg:w-[320px] shrink-0">
                <div
                  ref={rightColumnRef}
                  style={sidebarStyle}
                  className="scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
                >
                  <RelatedNewsSidebar
                    newsId={content.id}
                    sections={content.sections}
                    subsections={content.subsections}
                  />
                </div>
              </aside>

            </div>
          </div>
        </div>
      </section>

      {/* <div className="w-full h-[20px] md:h-[80px] bg-[#EBF2F3]"></div> */}
      <NewsTicker />
      <Podcast />
      <WhyChooseUs />
    </>
  );
}