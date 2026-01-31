import React from 'react'

interface ThanksForVisitingProps {
    title?: string
}

const ThanksForVisiting: React.FC<ThanksForVisitingProps> = ({
    title = 'THANKS FOR VISITING US'
}) => {
    return (
        <section className="bg-[#EBF2F3]">
            <div className='py-8 md:py-10 lg:py-12 overflow-hidden bg-white rounded-b-[20px] sm:rounded-b-[40px]'>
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
            </div>
        </section>
    )
}

export default ThanksForVisiting