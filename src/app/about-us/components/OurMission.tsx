// 'use client';

// import React from 'react';

// interface OurMissionProps {
//     title?: string;
//     description?: string;
//     titleColor?: string;
//     showUnderline?: boolean;
// }

// const OurMission: React.FC<OurMissionProps> = ({
//     title = 'Our Mission',
//     description = 'To serve as a catalyst for sustainable advancement in healthcare by uniting diverse voices across the ecosystem—mobilising ideas, fostering innovation, and facilitating strategic collaboration among corporations, institutions, and individuals. Our mission is to bridge gaps, empower dialogue, and build an inclusive, future-ready healthcare landscape that drives collective progress and global well-being.',
//     titleColor = '#1CB3C2',
//     showUnderline = true,
// }) => {
//     return (
//         <section className="w-full py-8 sm:py-10 md:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-white" style={{ fontFamily: "var(--font-poppins)" }}
// >
//             <div className="max-w-7xl mx-auto">
//                 {/* Title */}
//                 <div className="text-center mb-4 sm:mb-5 md:mb-6">
//                     <h2
//                         className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold inline-block"
//                         style={{ color: titleColor }}
//                     >
//                         {title}
//                     </h2>
                    
//                 </div>

//                 {/* Description */}
//                 <p className="text-sm sm:text-base md:text-base text-[#5C5C5C] font-medium text-center max-w-7xl mx-auto">
//                     {description}
//                 </p>
//             </div>
//         </section>
//     );
// };

// export default OurMission;



'use client';

import React from 'react';

interface SectionContent {
    title: string;
    description: string;
}

interface OurMissionVisionProps {
    mission?: SectionContent;
    vision?: SectionContent;
    titleColor?: string;
}

const OurMissionVision: React.FC<OurMissionVisionProps> = ({
    mission = {
        title: 'OUR MISSION',
        description: 'To strengthen healthcare dialogue and accelerate collaboration by enabling impactful communication, knowledge exchange, and community-driven initiatives that influence meaningful health outcomes.',
    },
    vision = {
        title: 'OUR VISION',
        description: 'To become the most trusted healthcare impact-communication platform — a place where ideas connect, voices strengthen, partnerships form, and collective progress leads to better care for every individual.',
    },
    titleColor = '#1CB3C2',
}) => {
    return (
        <section 
            className="w-full py-2 sm:py-4 md:py-6 lg:py-8 px-4 sm:px-6 lg:px-8 bg-white" 
            style={{ fontFamily: "var(--font-poppins)" }}
        >
            <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10 md:space-y-12">
                {/* Our Mission */}
                <div>
                    {/* Title */}
                    <div className="text-center mb-3 sm:mb-4">
                        <h2
                            className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold tracking-wide"
                            style={{ color: titleColor }}
                        >
                            {mission.title}
                        </h2>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm md:text-base text-[#5C5C5C] font-medium text-center leading-relaxed max-w-6xl mx-auto">
                        {mission.description}
                    </p>
                </div>

                {/* Our Vision */}
                <div>
                    {/* Title */}
                    <div className="text-center mb-3 sm:mb-4">
                        <h2
                            className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold tracking-wide"
                            style={{ color: titleColor }}
                        >
                            {vision.title}
                        </h2>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm md:text-base text-[#5C5C5C] font-medium text-center leading-relaxed max-w-6xl mx-auto">
                        {vision.description}
                    </p>
                </div>
            </div>
        </section>
    );
};

export default OurMissionVision;