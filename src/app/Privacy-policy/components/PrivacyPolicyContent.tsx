import React from 'react'
import Link from 'next/link'

interface PolicySection {
    id: number
    title: string
    content?: string
    subSections?: {
        title: string
        items: string[]
    }[]
    items?: string[]
    note?: {
        text: string
        link?: {
            text: string
            href: string
        }
    }
}

const policySections: PolicySection[] = [
    {
        id: 1,
        title: 'Information We Collect',
        subSections: [
            {
                title: 'a. Information You Provide Directly',
                items: [
                    'Name, email address, phone number, organisation, job title',
                    'Event registrations, newsletter subscriptions, or contact forms',
                    'Information provided during webinars, workshops, and training programs'
                ]
            },
            {
                title: 'b. Automatically Collected Information',
                items: [
                    'IP address, browser type, device type, and operating system',
                    'Pages visited, time spent, click behavior',
                    'Cookies and similar tracking technologies'
                ]
            }
        ]
    },
    {
        id: 2,
        title: 'How We Use Your Information',
        items: [
            'Register you for events, programs, or newsletters',
            'Respond to inquiries and provide support',
            'Improve our website and user experience',
            'Send important updates, event invites, and promotional content (you can opt out anytime)',
            'Analyse audience engagement and platform performance'
        ]
    },
    {
        id: 3,
        title: 'Sharing Your Information',
        content: 'We do not sell your personal data. However, we may share information with trusted partners who help us operate our platform, conduct events, or deliver services — under strict confidentiality agreements. We may also disclose data if required by law.'
    },
    {
        id: 4,
        title: 'Cookies & Tracking',
        content: 'We use cookies to enhance your browsing experience, personalise content, and analyse site traffic. You may manage or disable cookies through your browser settings, though some site features may not function optimally without them.'
    },
    {
        id: 5,
        title: 'Data Security',
        content: 'We implement reasonable security measures to protect your personal information from unauthorised access, misuse, or disclosure. While no digital platform is completely secure, we continuously work to safeguard your data.'
    },
    {
        id: 6,
        title: 'Your Rights',
        items: [
            'Access, update, or delete your personal information',
            'Withdraw consent for communications or data usage',
            'Request a copy of your data stored with us'
        ],
        note: {
            text: 'To exercise any of these rights, contact us at',
            link: {
                text: 'contact@vohnetwork.com',
                href: 'mailto:contact@vohnetwork.com'
            }
        }
    },
    {
        id: 7,
        title: 'Third-Party Links',
        content: 'Our platform may contain links to third-party sites. VOH is not responsible for the privacy practices or content of these external sites. We encourage users to review their respective privacy policies.'
    },
    {
        id: 8,
        title: "Children's Privacy",
        content: 'Our services are not directed at children under the age of 16. We do not knowingly collect personal information from minors. If you believe we have unintentionally gathered such information, please contact us for prompt removal.'
    },
    {
        id: 9,
        title: 'Policy Updates',
        content: 'We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date. Continued use of our services after changes constitutes acceptance of the revised policy.'
    }
]

const PrivacyPolicyContent = () => {
    return (
        <section className="bg-[#E8F4F5]">
            <div className="bg-white rounded-t-[20px] md:rounded-t-[40px] lg:rounded-t-[40px] pt-8 md:pt-12 lg:pt-16 pb-10 md:pb-14 lg:pb-16">
                <div className="max-w-5xl mx-auto px-4 md:px-8 lg:px-12">
                    {/* Intro Text */}
                    <div className="text-center mb-8 md:mb-12">
                        <p
                            className="text-sm md:text-base text-[#5D5D5D] leading-normal"
                            style={{ fontFamily: "var(--font-poppins)" }}
                        >
                            VOH Network is committed to protecting your privacy. This Privacy Policy outlines how we collect, use, store, and protect your personal information when you interact with our website, platforms, events, and services.
                        </p>
                        <p
                            className="text-sm md:text-base text-[#5D5D5D] leading-relaxed mt-4"
                            style={{ fontFamily: "var(--font-poppins)" }}
                        >
                            By using our website or engaging with any of our services, you agree to the terms outlined in this Privacy Policy.
                        </p>
                    </div>

                    {/* Policy Sections */}
                    <div className="space-y-4 md:space-y-6">
                        {policySections.map((section) => (
                            <div key={section.id}>
                                {/* Section Title with Border */}
                                <div className="inline-block border-2 border-[#03A8BF] rounded-none px-4 py-2 mb-4 md:mb-4">
                                    <h2
                                        className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]"
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        {section.id}. {section.title}
                                    </h2>
                                </div>

                                {/* Section Content */}
                                <div className="pl-2 md:pl-4">
                                    {/* Simple Content */}
                                    {section.content && (
                                        <p
                                            className="text-sm md:text-base text-[#5D5D5D] leading-relaxed"
                                            style={{ fontFamily: "var(--font-poppins)" }}
                                        >
                                            {section.content}
                                        </p>
                                    )}

                                    {/* Sub Sections */}
                                    {section.subSections && (
                                        <div className="space-y-6">
                                            {section.subSections.map((subSection, idx) => (
                                                <div key={idx}>
                                                    <h3
                                                        className="text-base md:text-lg font-bold text-[#363030] mb-3"
                                                        style={{ fontFamily: "var(--font-poppins)" }}
                                                    >
                                                        {subSection.title}
                                                    </h3>
                                                    <ul className="space-y-2 pl-4">
                                                        {subSection.items.map((item, itemIdx) => (
                                                            <li
                                                                key={itemIdx}
                                                                className="text-sm md:text-base text-[#5D5D5D] leading-relaxed flex items-start gap-2"
                                                                style={{ fontFamily: "var(--font-poppins)" }}
                                                            >
                                                                <span className="text-[#03A8BF] text-base mt-0">•</span>
                                                                <span>{item}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Simple Items List */}
                                    {section.items && (
                                        <ul className="space-y-2 pl-4">
                                            {section.items.map((item, idx) => (
                                                <li
                                                    key={idx}
                                                    className="text-sm md:text-base text-[#4A4A4A] leading-relaxed flex items-start gap-2"
                                                    style={{ fontFamily: "var(--font-poppins)" }}
                                                >
                                                    <span className="text-[#03A8BF] mt-0">•</span>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {/* Note with Link */}
                                    {section.note && (
                                        <p
                                            className="text-sm md:text-base text-[#363030] font-medium mt-4"
                                            style={{ fontFamily: "var(--font-poppins)" }}
                                        >
                                            {section.note.text}{' '}
                                            {section.note.link && (
                                                <Link
                                                    href={section.note.link.href}
                                                    className="text-[#03A8BF] underline hover:text-[#028a9b] transition-colors"
                                                >
                                                    {section.note.link.text}
                                                </Link>
                                            )}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Contact Section */}
                    {/* <div className="mt-10 md:mt-14 pt-8 border-t border-gray-200">
                        <div className="inline-block border-2 border-[#03A8BF] rounded-lg px-4 py-2 mb-4 md:mb-6">
                            <h2
                                className="text-lg md:text-xl lg:text-2xl font-bold text-[#03A8BF]"
                                style={{ fontFamily: "var(--font-poppins)" }}
                            >
                                10. Contact Us
                            </h2>
                        </div>
                        <div className="pl-2 md:pl-4">
                            <p
                                className="text-sm md:text-base text-[#5D5D5D] leading-relaxed"
                                style={{ fontFamily: "var(--font-poppins)" }}
                            >
                                If you have any questions or concerns about this Privacy Policy or how your data is handled, please reach out to us at{' '}
                                <Link
                                    href="mailto:contact@vohnetwork.com"
                                    className="text-[#03A8BF] underline hover:text-[#028a9b] transition-colors"
                                >
                                    contact@vohnetwork.com
                                </Link>
                            </p>
                        </div>
                    </div> */}
                </div>
            </div>
        </section>
    )
}

export default PrivacyPolicyContent