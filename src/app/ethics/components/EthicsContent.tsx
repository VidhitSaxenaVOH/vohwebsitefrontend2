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
        suffix?: string
    }
    extraContent?: React.ReactNode
}

const policySections: PolicySection[] = [
    {
        id: 1,
        title: 'Editorial Independence',
        items: [
            'Autonomy: Editorial decisions are made free from the influence of advertisers, sponsors, investors, or external entities.',
            'Transparency: Potential conflicts of interest are disclosed. Content is reviewed with fairness, factual grounding, and independence.',
        ],
    },
    {
        id: 2,
        title: 'Content Standards',
        items: [
            'Accuracy: All content is fact-checked using government sources, journals, data, and subject experts.',
            'Objectivity: We reflect multiple viewpoints, avoiding undue bias.',
            'Clarity & Accessibility: Content is informative, simple, and technically accurate.',
            'Relevance: Coverage includes healthcare policy, innovation, technology, public health, startups, wellness, and more.',
        ],
    },
    {
        id: 3,
        title: 'Fact-Checking & Verification',
        items: [
            'Double Sourcing: Unverified claims are confirmed using at least two sources or official documents.',
            "Expert Review: Clinical content is reviewed by professionals where necessary. External expert insights reflect the perspectives of the respective contributors, while VOH's in-house editorials and analyses represent the collective work of our editorial team.",
            'Corrections: We commit to timely, transparent corrections if needed.',
        ],
    },
    {
        id: 4,
        title: 'Contributor & Staff Guidelines',
        items: [
            'Eligibility: Contributors must have expertise or insights in healthcare or related fields.',
            'Originality: All content must be original. Plagiarism is strictly prohibited.',
            'Disclosure: Conflicts of interest must be declared.',
            'Editorial Review: Every piece undergoes a rigorous editorial process.',
        ],
    },
    {
        id: 5,
        title: 'Sponsored & Native Content',
        items: [
            'Clear Labeling: Sponsored posts are clearly marked and distinct from editorial content.',
            "Editorial Oversight: All content, including sponsored, must meet our standards. Partner content (including product features or awareness collaborations) is always clearly identified and does not influence VOH's independent editorial decisions.",
        ],
    },
    {
        id: 6,
        title: 'User-Generated Content (if any)',
        items: [
            'Moderation: Comments and forums are moderated to prevent abuse or misinformation.',
            'Guidelines: Users must maintain respectful and factual discourse per VOH community guidelines.',
        ],
    },
    {
        id: 7,
        title: 'Ethical Standards',
        items: [
            'Confidentiality: We protect sources and individual privacy.',
            'Non-Discrimination: Content must not promote bias or stereotypes.',
            'Accountability: Our team adheres to the highest standards of professionalism.',
            'No Insider Gains: Staff may not use unpublished info for personal or financial gain.',
        ],
    },
    {
        id: 8,
        title: 'Medical Disclaimer',
        content:
            'The healthcare information included in VOH editorial and expert-led content is intended for general informational purposes and not as a substitute for professional medical advice, diagnosis, or treatment. Readers and users should consult qualified healthcare professionals for personal health questions. VOH does not provide clinical recommendations and does not endorse specific products or therapies unless clearly labelled as partner content.',
    },
    {
        id: 9,
        title: 'Grievance Redressal',
        content:
            'We take feedback seriously. If you identify factual or ethical concerns in our reporting, contact our editorial team. Valid concerns will be promptly reviewed and addressed.',
        subSections: [
            {
                title: 'Grievance Officer:',
                items: [
                    'Email: contact@vohnetwork.com',
                    'Phone: +91-9599193575',
                    'Address: 104, First Floor, Tower B, Unitech Business Zone, Sector 50, Gurgaon– 122102, India',
                ],
            },
        ],
    },
    {
        id: 10,
        title: 'Disclaimer & Investor Transparency',
        content:
            'Where applicable, we disclose any business or financial relationships VOH Network or Bestworld Healthnext LLP has with entities in our reporting. Editorial independence is always preserved.',
    },
]

const EditorialPolicyContent = () => {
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
                            This policy applies to all editorial staff, freelancers, content creators, and agencies working with VOH Network.
                        </p>
                    </div>

                    {/* Policy Sections */}
                    <div className="space-y-6 md:space-y-8">
                        {policySections.map((section) => (
                            <div key={section.id}>
                                {/* Section Title */}
                                <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                    <h2
                                        className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]"
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        {section.id}. {section.title}
                                    </h2>
                                </div>

                                {/* Content */}
                                <div className="pl-2 md:pl-4">

                                    {/* Simple paragraph */}
                                    {section.content && (
                                        <p
                                            className="text-sm md:text-base text-[#5D5D5D] leading-relaxed mb-4"
                                            style={{ fontFamily: "var(--font-poppins)" }}
                                        >
                                            {section.content}
                                        </p>
                                    )}

                                    {/* Simple bullet items */}
                                    {section.items && (
                                        <ul className="space-y-2 pl-2">
                                            {section.items.map((item, idx) => (
                                                <li
                                                    key={idx}
                                                    className="text-sm md:text-base text-[#4A4A4A] leading-relaxed flex items-start gap-2"
                                                    style={{ fontFamily: "var(--font-poppins)" }}
                                                >
                                                    <span className="text-[#03A8BF] mt-0 shrink-0">•</span>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {/* Sub-sections */}
                                    {section.subSections && (
                                        <div className="space-y-4 mt-2">
                                            {section.subSections.map((sub, idx) => (
                                                <div key={idx}>
                                                    <h3
                                                        className="text-sm md:text-base font-bold text-[#363030] mb-2"
                                                        style={{ fontFamily: "var(--font-poppins)" }}
                                                    >
                                                        {sub.title}
                                                    </h3>
                                                    <ul className="space-y-2 pl-2">
                                                        {sub.items.map((item, itemIdx) => (
                                                            <li
                                                                key={itemIdx}
                                                                className="text-sm md:text-base text-[#5D5D5D] leading-relaxed flex items-start gap-2"
                                                                style={{ fontFamily: "var(--font-poppins)" }}
                                                            >
                                                                <span className="text-[#03A8BF] shrink-0">•</span>
                                                                <span>
                                                                    {/* Make email clickable */}
                                                                    {item.startsWith('Email:') ? (
                                                                        <>
                                                                            Email:{' '}
                                                                            <Link
                                                                                href="mailto:contact@vohnetwork.com"
                                                                                className="text-[#03A8BF] underline hover:text-[#028a9b] transition-colors"
                                                                            >
                                                                                contact@vohnetwork.com
                                                                            </Link>
                                                                        </>
                                                                    ) : (
                                                                        item
                                                                    )}
                                                                </span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Note with link */}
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
                                            {section.note.suffix && ` ${section.note.suffix}`}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    )
}

export default EditorialPolicyContent