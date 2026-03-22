"use client";
import { getAPICall } from "@/lib/events/network";
import { useEffect, useRef, useState } from "react";
import EventBanner from "./Home/EventBanner";
import Loading from "@/components/events/LoadingComponent";
import ReUsableSectionHeading from "./ReUsableSectionHeading";
import FlagShipCard from "./Home/FlagShipEventCard";
import classes from "./event.module.scss";

export default function PublicHealthAwareness({ eventsData, type }: any) {
  const ref = useRef(null);
  const [items, setItems] = useState<any>(eventsData.data);
  const [page, setPage] = useState<any>(1);
  const [loading, setLoading] = useState<any>(false);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 1,
    };

    const observer = new IntersectionObserver(handleObserver, options);
    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
        observer.disconnect();
      }
    };
  }, [loading]);

  const handleObserver: IntersectionObserverCallback = (entries) => {
    const target = entries[0];
    if (target.isIntersecting && !loading && page < eventsData.pages) {
      setLoading(true);
    }
  };

  useEffect(() => {
    if (loading) {
      (async function () {
        const [data] = await getAPICall(
          `/events/type?type=${type}&page=${page + 1}`
        );
        setItems((prev: any) => [...prev, ...data.data]);
        setLoading(false);
        setPage(page + 1);
      })();
    }
  }, [loading]);

  return (
    <>
      <div className="bg-[#EBF2F3]">
        <div className="w-full m-auto rounded-b-[20px] md:rounded-b-[40px] bg-white px-8 md:px-16 lg:px-24">
          <EventBanner event={items[0]} />
          <ReUsableSectionHeading
            name={type}
            href={`/events/${type.toLowerCase().replace(/\s+/g, "-")}`}
          />
          <div className={classes.publicContainer}>
            {Array.isArray(items) &&
              items.map((event: any, idx: number) => {
                return <FlagShipCard event={event} key={idx} />;
              })}
          </div>
          <div className="mt-5">{loading && <Loading />}</div>
          <div style={{ height: "1px" }} ref={ref} />
        </div>
      </div>

    </>
  );
}
