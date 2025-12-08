// // app/news/[category]/[slug]/page.tsx

// export default async function NewsDetailPage({ params }) {
//   const { category, slug } = params;

//   const data = await fetch(
//     `https://api.example.com/news/${category}/${slug}`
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
