'use client';

import type { JSX } from 'react';
import React from 'react';
import EventTemplate1 from './Template/Template1';
import EventTemplate2 from './Template/Template2';
import EventTemplate3 from './Template/Template3';
import EventTemplate4 from './Template/Template4';
import EventTemplate5 from './Template/Template5';
import EventTemplate6 from './Template/Template6';
import EventTemplate7 from './Template/Template7';
import EventTemplate8 from './Template/Template8';
import EventTemplate9 from './Template/Template9';
import EventTemplate10 from './Template/Template10';
import EventTemplate11 from './Template/Template11';
import EventTemplate12 from './Template/Template12';
import EventTemplate13 from './Template/Template13';
import EventTemplate14 from './Template/Template14';
import  Eventtemplate15  from './Template/Template15';



const templates: { [key: number]: React.FC<{ event: any }> } = {
    1: EventTemplate1,
    2: EventTemplate2,
    3: EventTemplate3,
    4: EventTemplate4,
    5: EventTemplate5,
    6: EventTemplate6,
    7: EventTemplate7,
    8: EventTemplate8,
    9: EventTemplate9,
    10: EventTemplate10,
    11: EventTemplate11,
    12: EventTemplate12,
    13: EventTemplate13,
    14: EventTemplate14,
    15: Eventtemplate15,
};

interface EventProps {
    templateNo: number;
}

interface EventOneUpPageComponentProps {
    event: EventProps;
}

const EventOneUpPageComponent: React.FC<EventOneUpPageComponentProps> = ({ event }) => {
    if (!event) return <h1 className="text-center text-red-500 mt-10">Event not found.</h1>;

    const templateKey = Number(event.templateNo);
    const Template = templates[templateKey];

    return (
        <>
            {Template ? (
                <Template event={event} />
            ) : (
                <h1 className="text-center text-red-500 mt-10">
                    Template not found. templateNo = <strong>{String(event.templateNo)}</strong> (parsed as {templateKey})
                </h1>
            )}
        </>
    );
};

export default EventOneUpPageComponent;
