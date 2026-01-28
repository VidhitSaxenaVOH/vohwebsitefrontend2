// "use client";

// import React from "react";
// import { NewsItem } from "./NewsCard";
// import Image from "next/image";
// import { useRouter } from "next/navigation";

// export default function RelatedNews({ items }: { items: NewsItem[] }) {
//   const router = useRouter();

//   return (
//     <div>
//       <h3 className="text-xl font-semibold mb-5 bg-gray-600">Related News</h3>

//       <div className="flex flex-col gap-5">
//         {items.map((item) => (
//           <div
//             key={item.id}
//             className="cursor-pointer flex gap-3"
//             onClick={() => router.push(`/news/${item.category}/${item.slug}`)}
//           >
//             <div className="relative w-24 h-20 rounded overflow-hidden">
//               <Image src={item.image} alt={item.title} fill className="object-cover" />
//             </div>

//             <div>
//               <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
//                 {item.category}
//               </span>

//               <h4 className="text-sm font-semibold mt-1 leading-tight">
//                 {item.title}
//               </h4>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


"use client";

import React from "react";
import { NewsItem } from "./NewsCard";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function RelatedNews({ items }: { items: NewsItem[] }) {
  const router = useRouter();

  return (
    <div className="mb-6">
      {/* Header */}
      <div className="bg-black">
        <h2 className="text-white text-lg font-bold px-4 py-2">
          Related News
        </h2>
      </div>

      {/* Body */}
      <div className="bg-gray-50 rounded-b-lg">
        <div className="divide-y divide-gray-200">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => router.push(`/news/${item.category}/${item.slug}`)}
              className="flex gap-3 p-3 cursor-pointer hover:bg-gray-100 transition-colors group"
            >
              {/* Image */}
              <div className="relative w-28 h-22 shrink-0 overflow-hidden rounded">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Text */}
              {/* <div className="flex-1 min-w-0 flex flex-col justify-center">
                <span className="inline-block px-1.5 py-0.5 bg-white border border-[#00A7B5] text-[#00A7B5] text-[8px] font-semibold rounded mb-1 w-fit">
                  {item.category}
                </span>

                <h4 className="text-sm font-bold text-gray-900 line-clamp-3 group-hover:text-[#00A7B5] transition-colors">
                  {item.title}
                </h4>
              </div> */}
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <span className="inline-block px-1.5 py-0.5 bg-white border border-[#00A7B5] text-[#00A7B5] text-[10px] font-semibold rounded mb-1 w-fit">
                  {item.category}
                </span>
                <h4 className="text-sm font-bold text-gray-900 line-clamp-3 group-hover:text-[#00A7B5] transition-colors">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
