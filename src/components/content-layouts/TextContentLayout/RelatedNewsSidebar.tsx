"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { News } from "@/types/news.types";
import type { Section, Subsection } from "@/types/section.types";

interface RelatedNewsSidebarProps {
  newsId: number;
  sections: Section[];
  subsections?: Subsection[];
}

export default function RelatedNewsSidebar({ 
  newsId, 
  sections, 
  subsections 
}: RelatedNewsSidebarProps) {
  const [relatedNews, setRelatedNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRelatedNews = async () => {
      try {
        setLoading(true);
        
        // Try subsection first
        if (subsections && subsections.length > 0) {
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/news/${newsId}/related-by-subsection?limit=6`
          );

          if (response.ok) {
            const data = await response.json();
            if (data.related_news && data.related_news.length > 0) {
              setRelatedNews(data.related_news);
              setLoading(false);
              return;
            }
            // Subsection returned empty — fall through to section fallback
          }
        }

        // Fallback to section (no subsections assigned, or subsection returned no results)
        if (sections && sections.length > 0) {
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/news/${newsId}/related-by-section?limit=6`
          );

          if (response.ok) {
            const data = await response.json();
            setRelatedNews(data.related_news || []);
          }
        }
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedNews();
  }, [newsId, sections, subsections]);

  return (
    <div>
      {/* Header */}
      <div 
        className="bg-[#363636] text-white px-4 py-3 rounded-t"
        style={{ fontFamily: "var(--font-ibm)" }}
      >
        <h3 className="text-lg font-bold">Related News</h3>
      </div>

      {/* Content */}
      <div className="bg-white shadow-lg rounded-b">
        {loading ? (
          <div className="divide-y divide-gray-100">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-3 p-3 animate-pulse">
                <div className="w-[100px] h-[56px] bg-gray-200 rounded shrink-0" />
                <div className="flex-1 space-y-2 pt-1">
                  <div className="h-3 bg-gray-200 rounded w-16" />
                  <div className="h-3 bg-gray-200 rounded" />
                  <div className="h-3 bg-gray-200 rounded w-3/4" />
                </div>
              </div>
            ))}
          </div>
        ) : relatedNews.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {relatedNews.slice(0, 5).map((item) => {
              const category =
                item.subsections && item.subsections.length > 0
                  ? item.subsections[0].name
                  : item.sections[0]?.name || 'News';

              const rawUrl = item.url || null;
              let articleUrl: string;
              if (rawUrl && (rawUrl.startsWith('http://') || rawUrl.startsWith('https://'))) {
                try { articleUrl = new URL(rawUrl).pathname; } catch { articleUrl = rawUrl; }
              } else {
                articleUrl = rawUrl || `/news/${category.toLowerCase().replace(/\s+/g, '-')}/${item.slug}`;
              }

              return (
                <Link
                  key={item.id}
                  href={articleUrl}
                  className="flex gap-3 p-3 hover:bg-gray-50 transition-colors group"
                  style={{ fontFamily: "var(--font-poppins)" }}
                >
                  {/* Thumbnail — explicit 16:9 (100×56) */}
                  <div className="relative w-[100px] h-[56px] shrink-0 rounded overflow-hidden">
                    <Image
                      src={item.hero_image || '/placeholder-news.png'}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      unoptimized={!!item.hero_image && item.hero_image.startsWith('http')}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 flex flex-col justify-center gap-1">
                    <span className="inline-block w-fit px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-semibold rounded">
                      {category}
                    </span>
                    <h4 className="text-xs font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
                      {item.title}
                    </h4>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="p-8 text-center">
            <p className="text-gray-500 text-sm">
              No related articles available.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}