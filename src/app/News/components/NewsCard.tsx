"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

export interface NewsItem {
    id: number;
    image: string;
    title: string;
    date: string;
    category: string; // category slug
    slug: string;     // post slug
}

interface Props {
    item: NewsItem;
}

const NewsCard: React.FC<Props> = ({ item }) => {
    const router = useRouter();

    const handleClick = () => {
        router.push(`/news/${item.category}/${item.slug}`);
    };

    return (
        <article
            onClick={handleClick}
            className="group cursor-pointer"
        >
            <div className="relative w-full aspect-4/3 mb-4 rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300">
                <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    loading="lazy"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
            </div>

            <div className="mt-2">
                <div className="flex flex-wrap justify-between gap-2 mb-3">
                    <span className="inline-block px-2 py-1 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-xs font-bold rounded">
                        {item.category}
                    </span>
                    <span className="text-gray-600 text-sm">
                        <span className="font-semibold">Date</span> {item.date}
                    </span>
                </div>

                {/* Title */}
                <h3 className="text-[#363030] font-semibold text-base md:text-lg leading-tight group-hover:text-teal-600 transition-colors duration-300">
                    {item.title}
                </h3>
            </div>
        </article>
    );
};

export default NewsCard;
