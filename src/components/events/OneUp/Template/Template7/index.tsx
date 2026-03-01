'use client';

import type { JSX } from 'react';


import Register from './Register';
import Overview from './Overview';
import Partners from './Partners';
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

// Add this function if missing, or import it properly
// const convert = (text: string, options: any) => {
//     // Simple implementation - replace with your actual convert function
//     return text.toLowerCase()
//         .replace(/[^\w\s-]/g, '') // Remove special characters
//         .replace(/\s+/g, ' ')     // Replace multiple spaces with single space
//         .trim();
// };

const EventTemplate2: React.FC<{ event: any; eventsData?: any[] }> = ({ event, eventsData = [] }) => {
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

    // Debug: Check if eventsData is being passed correctly
    useEffect(() => {
        // console.log('EventTemplate2 - eventsData:', eventsData);
        // console.log('EventTemplate2 - eventsData type:', typeof eventsData);
        // console.log('EventTemplate2 - eventsData length:', eventsData?.length);
        setIsMounted(true);
        return () => setIsMounted(false);
    }, [eventsData]);

    return (
        <div style={{ margin: 0, padding: 0 }}>
            <Register registerData={event} colors={colors} fontFamily={fontFamily} />
            {isMounted &&
                item.map((group, idx) => (
                    <DynamicEventComponent 
                        key={idx} 
                        group={group} 
                        colors={colors} 
                        fontFamily={fontFamily}
                        eventsData={eventsData}
                    />
                ))}
        </div>
    );
};

const DynamicEventComponent = ({ 
    group, 
    colors, 
    fontFamily, 
    eventsData = [] 
}: { 
    group: any; 
    colors: any; 
    fontFamily: any;
    eventsData?: any[];
}) => {
    // Debug: Check if eventsData reaches DynamicEventComponent
    useEffect(() => {
        if (group.type === 'Venue') {
            // console.log('DynamicEventComponent (Venue) - eventsData:', eventsData);
            // console.log('DynamicEventComponent (Venue) - group:', group);
        }
    }, [group.type, eventsData]);

    const componentsMap: { [key: string]: JSX.Element } = {
        keyTracks: <KeyTracks keyTracksData={group} colors={colors} fontFamily={fontFamily}/>,
        Overview: <Overview overViewData={group} colors={colors} fontFamily={fontFamily} />,
        Partner: <Partners partnersData={group} colors={colors} fontFamily={fontFamily} />,
        DiscussionPoints: <KeyDiscussionPoints discussionData={group} colors={colors} fontFamily={fontFamily}/>,
        WhyParticipate: <Participate participate={group} colors={colors} fontFamily={fontFamily}/>,
        Agenda: <EventSchedule eventData={group} colors={colors} fontFamily={fontFamily} />,
        FAQ: <FAQ faq={group} colors={colors} fontFamily={fontFamily}/>,
        Speaker: <Speakers speakersData={group} colors={colors} fontFamily={fontFamily}/>,
        Registration: <Registration registerData={group} colors={colors} fontFamily={fontFamily} />,
        PreviousEvent: <PreviousEvent events={group} colors={colors} fontFamily={fontFamily}/>,
        EventGallery: <EventGallery gallery={group} colors={colors} fontFamily={fontFamily}/>,
        ContactUs: <Contact contactData={group} colors={colors} fontFamily={fontFamily}/>,
        Awards: <Awards awardsData={group} colors={colors} fontFamily={fontFamily} />,
        Venue: (
            <Venue
                venueData={group}
                colors={colors}
                fontFamily={fontFamily}
                // eventsData={eventsData}
            />
        ),
        Miscellaneous: <Miscellaneous miscellaneous={group} colors={colors} fontFamily={fontFamily}/>,
    };

    return componentsMap[group.type] || <h1>Wrong Event Type found...</h1>;
};

export default EventTemplate2;