import React from 'react'

const AIEditorialPolicyContent = () => {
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
                            vohnetwork.com is committed to providing accurate, reliable, and transparent news and information. As part of our editorial workflow, we may use AI-assisted tools to support research, drafting, or content organization. This policy explains how AI tools are used and the safeguards in place to maintain editorial quality and accountability.
                        </p>
                    </div>

                    {/* Policy Sections */}
                    <div className="space-y-6 md:space-y-8">

                        {/* Section 1 - Scope */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    1. Scope
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    This policy applies to all content published on vohnetwork.com, including news articles, feature stories, and informational content produced for digital audiences.
                                </p>
                            </div>
                        </div>

                        {/* Section 2 - Use of AI Tools */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    2. Use of AI Tools
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed mb-3" style={{ fontFamily: "var(--font-poppins)" }}>
                                    AI-assisted or automated tools may be used to:
                                </p>
                                <ul className="space-y-2 pl-2 mb-4">
                                    {[
                                        'Support research and information gathering',
                                        'Generate initial drafts or summaries',
                                        'Assist with editing, formatting, or language refinement',
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm md:text-base text-[#4A4A4A] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                            <span className="text-[#03A8BF] shrink-0">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    AI tools do not replace human editorial judgment. All content is reviewed and finalized by human editors before publication.
                                </p>
                            </div>
                        </div>

                        {/* Section 3 - Editorial Oversight */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    3. Editorial Oversight
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <ul className="space-y-2 pl-2">
                                    {[
                                        "Every article undergoes thorough human review to ensure accuracy, clarity, relevance, and compliance with vohnetwork.com's editorial standards.",
                                        'Editors are responsible for verifying facts, adjusting language, and making final publication decisions.',
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm md:text-base text-[#4A4A4A] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                            <span className="text-[#03A8BF] shrink-0">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Section 4 - Transparency and Disclosure */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    4. Transparency and Disclosure
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    We have published our AI Editorial Policy across the site and continually refine our editorial practices to ensure readers are informed.
                                </p>
                            </div>
                        </div>

                        {/* Section 5 - Quality Assurance and Accuracy */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    5. Quality Assurance and Accuracy
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <ul className="space-y-2 pl-2">
                                    {[
                                        'Editors verify all information, sources, and claims regardless of AI assistance.',
                                        'AI-generated content is never published without human review.',
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm md:text-base text-[#4A4A4A] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                            <span className="text-[#03A8BF] shrink-0">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Section 6 - Continuous Improvement */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    6. Continuous Improvement
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <ul className="space-y-2 pl-2">
                                    {[
                                        'vohnetwork.com monitors the evolving landscape of AI-assisted publishing and updates editorial policies accordingly.',
                                        'Feedback from readers, independent reviewers, and media watchdogs is taken into account to improve transparency and accountability.',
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
                </div>
            </div>
        </section>
    )
}

export default AIEditorialPolicyContent