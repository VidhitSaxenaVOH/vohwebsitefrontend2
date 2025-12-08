"use client";

import React from "react";
import { NewsItem } from "./NewsCard";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function RelatedNews({ items }: { items: NewsItem[] }) {
  const router = useRouter();

  return (
    <div>
      <h3 className="text-xl font-semibold mb-5">Related News</h3>

      <div className="flex flex-col gap-5">
        {items.map((item) => (
          <div
            key={item.id}
            className="cursor-pointer flex gap-3"
            onClick={() => router.push(`/news/${item.category}/${item.slug}`)}
          >
            <div className="relative w-24 h-20 rounded overflow-hidden">
              <Image src={item.image} alt={item.title} fill className="object-cover" />
            </div>

            <div>
              <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                {item.category}
              </span>

              <h4 className="text-sm font-semibold mt-1 leading-tight">
                {item.title}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
