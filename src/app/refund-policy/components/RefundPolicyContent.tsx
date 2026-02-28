import React from 'react'
import Link from 'next/link'

const RefundPolicyContent = () => {
    return (
        <section className="bg-[#E8F4F5]">
            <div className="bg-white rounded-t-[20px] md:rounded-t-[40px] lg:rounded-t-[40px] pt-8 md:pt-12 lg:pt-16 pb-10 md:pb-14 lg:pb-16">
                <div className="max-w-5xl mx-auto px-4 md:px-8 lg:px-12">

                    {/* Intro Text */}
                    <div className="text-center mb-8 md:mb-12">
                        <p
                            className="text-sm md:text-base text-[#5D5D5D] leading-relaxed"
                            style={{ fontFamily: "var(--font-poppins)" }}
                        >
                            VOH Network strives to offer meaningful and high-quality experiences through our events, training programs, and other services. We understand that plans may change, and this policy outlines the terms under which refunds and cancellations are handled.
                        </p>
                    </div>

                    {/* Policy Sections */}
                    <div className="space-y-6 md:space-y-8">

                        {/* Section 1 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2
                                    className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    1. Event Registration (Digital or Offline)
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4 space-y-5">

                                {/* 1a */}
                                <div>
                                    <h3
                                        className="text-sm md:text-base font-bold text-[#363030] mb-2"
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        a. Cancellations by Attendees
                                    </h3>
                                    <ul className="space-y-2 pl-2">
                                        {[
                                            '3 or more days before the event: Full refund, minus any processing fees.',
                                            'Within 3 days of the event: No refunds. However, you may request a transfer of registration to another person by notifying us at least 48 hours before the event.',
                                            'No-shows: No refund will be issued.',
                                        ].map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-2 text-sm md:text-base text-[#4A4A4A] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                                <span className="text-[#03A8BF] shrink-0">•</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* 1b */}
                                <div>
                                    <h3
                                        className="text-sm md:text-base font-bold text-[#363030] mb-2"
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        b. Cancellations by VOH Network
                                    </h3>
                                    <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed mb-2" style={{ fontFamily: "var(--font-poppins)" }}>
                                        In the rare event that VOH cancels or postpones an event, registrants will be:
                                    </p>
                                    <ul className="space-y-2 pl-2">
                                        {[
                                            'Offered a full refund, or',
                                            'Given the option to apply the fee to a rescheduled date or a future VOH event/program.',
                                        ].map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-2 text-sm md:text-base text-[#4A4A4A] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                                <span className="text-[#03A8BF] shrink-0">•</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Section 2 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2
                                    className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    2. Training Programs & Workshops
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4 space-y-5">

                                {/* 2a */}
                                <div>
                                    <h3
                                        className="text-sm md:text-base font-bold text-[#363030] mb-2"
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        a. Participant Cancellations
                                    </h3>
                                    <ul className="space-y-2 pl-2">
                                        {[
                                            '60+ days before start date: Full refund minus any admin or platform fees.',
                                            '30–59 days before start date: 50% refund.',
                                            'Less than 30 days: No refund.',
                                        ].map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-2 text-sm md:text-base text-[#4A4A4A] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                                <span className="text-[#03A8BF] shrink-0">•</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* 2b */}
                                <div>
                                    <h3
                                        className="text-sm md:text-base font-bold text-[#363030] mb-2"
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        b. Program Withdrawal After Start
                                    </h3>
                                    <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                        Once a training program has commenced, no refunds will be issued.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Section 3 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2
                                    className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    3. Media Services & Custom Engagements
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <ul className="space-y-2 pl-2">
                                    {[
                                        'All payments are non-refundable once work has commenced or deliverables have been initiated.',
                                        "If a campaign or deliverable is delayed due to the client's inaction, VOH will not be liable for refunds.",
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm md:text-base text-[#4A4A4A] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                            <span className="text-[#03A8BF] shrink-0">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Section 4 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2
                                    className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    4. Refund Request Process
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed mb-3" style={{ fontFamily: "var(--font-poppins)" }}>
                                    To request a refund or cancellation, please email us at{' '}
                                    <Link href="mailto:contact@vohnetwork.com" className="text-[#03A8BF] underline hover:text-[#028a9b] transition-colors">
                                        contact@vohnetwork.com
                                    </Link>{' '}
                                    with:
                                </p>
                                <ul className="space-y-2 pl-2 mb-4">
                                    {[
                                        'Your full name',
                                        'Event/program name',
                                        'Transaction/registration ID',
                                        'Reason for cancellation',
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm md:text-base text-[#4A4A4A] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                            <span className="text-[#03A8BF] shrink-0">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    Refunds, where applicable, will be processed within 7–10 business days of approval and returned via the original method of payment or as decided mutually.
                                </p>
                            </div>
                        </div>

                        {/* Section 5 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2
                                    className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    5. Force Majeure
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    VOH Network shall not be held liable for any cancellations or rescheduling caused by events beyond our control, including but not limited to natural disasters, government regulations, pandemic restrictions, or technical failures. In such cases, alternate arrangements or credits may be offered at our discretion.
                                </p>
                            </div>
                        </div>

                        {/* Section 6 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2
                                    className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]"
                                    style={{ fontFamily: "var(--font-poppins)" }}
                                >
                                    6. Contact Us
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    For questions regarding this policy or specific refund requests, please contact us at:{' '}
                                    <Link href="mailto:contact@vohnetwork.com" className="text-[#03A8BF] underline hover:text-[#028a9b] transition-colors">
                                        contact@vohnetwork.com
                                    </Link>
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default RefundPolicyContent