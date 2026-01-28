import React from 'react'

interface ThanksForVisitingProps {
    title?: string
}

const ThanksForVisiting: React.FC<ThanksForVisitingProps> = ({
    title = 'THANKS FOR VISITING US'
}) => {
    return (
        <section className="bg-[#E8F4F5] py-10 md:py-14 lg:py-16 overflow-hidden">
            <div className="relative flex items-center justify-center">
                {/* Background shadow text - large, light colored */}
                <span
                    className="absolute text-2xl md:text-[60px] lg:text-[70px] xl:text-[70px] font-bold tracking-wider text-[#E1EAEB] uppercase select-none whitespace-nowrap"
                    aria-hidden="true"
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    {title}
                </span>

                {/* Main foreground text */}
                <h2
                    className="relative text-xl md:text-2xl lg:text-5xl xl:text-5xl font-bold text-[#BFCACC] uppercase tracking-wide"
                    style={{ fontFamily: "var(--font-poppins)" }}
                >
                    {title}
                </h2>
            </div>
        </section>
    )
}

export default ThanksForVisiting