import ReUsableSectionHeading from "../ReUsableSectionHeading";
import EventBanner from "./EventBanner";
import EventCard from "./FlagShipEvent";

export default function EventComponent({ eventsData, eventGroupData }: any) {
  return (
    <>
      <EventBanner event={eventsData[0]} />
      {eventGroupData.map((group: any, idx: number) => {
        switch (group.type) {
          case "Brand Solutions":
            return (
              <div key={idx}>
                <ReUsableSectionHeading
                  name={group.type}
                  href="/events/brandsolutions"
                  arrow
                />
                <EventCard events={group.data} />
              </div>
            );
          case "FlagShip Event":
            return (
              <div key={idx}>
                <ReUsableSectionHeading
                  name={group.type}
                  href="/events/flagshipevent"
                  arrow
                />
                <EventCard events={group.data} />
              </div>
            );
          case "Public Health Awareness":
            return (
              <div key={idx}>
                <ReUsableSectionHeading
                  name={group.type}
                  href="/events/publichealthawareness"
                  arrow
                />
                <EventCard events={group.data} />
              </div>
            );
          default:
            return <h1>Wrong Event Type found...</h1>;
        }
      })}
    </>
  );
}
