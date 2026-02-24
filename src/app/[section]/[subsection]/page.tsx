import { notFound } from 'next/navigation';
export default function Page() { notFound(); }
// import { notFound } from "next/navigation";

// import NewsSubsection from "@/app/news/[subsection]/page";

// export default function SubsectionPage({
//   params,
// }: {
//   params: {
//     section: string;
//     subsection: string;
//   };
// }) {
//   const section = params.section.toLowerCase();

//   // For now only News has subsections
//   if (section === "news") {
//     return <NewsSubsection params={{ subsection: params.subsection }} />;
//   }

//   notFound();
// }
