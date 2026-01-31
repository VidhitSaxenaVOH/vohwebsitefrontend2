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
// import PartnershipOpportunities from "@/app/home/components/PartnershipOpportunities";
import NewsTicker from "@/app/home/components/NewsTicker";
import NewsletterSubscription from "../components/NewsletterSubscription";
import WhyChooseUs from "@/app/home/components/WhyChooseUs";

export default async function CategoryPage({ params }: { params: { category: string } }) {
  // const category = params.category;
  const { category } = await params;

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
  const gridNews = allNews.slice(1, 6);

  return (
    <>
      <section className="bg-[#EBF2F3] overflow-hidden rounded-b-[40px]">
        <div className="bg-white ">
          <NewsTicker />
          <NewsletterSubscription />
          <div className="max-w-6xl mx-auto px-4 py-4">

            {/* Category Title */}
            <h1 className="text-[56px] text-[#5D5D5D] font-bold text-center mb-8 uppercase" style={{ fontFamily: "var(--font-poppins)" }}>
              {category}
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10" style={{ fontFamily: "var(--font-ibm)" }}>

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
            <div className="">
              <NewsGrid items={gridNews} />
            </div>
          </div>
          {/* <PartnershipOpportunities /> */}
          <WhyChooseUs />
        </div>
      </section>
    </>
  );
}


// import React from 'react'
// import NewsletterSubscription from '../components/NewsletterSubscription'
// import NewsTicker from '@/app/Home/components/NewsTicker'
// import PartnershipOpportunities from '@/app/Home/components/PartnershipOpportunities'

// const CategoryPage = () => {
//   return (
//     <>
//     <NewsTicker />
//     <NewsletterSubscription  />

//     <PartnershipOpportunities/>
//     </>
//   )
// }

// export default CategoryPage