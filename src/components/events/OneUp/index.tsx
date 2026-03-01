'use client';

// Step 1: Import the necessary components and types
import React from 'react'; // Import React, the base component for building user interfaces
import EventTemplate1 from './Template/Template1'; // Import the first event template component
import EventTemplate2 from './Template/Template2'; // Import the second event template component
import EventTemplate3 from './Template/Template3'; // Import the third event template component
import EventTemplate4 from './Template/Template4';

// Step 2: Define an object that maps template numbers to their corresponding component functions
const templates: { [key: number]: React.FC<{ event: any }> } = {
    1: EventTemplate1,
    2: EventTemplate2,
    3: EventTemplate3,
    4: EventTemplate4,
};

// Step 3: Define the type for the event props
interface EventProps {
    templateNo: number; // The number indicating the template to be used
    // Add other event properties here
}

// Step 4: Define the type for the EventOneUpPageComponent props
interface EventOneUpPageComponentProps {
    event: EventProps; // The event object containing the template number and other properties
}

// Step 5: Create the EventOneUpPageComponent function component
const EventOneUpPageComponent: React.FC<EventOneUpPageComponentProps> = ({ event }) => {
    // Step 6: Access the corresponding template component based on the template number in the event object
    const Template = templates[event.templateNo];

    // Step 7: Render the appropriate template component based on the template number
    return (
        <>
            {Template ? (
                <Template event={event} /> // Render the template component if it exists
            ) : (
                <h1>Invalid event type. Please provide a valid template number.</h1> // Render an error message if the template component does not exist
            )}
        </>
    );
};

// Step 8: Export the EventOneUpPageComponent component
export default EventOneUpPageComponent;
