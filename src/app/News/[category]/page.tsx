// // app/news/[category]/page.tsx

// import { Link } from "lucide-react";


// export default async function CategoryPage({ params }) {
//   const { category } = params;

//   const data = await fetch(
//     `https://api.example.com/news/${category}`
//   ).then(r => r.json());

//   return (
//     <div className="px-6 py-10">
//       <h1 className="text-3xl font-bold mb-8 capitalize">
//         {category.replace("-", " ")} News
//       </h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//         {data.map((item: any) => (
//           <Link
//             key={item._id}
//             href={`/news/${category}/${item.slug}`}
//           >
//             <NewsCard item={item} />
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// }


// app/news/[category]/page.tsx

// import Link from "next/link"; // <-- Use Next.js Link, not lucide-react
// import NewsCard from "../components/NewsCard";

// interface CategoryPageProps {
//   params: {
//     category: string;
//   };
// }

// export default async function CategoryPage({ params }: CategoryPageProps) {
//   const { category } = params;

//   const data = await fetch(
//     `https://api.example.com/news/${category}`
//   ).then((r) => r.json());

//   return (
//     <div className="px-6 py-10">
//       <h1 className="text-3xl font-bold mb-8 capitalize">
//         {category.replace("-", " ")} News
//       </h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//         {data.map((item: any) => (
//           <Link key={item._id} href={`/news/${category}/${item.slug}`}>
//             <NewsCard item={item} />
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// }


import React from "react";
import { newsData } from "../data/newsData";
import CategoryHero from "../components/CategoryHero";
import RelatedNews from "../components/RelatedNews";
import NewsGrid from "../components/NewsGrid";

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = params.category;

  // If category doesn't exist
  if (!newsData[category]) {
    return <div className="text-center py-20 text-2xl">Category not found</div>;
  }

  const allNews = newsData[category];

  // Main hero news (first item)
  const heroNews = allNews[0];

  // Related news = next 4 items
  const relatedNews = allNews.slice(1, 5);

  // Other news for grid
  const gridNews = allNews.slice(5);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      
      {/* Category Title */}
      <h1 className="text-4xl font-bold text-center mb-10 uppercase">
        {category}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Side — HERO NEWS (spans 2 columns) */}
        <div className="lg:col-span-2">
          <CategoryHero item={heroNews} />
        </div>

        {/* Right Side — Related News */}
        <div className="lg:col-span-1">
          <RelatedNews items={relatedNews} />
        </div>

      </div>

      {/* Bottom News Grid */}
      <NewsGrid items={gridNews} />

    </div>
  );
}
