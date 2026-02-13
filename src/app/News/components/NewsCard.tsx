"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

export interface NewsItem {
    id: number;
    image: string;
    title: string;
    date: string;
    category: string; // Display name (for badge)
    url: string;      // ✅ Full URL from backend
}

interface Props {
    item: NewsItem;
}

const NewsCard: React.FC<Props> = ({ item }) => {
    const router = useRouter();

    console.log(item.url);
    const handleClick = () => {
  if (!item.url) {
    console.error("❌ Missing URL for news item:", item);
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
            </div>

            <div className="mt-2">
                <div className="flex flex-wrap justify-between gap-2 mb-3">
                    {/* Display name (can be capitalized) */}
                    <span className="inline-block px-2 py-1 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-xs font-bold rounded">
                        {item.category}
                    </span>
                    <span className="text-gray-600 text-sm">
                        <span className="font-semibold">Date</span> {item.date}
                    </span>
                </div>

                {/* Title */}
                <h3 className="text-[#363030] font-bold text-base md:text-lg leading-tight group-hover:text-teal-600 transition-colors duration-300">
                    {item.title}
                </h3>
            </div>
        </article>
    );
};

export default NewsCard;