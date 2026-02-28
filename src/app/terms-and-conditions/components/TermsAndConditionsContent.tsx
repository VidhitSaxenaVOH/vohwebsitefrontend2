import React from 'react'
import Link from 'next/link'

const TermsAndConditionsContent = () => {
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
                            Welcome to VOH Network. By accessing or using our website, digital platforms, or participating in our events, media offerings, or training programs, you agree to comply with and be bound by the following Terms and Conditions. Please read them carefully.
                        </p>
                    </div>

                    {/* Policy Sections */}
                    <div className="space-y-6 md:space-y-8">

                        {/* Section 1 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    1. Acceptance of Terms
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    By using this website or any services offered by VOH Network, you acknowledge that you have read, understood, and agreed to be bound by these Terms & Conditions, our Privacy Policy, and any other guidelines applicable to our services. If you do not agree, please discontinue use of our services.
                                </p>
                            </div>
                        </div>

                        {/* Section 2 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    2. Use of Content
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4 space-y-2">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    All content on this site—including text, graphics, images, videos, audio, and other materials—is the property of VOH Network or its partners and is protected by intellectual property laws.
                                </p>
                                <ul className="space-y-2 pl-2 mt-2">
                                    {[
                                        'You may not reproduce, distribute, modify, republish, or create derivative works from our content without written permission from VOH.',
                                        'You may share VOH content on personal or social channels, provided appropriate credit is given and content is not modified or used for commercial purposes without authorisation.',
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm md:text-base text-[#4A4A4A] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                            <span className="text-[#03A8BF] shrink-0">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Section 3 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    3. Intellectual Property Clarification
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <ul className="space-y-2 pl-2">
                                    {[
                                        'All content on VOH Network is intended for personal, non-commercial use.',
                                        'Automated scraping, bulk downloading, data mining, or the use of bots or software tools to extract content is not permitted.',
                                        'All trademarks, brand elements, and proprietary materials remain the exclusive property of VOH Network.',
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
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    4. User Conduct
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed mb-3" style={{ fontFamily: "var(--font-poppins)" }}>
                                    By using our platform, you agree:
                                </p>
                                <ul className="space-y-2 pl-2">
                                    {[
                                        'Not to engage in any unlawful, harmful, or abusive behaviour.',
                                        'Not to upload or share any material that is defamatory, obscene, or infringes on any third-party rights.',
                                        'To provide accurate information when registering for events or communications.',
                                        'To follow VOH moderators, event guidelines, and community rules.',
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm md:text-base text-[#4A4A4A] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                            <span className="text-[#03A8BF] shrink-0">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Section 5 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    5. Third-Party Links
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    VOH Network may contain links to third-party websites and services. We do not endorse or control these external sites and are not responsible for their content, privacy practices, or policies. Use of such links is at your own discretion and risk.
                                </p>
                            </div>
                        </div>

                        {/* Section 6 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    6. Event Participation & Recordings
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4 space-y-2">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    By attending any VOH-hosted event—online or offline—you consent to being photographed, recorded, or included in event coverage. These materials may be used for educational, promotional, or editorial purposes.
                                </p>
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    If you wish to avoid being recorded, please notify the VOH team in advance or refrain from attending such events.
                                </p>
                            </div>
                        </div>

                        {/* Section 7 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    7. Medical Disclaimer
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <ul className="space-y-2 pl-2">
                                    {[
                                        'Content provided by VOH Network is intended for general informational and educational purposes only.',
                                        'It should not be considered medical advice, diagnosis, treatment guidance, or a substitute for consultation with qualified healthcare professionals.',
                                        'Users should always seek professional medical advice for personal health concerns.',
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm md:text-base text-[#4A4A4A] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                            <span className="text-[#03A8BF] shrink-0">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Section 8 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    8. Content Accuracy Disclaimer
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4 space-y-2">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    VOH Network aims to publish reliable and well-sourced information. However, healthcare knowledge evolves, and some content may be updated or refined over time.
                                </p>
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    Users are encouraged to verify information and consult appropriate professionals when making decisions.
                                </p>
                            </div>
                        </div>

                        {/* Section 9 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    9. Limitation of Liability
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed mb-3" style={{ fontFamily: "var(--font-poppins)" }}>
                                    VOH Network makes no guarantees regarding the accuracy, completeness, or suitability of content on this platform. We are not liable for any direct, indirect, incidental, or consequential damages arising from:
                                </p>
                                <ul className="space-y-2 pl-2 mb-3">
                                    {[
                                        'Use of our website or services.',
                                        'Reliance on information provided.',
                                        'Inability to access the site.',
                                        'Errors or omissions in content.',
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm md:text-base text-[#4A4A4A] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                            <span className="text-[#03A8BF] shrink-0">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    Use of our platform is at your own discretion.
                                </p>
                            </div>
                        </div>

                        {/* Section 10 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    10. Changes to Terms
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    VOH Network may update or modify these Terms & Conditions without prior notice. Continued use of our website or services indicates acceptance of the revised Terms.
                                </p>
                            </div>
                        </div>

                        {/* Section 11 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    11. Termination of Access
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed mb-3" style={{ fontFamily: "var(--font-poppins)" }}>
                                    VOH Network may suspend, restrict, or terminate user access if:
                                </p>
                                <ul className="space-y-2 pl-2 mb-3">
                                    {[
                                        'Terms & Conditions are violated.',
                                        'Platform misuse occurs.',
                                        'Harmful, illegal, or disruptive activity is detected.',
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm md:text-base text-[#4A4A4A] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                            <span className="text-[#03A8BF] shrink-0">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    Users may discontinue using the platform at any time.
                                </p>
                            </div>
                        </div>

                        {/* Section 12 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    12. Governing Law
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    These Terms are governed by and interpreted in accordance with the laws of India. Any disputes arising from these Terms shall fall under the exclusive jurisdiction of the courts in Delhi.
                                </p>
                            </div>
                        </div>

                        {/* Section 13 */}
                        <div>
                            <div className="inline-block border-2 border-[#03A8BF] px-4 py-2 mb-4">
                                <h2 className="text-base md:text-lg lg:text-xl font-bold text-[#03A8BF]" style={{ fontFamily: "var(--font-poppins)" }}>
                                    13. Contact Us
                                </h2>
                            </div>
                            <div className="pl-2 md:pl-4">
                                <p className="text-sm md:text-base text-[#5D5D5D] leading-relaxed" style={{ fontFamily: "var(--font-poppins)" }}>
                                    For any questions or concerns regarding these Terms & Conditions, please contact:{' '}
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

export default TermsAndConditionsContent