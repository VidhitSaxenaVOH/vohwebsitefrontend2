"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import SafeDate from "@/app/components/SafeDate";

export interface NewsItem {
  id: number;
  image: string;
  title: string;
  date: string;
  category: string; // Display name
  url: string;      // ✅ Full URL from backend
}

export default function CategoryHero({ item }: { item: NewsItem }) {
  return (
    <Link href={item.url} className="block group">
      {/* ✅ Use URL directly - no manual building */}
      <div className="w-full">
        {/* Image */}
        <div className="relative w-full aspect-video rounded-lg overflow-hidden">
          <Image
            src={item.image}
            alt={item.title}
            fill
            quality={100}
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Text */}
        <div className="mt-4">
          {/* Display name (can be capitalized) */}
          <span className="inline-block px-2 py-1 bg-white border-2 border-[#00A7B5]/50 text-[#00A7B5] text-xs font-bold rounded">
            {item.category}
          </span>

          <span className="ml-4 text-gray-500 text-sm"><SafeDate dateString={item.date} /></span>

          <h2 className="text-2xl md:text-3xl font-bold mt-4 group-hover:text-teal-600 transition-colors">
            {item.title}
          </h2>
        </div>
      </div>
    </Link>
  );
}