import React from 'react'
import Link from 'next/link'

interface ContactUsSectionProps {
    title?: string
    description?: string
    email?: string
}

const ContactUsSection: React.FC<ContactUsSectionProps> = ({
    title = 'CONTACT US',
    description = 'For questions, concerns, or requests related to this Privacy Policy,',
    email = 'contact@vohnetwork.com'
}) => {
    return (
        <section className="bg-[#EAF2F3]">
            <div className="bg-white rounded-b-[20px] md:rounded-b-[40px] lg:rounded-b-[40px] py-2 md:py-3 lg:py-4 px-4 md:px-8">
                <div className="max-w-3xl mx-auto text-center">
                    {/* Title */}
                    <h2
                        className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#02AABB] uppercase tracking-wide"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        {title}
                    </h2>

                    {/* Description */}
                    <p
                        className="text-sm md:text-base text-[#5D5D5D] mt-4 md:mt-5 leading-relaxed"
                        style={{ fontFamily: "var(--font-poppins)" }}
                    >
                        {description}
                        <br />
                        <span className="font-medium">please contact:</span>
                    </p>

                    {/* Email Link */}
                    <div className="mt-2 md:mt-4">
                        <Link
                            href={`mailto:${email}`}
                            className="inline-flex items-center gap-2 text-[#03A8BF] hover:text-[#028a9b] transition-colors"
                        >
                            {/* Email Icon */}
                            <svg
                                className="w-4 h-4 md:w-5 md:h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                />
                            </svg>
                            <span
                                className="text-sm md:text-base font-medium"
                                style={{ fontFamily: "var(--font-poppins)" }}
                            >
                                Email: {email}
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactUsSection