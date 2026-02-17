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
            setRelatedNews(data.related_news || []);
            setLoading(false);
            return;
          }
        }
        
        // Fallback to section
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
        console.error('Error fetching related news:', error);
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
          <div className="p-6 space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="flex gap-3">
                  <div className="w-24 aspect-video bg-gray-200 rounded shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 bg-gray-200 rounded w-16" />
                    <div className="h-4 bg-gray-200 rounded" />
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                  </div>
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

  return (
    <Link
      key={item.id}
      href={item.url || `/news/${item.slug}`}
      className="flex gap-3 p-4 hover:bg-gray-50 transition-colors group"
      style={{ fontFamily: "var(--font-poppins)" }}
    >
      {/* Thumbnail */}
      <div className="relative w-28 aspect-video shrink-0 overflow-hidden rounded">
        <Image
          src={item.hero_image || '/placeholder-news.png'}
          alt={item.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 flex flex-col justify-center">
        <span className="inline-block w-fit px-2 py-0.5 bg-[#00A7B5] text-white text-[10px] font-bold rounded mb-2">
          {category}
        </span>

        <h4 className="text-sm font-bold text-gray-900 leading-tight line-clamp-3 group-hover:text-[#00A7B5] transition-colors">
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