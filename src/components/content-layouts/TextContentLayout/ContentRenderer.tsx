'use client';

import React, { useState, useEffect } from 'react';
import Image from "next/image";

interface ContentBlock {
  id: number;
  block_type: string;
  content: string | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  metadata: any;
  display_order: number;
}

interface ContentRendererProps {
  blocks: ContentBlock[];
}

export default function ContentRenderer({ blocks }: ContentRendererProps) {
  if (!blocks || blocks.length === 0) {
    return (
      <p className="text-gray-500 text-center py-8">
        No content available.
      </p>
    );
  }

  return (
    <>
      {blocks.map((block) => {
        switch (block.block_type) {
         case 'text':
  return (
    <div
      key={block.id}
      className="text-gray-800 leading-relaxed mb-6 text-base"
      dangerouslySetInnerHTML={{ __html: block.content || "" }}
    />
  );

         case 'bold_text':
  return (
    <div
      key={block.id}
      className="text-gray-900 font-semibold leading-relaxed mb-6 text-base"
      dangerouslySetInnerHTML={{ __html: block.content || "" }}
    />
  );


          case 'summary':
  return (
    <div
      key={block.id}
      className="my-8 p-6 bg-blue-50 border-l-4 border-blue-500 rounded-r"
      dangerouslySetInnerHTML={{ __html: block.content || "" }}
    />
  );


          case 'image':
            const imageData = typeof block.content === 'string' 
              ? JSON.parse(block.content) 
              : block.content;
            
            return (
              <figure key={block.id} className="my-10">
                <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-gray-100 shadow-md">
                  <Image
                    src={imageData.url}
                    alt={imageData.alt || ''}
                    fill
                    className="object-cover"
                  />
                </div>
                {imageData.caption && (
                  <figcaption className="mt-3 text-sm text-gray-600 italic text-center">
                    {/* {imageData.caption} */}
                  </figcaption>
                )}
              </figure>
            );

          case 'embed':
            return (
              <div key={block.id} className="my-10">
                <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-gray-100 shadow-md">
                  <iframe
                    src={block.metadata?.url}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="Embedded content"
                  />
                </div>
              </div>
            );

          case 'also_read':
            // New design: Fetch article data and display with image, title, tags
            return (
              <AlsoReadBlock 
                key={block.id} 
                url={block.metadata?.url} 
                title={block.metadata?.title}
              />
            );

          case 'cta':
            return (
              <div key={block.id} className="my-10 text-center">
                <a
                  href={block.metadata?.url}
                  className="inline-block px-10 py-4 bg-[#00A7B5] text-white font-bold text-lg rounded-full hover:bg-[#008a96] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  {block.metadata?.button_text || 'Learn More'}
                </a>
              </div>
            );

          case 'attachment':
            return (
              <div 
                key={block.id} 
                className="my-8 p-6 bg-gray-50 border-2 border-gray-200 rounded-lg hover:border-[#00A7B5] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <svg 
                    className="w-12 h-12 text-gray-400 shrink-0" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" 
                    />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-900 text-lg mb-1">
                      {block.content}
                    </p>
                    <a 
                      href={block.metadata?.url}
                      download
                      className="inline-flex items-center gap-2 text-[#00A7B5] hover:text-[#008a96] font-semibold transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download File
                    </a>
                  </div>
                </div>
              </div>
            );

          default:
            return null;
        }
      })}
    </>
  );
}

// AlsoReadBlock Component
function AlsoReadBlock({ url, title }: { url: string; title: string }) {
  const [articleData, setArticleData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Fetch article data from URL
    async function fetchArticle() {
      try {
        // Extract slug from URL
        const urlParts = url.split('/');
        const slug = urlParts[urlParts.length - 1];
        
        console.log('🔍 Fetching Also Read article:', slug);
        
        const response = await fetch(`http://localhost:5000/api/news/slug/${slug}`);
        
        if (response.ok) {
          const data = await response.json();
          console.log('✅ Also Read article fetched:', data.title);
          setArticleData(data);
        } else {
          console.error('❌ Failed to fetch article:', response.status);
          setError(true);
        }
      } catch (error) {
        console.error('❌ Error fetching also read article:', error);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    if (url) {
      fetchArticle();
    } else {
      setLoading(false);
      setError(true);
    }
  }, [url]);

  // Format date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear();
    return `${day} ${month}, ${year}`;
  };

  // Get category
  const getCategory = (article: any): string => {
    if (article.subsections && article.subsections.length > 0) {
      return article.subsections[0].name;
    }
    return article.sections && article.sections.length > 0 ? article.sections[0].name : 'News';
  };

  // Loading state
  if (loading) {
    return (
      <div className="my-8 p-6 bg-gradient-to-r from-teal-50 to-blue-50 border-l-4 border-[#00A7B5] rounded-r shadow-sm">
        <p className="text-sm font-semibold text-[#00A7B5] mb-3 uppercase tracking-wide">
          Also Read This
        </p>
        <div className="animate-pulse">
          <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  // Error or fallback to old design
  if (error || !articleData) {
    return (
      <div className="my-8 p-6 bg-gradient-to-r from-teal-50 to-blue-50 border-l-4 border-[#00A7B5] rounded-r shadow-sm">
        <p className="text-sm font-semibold text-[#00A7B5] mb-3 uppercase tracking-wide">
          Also Read This
        </p>
        <a 
          href={url}
          className="text-gray-900 font-bold text-lg hover:text-[#00A7B5] transition-colors leading-tight block"
        >
          {title}
        </a>
      </div>
    );
  }

  // New card design with image, title, tags
  return (
  <div className="my-6">
    <p className="text-sm font-semibold text-[#00A7B5] mb-2 uppercase tracking-wide">
      Also Read
    </p>

    <a
      href={url}
      className="group flex items-center gap-4 p-4 border border-gray-200 rounded-xl 
                 hover:border-[#00A7B5] hover:shadow-sm transition-all bg-white"
    >
      {/* Thumbnail */}
      {articleData.hero_image && (
        <div className="relative w-20 h-20 shrink-0 rounded-md overflow-hidden bg-gray-100">
          <Image
            src={articleData.hero_image}
            alt={articleData.title}
            fill
            className="object-cover"
            unoptimized={articleData.hero_image.startsWith('http')}
          />
        </div>
      )}

      {/* Text Content */}
      <div className="flex-1 min-w-0">
        {/* Category + Date */}
        <div className="flex items-center gap-3 mb-1 text-xs">
          <span className="px-2 py-0.5 bg-[#E6F7F9] text-[#00A7B5] font-semibold rounded">
            {getCategory(articleData)}
          </span>
          <span className="text-gray-500">
            {formatDate(articleData.date)}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-gray-900 leading-snug line-clamp-2 
                       group-hover:text-[#00A7B5] transition-colors">
          {articleData.title}
        </h3>
      </div>

      {/* Arrow */}
      <div className="shrink-0 text-gray-400 group-hover:text-[#00A7B5] transition-colors">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </a>
  </div>
);

}