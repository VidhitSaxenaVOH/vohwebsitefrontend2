"use client";
import React from "react";
import { useRouter } from "next/navigation";
import NewsCard from "./NewsCard";
import Image from "next/image";
import Link from "next/link";
import type { News } from "@/types/news.types";
import { url } from "inspector";

interface Props {
    title: string;
    categorySlug: string;
    newsItems: News[];
    limit?: number;
    loading?: boolean;
}

const NewsSection: React.FC<Props> = ({
    title,
    categorySlug,
    newsItems,
    limit = 4,
    loading = false,
}) => {
    const router = useRouter();

    // Format date helper
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, '0');
        const month = date.toLocaleString('en-US', { month: 'short' });
        const year = date.getFullYear();
        return `${day}. ${month} ${year}`;
    };

    // Get category from sections
    const getCategory = (item: News) => {
        return item.subsections[0]?.name || 'News';
    };

    // Transform News to NewsCard format
    const transformToNewsCard = (item: News) => ({
        id: item.id,
        title: item.title,
        category: getCategory(item),
        date: formatDate(item.date),
        image: item.hero_image || '/placeholder.jpg',
        slug: item.slug,
        url : item.url 
    });

    // Loading skeleton
    if (loading) {
        return (
            <section className="w-full py-4 sm:py-6 md:py-6 lg:py-8 px-3 sm:px-4 md:px-6 lg:px-8 bg-white">
                <div className="max-w-6xl mx-auto">
                    {/* Title Skeleton */}
                    <div className="h-8 sm:h-10 bg-gray-200 rounded w-1/3 mx-auto mb-4 sm:mb-6 md:mb-8 lg:mb-10 animate-pulse" />

                    {/* Mobile Grid Skeleton */}
                    <div className="lg:hidden">
                        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="animate-pulse">
                                    <div className="aspect-video bg-gray-200 rounded mb-2" />
                                    <div className="h-3 bg-gray-200 rounded w-1/4 mb-1" />
                                    <div className="h-4 bg-gray-200 rounded mb-1" />
                                    <div className="h-4 bg-gray-200 rounded w-2/3" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Desktop Grid Skeleton */}
                    <div className="hidden lg:block">
                        <div className="grid grid-cols-4 gap-6 md:gap-8 mb-8 md:mb-12">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="animate-pulse">
                                    <div className="aspect-video bg-gray-200 rounded mb-3" />
                                    <div className="h-3 bg-gray-200 rounded w-1/4 mb-2" />
                                    <div className="h-5 bg-gray-200 rounded mb-1" />
                                    <div className="h-5 bg-gray-200 rounded w-3/4" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // If no news items, don't render
    if (newsItems.length === 0) {
        return null;
    }

    return (
        <section className="w-full py-4 sm:py-6 md:py-6 lg:py-8 px-3 sm:px-4 md:px-6 lg:px-8 bg-white">
            <div className="max-w-6xl mx-auto">
                {/* Title */}
                <h2 
                    className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#5D5D5D] text-center mb-4 sm:mb-6 md:mb-8 lg:mb-10" 
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    {title}
                </h2>

                {/* Mobile & Tablet Grid - 2 columns */}
                <div className="lg:hidden">
                    <div 
                        className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8" 
                        style={{ fontFamily: "var(--font-ibm)" }}
                    >
                        {newsItems.slice(0, limit).map((item) => (
                            <Link
                                key={`mobile-${item.id}`}
                                href={`/news/${categorySlug}/${item.slug}`}
                                className="group block"
                            >
                                <div className="bg-white overflow-hidden">
                                    {/* Image */}
                                    <div className="relative aspect-video overflow-hidden mb-2 rounded-lg">
                                        <Image
                                            src={item.hero_image || '/placeholder.jpg'}
                                            alt={item.title}
                                            fill
                                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    </div>

                                    {/* Category & Date */}
                                    <div className="flex flex-wrap items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                                        <span className="px-1.5 sm:px-2 py-0.5 bg-white border border-[#00A7B5] text-[#00A7B5] text-[8px] sm:text-[10px] font-semibold rounded">
                                            {getCategory(item)}
                                        </span>
                                        <span className="text-[8px] sm:text-[10px] text-gray-500">
                                            <span className="font-medium">Date</span> {formatDate(item.date)}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xs sm:text-sm md:text-base font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors line-clamp-3 leading-tight">
                                        {item.title}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Load More Button - Mobile */}
                    <div className="flex justify-center">
                        <button
                            onClick={() => router.push(`/news/${categorySlug}`)}
                            className="px-4 sm:px-10 py-1.5 sm:py-2.5 bg-[#5D5D5D] hover:bg-gray-700 text-white text-sm sm:text-base font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
                            style={{ fontFamily: "var(--font-ibm)" }}
                        >
                            Load More
                        </button>
                    </div>
                </div>

                {/* Desktop Grid - 4 columns */}
                <div className="hidden lg:block">
                    <div 
                        className="grid grid-cols-4 gap-6 md:gap-8 mb-8 md:mb-12" 
                        style={{ fontFamily: "var(--font-ibm)" }}
                    >
                        {newsItems.slice(0, limit).map((item) => (
                            <NewsCard 
                                key={item.id} 
                                item={transformToNewsCard(item)} 
                            />
                        ))}
                    </div>

                    <div className="flex justify-center">
                        <button
                            onClick={() => router.push(`/news/${categorySlug}`)}
                            className="px-12 py-3 bg-[#5D5D5D] hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
                            style={{ fontFamily: "var(--font-ibm)" }}
                        >
                            SEE MORE
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewsSection;