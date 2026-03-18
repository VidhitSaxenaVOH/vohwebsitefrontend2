import Heading from "@/app/podcast/components/Heading";
import ReUsableSectionHeading from "../ReUsableSectionHeading";
import EventBannerCarousel from "./EventBannerCarousel";
import EventCard from "./FlagShipEvent";

const GROUP_ORDER: Record<string, number> = {
  "FlagShip Event": 0,
  "Brand Solutions": 1,
  "Public Health Awareness": 2,
};

const GROUP_HREFS: Record<string, string> = {
  "Brand Solutions": "/events/brandsolutions",
  "FlagShip Event": "/events/flagshipevent",
  "Public Health Awareness": "/events/publichealthawareness",
};

export default function EventComponent({ eventsData, eventGroupData }: any) {
  const sortedGroups = Array.isArray(eventGroupData)
    ? [...eventGroupData].sort(
        (a, b) => (GROUP_ORDER[a.type] ?? 99) - (GROUP_ORDER[b.type] ?? 99)
      )
    : [];

  return (
    <>
      {/* Upcoming Events heading */}
      {/* <div className="flex flex-col items-center gap-2 mb-6 mt-2">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#363030] tracking-tight uppercase">
          Upcoming{' '}
          <span className="text-[#00A7B5]">Events</span>
        </h2>
        <div className="w-16 h-1 bg-[#00A7B5] rounded-full" />
      </div> */}
      <Heading title="Upcoming Events" />
      <EventBannerCarousel />
      {sortedGroups.map((group: any, idx: number) => {
        const href = GROUP_HREFS[group.type] ?? "#";
        return (
          <div key={idx} className="pb-8">
            <ReUsableSectionHeading name={group.type} href={href} arrow />
            <EventCard events={group.data} />
          </div>
        );
      })}
    </>
  );
}
