// app/news/[category]/[slug]/page.tsx

// export default async function NewsDetailPage({ params }) {
//   const { category, slug } = await params;

//   const data = await fetch(
//     `https:/localhost:5000/news/${category}/${slug}`
//   ).then(r => r.json());

//   return (
//     <div className="px-6 py-10 max-w-4xl mx-auto">
//       <h1 className="text-4xl font-bold mb-4">{data.title}</h1>
//       <p className="text-gray-500 mb-6">{data.date}</p>

//       <img
//         src={data.image}
//         className="w-full rounded-lg mb-8"
//         alt={data.title}
//       />

//       <div
//         className="prose prose-lg"
//         dangerouslySetInnerHTML={{ __html: data.content }}
//       />
//     </div>
//   );
// }



// app/news/[category]/[slug]/page.tsx

// interface PageProps {
//   params: {
//     category: string;
//     slug: string;
//   };
// }

// export default async function NewsDetailPage({ params }: PageProps) {
//   const { category, slug } = params;

//   const data = await fetch(
//     `https://api.example.com/news/${category}/${slug}`,
//     { cache: 'no-store' }
//   ).then(r => r.json());

//   return (
//     <div className="px-6 py-10 max-w-4xl mx-auto">
//       <h1 className="text-4xl font-bold mb-4">{data.title}</h1>
//       <p className="text-gray-500 mb-6">{data.date}</p>

//       <img
//         src={data.image}
//         className="w-full rounded-lg mb-8"
//         alt={data.title}
//       />

//       <div
//         className="prose prose-lg max-w-none"
//         dangerouslySetInnerHTML={{ __html: data.content }}
//       />
//     </div>
//   );
// }




// import Image from "next/image";

// interface NewsDetailPageProps {
//   params: { category: string; slug: string };
// }

// // 👉 Mock API for now — replace with real API integration later
// async function getNewsDetail(category: string, slug: string) {
//   return {
//     title: "Sova Launches Probiotic Deficiency Test to Advance Gut Health",
//     date: "23 Oct, 2025 | 5:07 PM",
//     category: "Precision Medicine",
//     tags: ["Bold Voices", "Dr. Shuchin Bajaj", "Ujala Cygnus Healthcare"],
//     image: "/sample-news-main.jpg",
//     content: `
//       <p>Sova, India's first precision health-tech startup, has announced...</p>
//       <p>More content text paragraphs here...</p>
//     `,
//     relatedNews: [
//       { title: "12 Apollo Experts Featured in Stanford’s 2025 Global Top 2%", image: "/rel1.jpg" },
//       { title: "Precision Healthcare Innovations Rising Globally", image: "/rel2.jpg" },
//       { title: "AI in Healthcare Growing Rapidly in India", image: "/rel3.jpg" }
//     ],
//     alsoRead: [
//       { title: "Experts in Stanford’s 2025 Top 2%", image: "/r1.jpg" },
//       { title: "AI in Precision Medicine", image: "/r2.jpg" },
//       { title: "Healthtech Startups Skyrocketing", image: "/r3.jpg" },
//       { title: "Medical Device Revolution in India", image: "/r4.jpg" },
//     ]
//   };
// }

// export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
//   const { category, slug } = params;
//   const data = await getNewsDetail(category, slug);

//   return (
//     <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10">

//       {/*------------------ LEFT MAIN ARTICLE ------------------*/}
//       <div>

//         {/* Category, Title & Meta */}
//         <span className="px-3 py-1 bg-[#E6F7FF] text-[#0A9AB8] font-semibold rounded text-sm">
//           {data.category}
//         </span>

//         <h1 className="text-3xl md:text-4xl font-bold mt-3 leading-snug">
//           {data.title}
//         </h1>

//         <p className="text-gray-600 mt-2">Published on: {data.date}</p>

//         {/* Tag Pills */}
//         <div className="flex flex-wrap gap-2 mt-3">
//           {data.tags.map((t, i) => (
//             <span key={i} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
//               {t}
//             </span>
//           ))}
//         </div>

//         {/* Main Image */}
//         <div className="relative w-full h-80 md:h-[420px] my-6">
//           <Image src={data.image} alt={data.title} fill className="object-cover rounded-lg" />
//         </div>

//         <p className="italic text-gray-600 mb-6">{data.title}</p>

//         {/* Content */}
//         <div
//           className="prose prose-lg max-w-none text-justify"
//           dangerouslySetInnerHTML={{ __html: data.content }}
//         />

//         {/* Mid Article Banner (Optional) */}
//         <div className="my-10">
//           <Image src="/banner-sample.jpg" alt="Banner" width={900} height={250} className="rounded-lg" />
//         </div>

//         {/* Also Read Section */}
//         <h2 className="text-xl font-semibold mt-10 mb-4">Also Read</h2>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
//           {data.alsoRead.map((item, idx) => (
//             <div key={idx} className="cursor-pointer">
//               <Image src={item.image} alt={item.title} width={300} height={100} className="rounded" />
//               <p className="text-sm mt-2 font-semibold">{item.title}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/*------------------ RIGHT SIDEBAR ------------------*/}
//       <aside>
//         <h3 className="text-lg font-bold mb-4 border-b pb-2">Related News</h3>

//         <div className="flex flex-col gap-5">
//           {data.relatedNews.map((item, i) => (
//             <div key={i} className="flex gap-3 cursor-pointer">
//               <Image src={item.image} alt={item.title} width={100} height={70} className="rounded" />
//               <p className="text-sm font-medium">{item.title}</p>
//             </div>
//           ))}
//         </div>
//       </aside>

//     </div>
//   );
// }



import { NewsDetailClient } from "./components";
import { getNewsDetail } from "./data/NewsdetailData";

interface NewsDetailPageProps {
  params: { category: string; slug: string };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { category, slug } = params;
  const data = await getNewsDetail(category, slug);

  return <NewsDetailClient data={data} />;
}

// Generate metadata for SEO
export async function generateMetadata({ params }: NewsDetailPageProps) {
  const { category, slug } = params;
  const data = await getNewsDetail(category, slug);
  
  return {
    title: data.title,
    description: data.contentBlocks[0]?.content?.replace(/<[^>]*>/g, '').slice(0, 160),
    openGraph: {
      title: data.title,
      description: data.contentBlocks[0]?.content?.replace(/<[^>]*>/g, '').slice(0, 160),
      images: [data.image],
      type: 'article',
      publishedTime: data.date,
    },
    twitter: {
      card: 'summary_large_image',
      title: data.title,
      description: data.contentBlocks[0]?.content?.replace(/<[^>]*>/g, '').slice(0, 160),
      images: [data.image],
    },
  };
}