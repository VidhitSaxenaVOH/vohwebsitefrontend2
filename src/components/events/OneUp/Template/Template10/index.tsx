'use client';

import type { JSX } from 'react';


import Register from './Register';
import Overview from './Overview';
import Partners from './Partners';
// import KeyHighlight from './KeyHighlight';
import KeyDiscussionPoints from './KeyDiscussionPoints';
import Participate from './Participate';
import Registration from './Registration';
import FAQ from './FAQ';
import Contact from './Contact';
import EventGallery from './EventGallery';
import Venue from './Venue';
import PreviousEvent from './PreviousEvent';
import EventSchedule from './EventSchedue';
import KeyTracks from './KeyTracks';
import Speakers from './Speakers';
import Miscellaneous from './Miscellaneous';
import Awards from './Awards';
import { useEffect, useState } from 'react';

const EventTemplate10: React.FC<{ event: any }> = ({ event }) => {
    const item = Object.entries(event?.groups).map((value) => value[1]);

    const colors = {
        primaryColor: event.primaryColor,
        secondaryColor: event.secondaryColor,
        tertiaryColor: event.tertiaryColor,
        fourthColor: event.fourthColor,
        fifthColor: event.fifthColor,
        sixthColor: event.sixthColor,
    };

    const fontFamily = { font: event.fontFamily };

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        return () => setIsMounted(false);
    }, []);

    return (
        <div style={{ margin: 0, padding: 0 }}>
            <Register registerData={event} colors={colors} fontFamily={fontFamily} />
            {isMounted &&
                item.map((group, idx) => (
                    <DynamicEventComponent key={idx} group={group} colors={colors} fontFamily={fontFamily} />
                ))}
        </div>
    );
};

const DynamicEventComponent = ({ group, colors, fontFamily }: { group: any; colors: any; fontFamily: any }) => {
    const componentsMap: { [key: string]: JSX.Element } = {
        keyTracks: <KeyTracks keyTracksData={group} colors={colors} />,
        Overview: <Overview overViewData={group} colors={colors} fontFamily={fontFamily} />,
        Partner: <Partners partnersData={group} colors={colors} fontFamily={fontFamily} />,
        DiscussionPoints: <KeyDiscussionPoints discussionData={group} colors={colors} />,
        WhyParticipate: <Participate participate={group} colors={colors} />,
        Agenda: <EventSchedule eventData={group} colors={colors} fontFamily={fontFamily} />,
        FAQ: <FAQ faq={group} colors={colors} />,
        // KeyHighlights: <KeyHighlight highlightsData={group} colors={colors} />,
        Speaker: <Speakers speakersData={group} colors={colors} />,
        Registration: <Registration registerData={group} colors={colors} fontFamily={fontFamily} />,
        PreviousEvent: <PreviousEvent events={group} colors={colors} />,
        EventGallery: <EventGallery gallery={group} colors={colors} />,
        ContactUs: <Contact contactData={group} colors={colors} />,
        Awards: <Awards awardsData={group} colors={colors} fontFamily={fontFamily} />,
        Venue: <Venue venueData={group} colors={colors} fontFamily={fontFamily} />,
        // Venue: (
        //     <Venue
        //         venueData={group}
        //         events={group.events || []} // safely pass events if available
        //         colors={colors}
        //         fontFamily={fontFamily}
        //     />
        // ),
        Miscellaneous: <Miscellaneous miscellaneous={group} colors={colors} />,
    };

    return componentsMap[group.type] || <h1>Wrong Event Type found...</h1>;
};

export default EventTemplate10;
