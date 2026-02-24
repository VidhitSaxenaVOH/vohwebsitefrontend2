import { notFound } from 'next/navigation';
export default function Page() { notFound(); }
// import { notFound } from "next/navigation";

// import PodcastLanding from "@/app/podcast/page";
// import NewsLanding from "@/app/news/page";
// // import EventsLanding from "@/app/events/page";
// import VohTvLanding from "@/app/voh-tv/page";

// export default function SectionPage({
//   params,
// }: {
//   params: { section: string };
// }) {
//   const slug = params.section.toLowerCase();

//   switch (slug) {
//     case "news":
//       return <NewsLanding />;

//     case "podcast":
//       return <PodcastLanding />;

//     // case "events":
//     //   return <EventsLanding />;

//     case "voh-tv":
//       return <VohTvLanding />;

//     default:
//       notFound();
//   }
// }
