'use client';

import React from 'react';

const OurMission: React.FC = () => {
    return (
        <section
            className="w-full py-8 sm:py-10 md:py-14 px-4 sm:px-6 lg:px-8 bg-[#EAF9FB]"
            style={{ fontFamily: 'var(--font-poppins)' }}
        >
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-[#1CB3C2] mb-4 sm:mb-6">
                    Our Mission
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-[#5C5C5C] font-medium leading-relaxed">
                    To serve as a catalyst for sustainable advancement in healthcare by uniting diverse voices
                    across the ecosystem—mobilising ideas, fostering innovation, and facilitating strategic
                    collaboration among corporations, institutions, and individuals. Our mission is to bridge
                    gaps, empower dialogue, and build an inclusive, future-ready healthcare landscape that
                    drives collective progress and global well-being.
                </p>
            </div>
        </section>
    );
};

export default OurMission;
