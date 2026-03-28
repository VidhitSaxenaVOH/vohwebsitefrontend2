import Image from "next/image";

function Overview({ overViewData, colors, fontFamily }) {
    return (
        <section
            className="w-full py-8 sm:py-10 lg:py-12"
            style={{ backgroundColor: colors.sixthColor }}
        >
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">

                {/* Heading Section */}
                <div className="text-center mb-6 lg:mb-6">
                    <h2
                        className="
                            text-3xl
                            sm:text-3xl
                            md:text-4xl
                            lg:text-[50px]
                            font-bold
                            mb-3
                        "
                        style={{
                            fontFamily: "Alumni Sans SC",
                            color: colors.primaryColor,
                        }}
                        dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }}
                    />

                    {/* Divider */}
                    <div className="flex justify-center">
                        <Image
                            src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1770703752444%3A0.013417219728037999.png"
                            alt="Title Divider"
                            width={330}
                            height={12}
                            className="object-contain w-[200px] lg:w-[330px]"
                        />
                    </div>
                </div>

                {/* Content Section */}
                <div
                    className="
                        grid
                        grid-cols-1
                        lg:grid-cols-[30%_70%]
                        items-center
                        gap-8
                        lg:gap-4
                        max-w-6xl
                        mx-auto
                    "
                >
                    {/* Trophy Image */}
                    <div className="flex justify-center">
                        <Image
                            src={overViewData.data[0]?.image}
                            alt="Stroke Excellence Award Trophy"
                            width={800}
                            height={800}
                            priority
                            className="
                                w-[160px]
                                sm:w-[220px]
                                md:w-[260px]
                                lg:w-[300px]
                                object-contain
                            "
                        />
                    </div>

                    {/* Description */}
                    <div
                        className="
                            text-sm
                            sm:text-base
                            md:text-[17px]
                            lg:text-lg
                            leading-relaxed
                            max-w-3xl
                            mx-auto
                            lg:mx-auto
                            tracking-normal
                        "
                        style={{
                            fontFamily: fontFamily.font,
                            color: colors.secondaryColor,
                        }}
                        dangerouslySetInnerHTML={{
                            __html: overViewData.description,
                        }}
                    />
                </div>
            </div>
        </section>
    );
}

export default Overview;
