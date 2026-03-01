import React from 'react';
// import RichTextEditor from '@/components/ReUsables/RichTextEditor';

const KeyTracks = ({ keyTracksData, colors }) => {
    const items = keyTracksData.data;
    return (
        <>
            <section
                className="mb-8 self-stretch  overflow-hidden flex flex-col items-center justify-start pt-[38px] px-5 pb-[50px] box-border gap-[51px] max-w-full text-left text-17xl text-white font-poppins mq750:gap-[25px] w-full"
                style={{
                    background: `linear-gradient(90deg, ${colors.primaryColor},  ${colors.secondaryColor})`,
                }}
            >
                <div className="w-[1500px] flex flex-row items-center justify-center py-0 pr-1 pl-0 box-border max-w-full">
                    <h2
                        className="m-0 relative text-inherit uppercase font-semibold font-inherit text-4xl text-center"
                        dangerouslySetInnerHTML={{ __html: keyTracksData.groupHeading }}
                    />
                </div>

                <div class="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-10">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            class="relative bg-white rounded-lg shadow-lg p-4 flex items-center justify-center h-full w-[160px]"
                        >
                            <div
                                class="absolute -top-0 -right-0 bg-red-600 text-white text-2xl rounded-md px-2 py-1 flex items-center justify-center font-bold"
                                dangerouslySetInnerHTML={{ __html: item.number }}
                            />
                            <span
                                class="text-center font-medium text-2xl text-black mt-10"
                                dangerouslySetInnerHTML={{ __html: item.notes }}
                            />
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
};

export default KeyTracks;
