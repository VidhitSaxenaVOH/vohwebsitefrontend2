import React from 'react';
import CustomEditor from '@/components/events/CkEditor_5';

const Overview = ({ overViewData }) => {
    return (
        <>
            <section
                id="overview"
                className=" flex flex-row items-center justify-center  box-border max-w-full text-17xl font-noto-sans lg:box-border  "
            >
                <div className="w-full flex flex-col items-center justify-center max-w-full">
                    <div className="self-stretch flex flex-col items-center justify-center pt-0 px-0 pb-[11px] box-border max-w-full ">
                        <div className="w-full mx-auto lg:w-[100%] md:w-[100%] sm:w-[100%] ">
                            <div
                                className="self-stretch rounded-md box-border flex flex-col items-center justify-center lg:px-5 py-5  max-w-full text-base  lg:mt-4"
                                // style={{ borderColor: `${colors.primaryColor}` }}
                            >
                                <div className="w-full relative inline-block shrink-0 max-w-full z-[1] text-center overflow-auto">
                                    <CustomEditor value={overViewData.description} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};
export default Overview;
