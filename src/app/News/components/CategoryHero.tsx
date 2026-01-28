"use client";

import Image from "next/image";
import React from "react";
import { NewsItem } from "./NewsCard";

export default function CategoryHero({ item }: { item: NewsItem }) {
  return (
    <div className="w-full">
      {/* Image */}
      <div className="relative w-full h-80 md:h-80 rounded-lg overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          quality={100}
          className="object-cover"
        />
      </div>

      {/* Text */}
      <div className="mt-4">
        <span className="px-4 py-1 bg-teal-600 text-white text-sm rounded">
          {item.category.toUpperCase()}
        </span>

        <span className="ml-4 text-gray-600">Date: {item.date}</span>

        <h2 className="text-2xl md:text-3xl font-bold mt-4">
          {item.title}
        </h2>
      </div>
    </div>
  );
}
