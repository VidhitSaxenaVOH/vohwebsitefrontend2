"use client";
import React, { useState } from "react";
import NewsCard, { NewsItem } from "./NewsCard";

export default function NewsGrid({ items }: { items: NewsItem[] }) {
  const [visible, setVisible] = useState(8);

  return (
    <div className="mt-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {items.slice(0, visible).map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>

      {visible < items.length && (
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setVisible(visible + 4)}
            className="px-10 py-3 bg-gray-800 text-white rounded-full"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
