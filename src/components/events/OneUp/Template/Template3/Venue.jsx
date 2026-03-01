import React from 'react';
import RoomIcon from '@mui/icons-material/Room';

const Venue = ({ venueData, colors }) => {
    return (
        <div>
            <section className="flex flex-col items-center justify-center pt-0 pb-12 px-6 max-w-full text-left text-xl font-noto-sans">
                <div className="w-full max-w-6xl flex flex-col items-center justify-start gap-12 sm:gap-6">
                    <div className="w-full flex flex-row items-center justify-center py-0 px-6 max-w-full">
                        <div className="flex flex-row items-center justify-center gap-4 flex-wrap">
                            <h2
                                className="mt-1 uppercase font-semibold text-center text-4xl sm:text-3xl md:text-5xl"
                                dangerouslySetInnerHTML={{ __html: venueData.groupHeading }}
                            />
                        </div>
                    </div>

                    <div
                        className="w-full shadow-md"
                        style={{
                            background: `linear-gradient(90deg, ${colors.primaryColor},  ${colors.secondaryColor})`,
                        }}
                    >
                        <div className="flex flex-col items-end justify-start w-full h-96">
                            {/* {data.map((item) => ( */}
                            <iframe
                                key={venueData.position}
                                title="Google Map"
                                src={`https://maps.google.com/maps?q=${venueData.lat},${venueData.lng}&t=&z=9&ie=UTF8&iwloc=&output=embed`}
                                className="w-full h-full"
                                allowFullScreen
                            ></iframe>
                            {/* ))} */}
                        </div>
                        <div className="w-full flex flex-col items-center justify-start px-8 py-10 text-white mt-8">
                            {/* {data.map((item, index) => ( */}
                            <div
                                // key={index}
                                className="text-black flex flex-col items-start justify-start gap-10 w-full max-w-2xl"
                            >
                                <div className="flex items-center gap-4">
                                    <RoomIcon className="text-red-500" />
                                    <h2
                                        className="font-semibold text-xl sm:text-lg md:text-2xl"
                                        dangerouslySetInnerHTML={{ __html: venueData.heading }}
                                    />
                                </div>

                                <div className="flex flex-col items-start justify-start text-lg sm:text-base">
                                    <p dangerouslySetInnerHTML={{ __html: venueData.subHeading }} />
                                </div>
                            </div>
                            {/* ))} */}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Venue;
