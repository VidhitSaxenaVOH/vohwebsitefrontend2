"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import SafeDate from "@/app/components/SafeDate";

export interface NewsItem {
    id: number;
    image: string;
    title: string;
    date: string;
    category: string; // Display name (for badge)
    slug?: string;    // Legacy static data identifier
    url?: string;     // Full URL from backend
    content_tag?: 'editorial' | 'supported' | 'sponsored' | null;
}

interface Props {
    item: NewsItem;
}

const NewsCard: React.FC<Props> = ({ item }) => {
    const router = useRouter();

    const handleClick = () => {
  if (!item.url) {
    return;
  }

  router.push(item.url);
};


    return (
        <article
            onClick={handleClick}
            className="group cursor-pointer"
        >
            <div className="relative aspect-video overflow-hidden rounded-lg">
                <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    loading="lazy"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {item.content_tag && (
                    <span className={`absolute top-2 right-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded z-10 ${
                        item.content_tag === 'sponsored' ? 'bg-yellow-400 text-yellow-900' :
                        item.content_tag === 'supported' ? 'bg-blue-500 text-white' :
                        'bg-gray-800 text-white'
                    }`}>
                        {item.content_tag}
                    </span>
                )}
            </div>

            <div className="mt-2">
                <div className="flex flex-wrap justify-between gap-2 mb-3">
  <span className="inline-block px-2 py-1 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-xs font-bold rounded">
    {item.category}
  </span>

  <span className="text-gray-600 text-sm flex items-center gap-1">
    <SafeDate dateString={item.date} />
  </span>
</div>


                {/* Title */}
                <h3 className="text-[#363030] font-bold text-base md:text-lg leading-tight group-hover:text-teal-600 transition-colors duration-300 line-clamp-3">
                    {item.title}
                </h3>
            </div>
        </article>
    );
};

export default NewsCard;