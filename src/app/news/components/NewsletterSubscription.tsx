// 'use client'
// import React, { useState } from 'react';
// import { newsletterApi } from '@/services/api/newsletter.api';

// interface NewsletterSubscriptionProps {
//     onSubscribe?: (email: string) => void;
//     className?: string;
// }

// const NewsletterSubscription: React.FC<NewsletterSubscriptionProps> = ({
//     onSubscribe,
//     className = ''
// }) => {
//     const [email, setEmail] = useState('');
//     const [isSubmitting, setIsSubmitting] = useState(false);
//     const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

//     const handleSubmit = async (e: React.FormEvent) => {
//         e.preventDefault();
        
//         // Clear previous messages
//         setMessage(null);

//         // Basic validation
//         if (!email || !email.includes('@')) {
//             setMessage({ type: 'error', text: 'Please enter a valid email address' });
//             return;
//         }

//         setIsSubmitting(true);

//         try {
//             // Call API
//             const response = await newsletterApi.subscribe(email);
            
//             // Show success message
//             setMessage({ 
//                 type: 'success', 
//                 text: response.message || 'Successfully subscribed!' 
//             });

//             // Clear email field
//             setEmail('');

//             // Call custom onSubscribe if provided
//             if (onSubscribe) {
//                 await onSubscribe(email);
//             }

//             // Auto-hide success message after 5 seconds
//             setTimeout(() => {
//                 setMessage(null);
//             }, 5000);

//         } catch (error: any) {
            
//             // Show error message
//             setMessage({ 
//                 type: 'error', 
//                 text: error.message || 'Failed to subscribe. Please try again.' 
//             });

//             // Auto-hide error message after 5 seconds
//             setTimeout(() => {
//                 setMessage(null);
//             }, 5000);

//         } finally {
//             setIsSubmitting(false);
//         }
//     };

//     return (
//        <section className='bg-[#EBF2F3]'>
//          <div className={`w-full flex justify-center py-4 ${className} bg-[#FFFFFF] rounded-t-[20px] md:rounded-t-[40px]`}>
//             <div className="max-w-4xl w-full px-4" style={{ fontFamily: "var(--font-ibm)" }}>
//                 <div className="
//                     bg-linear-to-r from-[#C9E7E8] via-[#8AD2D8] to-[#2FA4D9]
//                     rounded-2xl shadow-md
//                     p-8 pb-4 pt-4
//                     flex flex-col items-center text-center
//                 ">
//                     {/* Top heading */}
//                     <h2 className="text-base md:text-lg text-gray-700 mb-2 font-bold">
//                         Join the community of <span className="font-bold">50k+ industry professionals</span>
//                     </h2>

//                     {/* Subscribe Section with Input */}
//                     <div className='flex flex-col md:flex-row items-center justify-center gap-6 w-full max-w-2xl'>
//                         {/* Subscribe to — Our Newsletter */}
//                         <div className="flex flex-col items-start justify-center">
//                             <span className="text-lg md:text-xl font-bold text-[#0B8AC6]">Subscribe to</span>
//                             <div className="flex items-center gap-2">
//                                 <div className="w-12 h-1 bg-[#0B8AC6]"></div>
//                                 <span className="text-lg md:text-xl font-bold text-[#0B8AC6]">Our Newsletter</span>
//                             </div>
//                         </div>

//                         {/* Email Input + Button */}
//                         <form
//                             onSubmit={handleSubmit}
//                             className="flex-1 w-full relative"
//                         >
//                             <div className="relative w-full">
//                                 <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10">
//                                     <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                         <path
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             strokeWidth={2}
//                                             d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
//                                         />
//                                     </svg>
//                                 </div>

//                                 <input
//                                     type="email"
//                                     value={email}
//                                     onChange={(e) => setEmail(e.target.value)}
//                                     placeholder="example@gmail.com"
//                                     disabled={isSubmitting}
//                                     className="
//                                         w-full pl-10 pr-40 py-3
//                                         rounded-lg border border-gray-300
//                                         focus:ring-2 focus:ring-blue-500 focus:outline-none
//                                         text-gray-700 placeholder-gray-500
//                                         bg-white
//                                         disabled:opacity-50 disabled:cursor-not-allowed
//                                     "
//                                 />

//                                 <button
//                                     type="submit"
//                                     disabled={isSubmitting}
//                                     className="
//                                         absolute right-0 top-1/2 translate-y-[15px]
//                                         bg-[#1A87BD] hover:bg-[#0977A8] 
//                                         text-white font-bold
//                                         px-4 py-2.5 rounded-b-lg
//                                         whitespace-nowrap transition
//                                         disabled:opacity-50 disabled:cursor-not-allowed
//                                         uppercase tracking-wide
//                                         z-10
//                                     "
//                                 >
//                                     {isSubmitting ? (
//                                         <span className="flex items-center gap-2">
//                                             <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
//                                                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
//                                                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
//                                             </svg>
//                                             SUBSCRIBING...
//                                         </span>
//                                     ) : (
//                                         'SUBSCRIBE'
//                                     )}
//                                 </button>
//                             </div>
//                         </form>
//                     </div>

//                     {/* Success/Error Message */}
//                     {message && (
//                         <div className={`
//                             mt-4 px-4 py-3 rounded-lg w-full max-w-2xl
//                             ${message.type === 'success' 
//                                 ? 'bg-green-50 border border-green-200 text-green-800' 
//                                 : 'bg-red-50 border border-red-200 text-red-800'
//                             }
//                             animate-[slideDown_0.3s_ease-out]
//                         `}>
//                             <div className="flex items-center gap-2">
//                                 {message.type === 'success' ? (
//                                     <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                                         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//                                     </svg>
//                                 ) : (
//                                     <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                                         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//                                     </svg>
//                                 )}
//                                 <p className="font-semibold text-sm">
//                                     {message.text}
//                                 </p>
//                             </div>
//                         </div>
//                     )}

//                     {/* Bottom small text */}
//                     <p className="text-sm text-gray-700 mt-8 font-semibold">
//                         Get weekly update about our product on your email, no spam guaranteed we promise
//                     </p>
//                 </div>
//             </div>
//         </div>
//        </section>
//     );
// };

// export default NewsletterSubscription;

'use client'
import React, { useState } from 'react';
import { newsletterApi } from '@/services/api/newsletter.api';

interface NewsletterSubscriptionProps {
    onSubscribe?: (email: string) => void;
    className?: string;
}

const NewsletterSubscription: React.FC<NewsletterSubscriptionProps> = ({
    onSubscribe,
    className = ''
}) => {
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Clear previous messages
        setMessage(null);

        // Basic validation
        if (!email || !email.includes('@')) {
            setMessage({ type: 'error', text: 'Please enter a valid email address' });
            return;
        }

        setIsSubmitting(true);

        try {
            // Call API
            const response = await newsletterApi.subscribe(email);
            
            // Show success message
            setMessage({ 
                type: 'success', 
                text: response.message || 'Successfully subscribed!' 
            });

            // Clear email field
            setEmail('');

            // Call custom onSubscribe if provided
            if (onSubscribe) {
                await onSubscribe(email);
            }

            // Auto-hide success message after 5 seconds
            setTimeout(() => {
                setMessage(null);
            }, 5000);

        } catch (error: any) {
            
            // Show error message
            setMessage({ 
                type: 'error', 
                text: error.message || 'Failed to subscribe. Please try again.' 
            });

            // Auto-hide error message after 5 seconds
            setTimeout(() => {
                setMessage(null);
            }, 5000);

        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className={`relative ${className}`}>
            {/* Top half: light blue background (z-0) */}
            <div className="absolute inset-x-0 top-0 bottom-0 bg-[#EBF2F3] z-0" />
            {/* Bottom half: white with rounded top corners — starts slightly above midpoint so curves are visible (z-[1]) */}
            <div className="absolute inset-x-0 top-[calc(50%-20px)] md:top-[calc(50%-10px)] bottom-0 bg-white rounded-t-[20px] md:rounded-t-[40px] z-1" />

            {/* Content layer */}
            <div className="relative z-10 w-full flex justify-center py-4">
                <div className="max-w-4xl w-full px-4" style={{ fontFamily: "var(--font-ibm)" }}>
                    <div className="
                        bg-linear-to-r from-[#C9E7E8] via-[#8AD2D8] to-[#2FA4D9]
                        rounded-2xl shadow-md
                        p-8 pb-4 pt-4
                        flex flex-col items-center text-center
                    ">
                        {/* Top heading */}
                        <h2 className="text-sm md:text-base lg:text-lg text-gray-700 mb-2 font-bold">
                            Join the community of <span className="font-bold">50k+ industry professionals</span>
                        </h2>

                        {/* Subscribe Section with Input */}
                        <div className='flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 w-full max-w-2xl'>
                            {/* Subscribe to — Our Newsletter */}
                            <div className="flex flex-col items-start justify-center">
                                <span className="text-base md:text-xl font-bold text-[#0B8AC6]">Subscribe to</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-12 h-1 bg-[#0B8AC6]"></div>
                                    <span className="text-base md:text-xl font-bold text-[#0B8AC6]">Our Newsletter</span>
                                </div>
                            </div>

                            {/* Email Input + Button */}
                            <form
                                onSubmit={handleSubmit}
                                className="flex-1 w-full relative"
                            >
                                <div className="relative w-full">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10">
                                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                            />
                                        </svg>
                                    </div>

                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="example@gmail.com"
                                        disabled={isSubmitting}
                                        className="
                                            w-full pl-10 pr-40 py-2 md:py-3
                                            rounded-lg border border-gray-300
                                            focus:ring-2 focus:ring-blue-500 focus:outline-none
                                            text-gray-700 placeholder-gray-500
                                            bg-white
                                            disabled:opacity-50 disabled:cursor-not-allowed
                                        "
                                    />

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="
                                            absolute right-0 top-1/2 translate-y-[15px]
                                            bg-[#1A87BD] hover:bg-[#0977A8] 
                                            text-white font-bold px-2 py-1.5
                                            md:px-4 md:py-2.5 rounded-b-lg
                                            whitespace-nowrap transition
                                            disabled:opacity-50 disabled:cursor-not-allowed
                                            uppercase tracking-wide
                                            z-10 text-sm md:text-base
                                        "
                                    >
                                        {isSubmitting ? (
                                            <span className="flex items-center gap-2">
                                                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                                </svg>
                                                SUBSCRIBING...
                                            </span>
                                        ) : (
                                            'SUBSCRIBE'
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Success/Error Message */}
                        {message && (
                            <div className={`
                                mt-4 px-4 py-3 rounded-lg w-full max-w-2xl
                                ${message.type === 'success' 
                                    ? 'bg-green-50 border border-green-200 text-green-800' 
                                    : 'bg-red-50 border border-red-200 text-red-800'
                                }
                                animate-[slideDown_0.3s_ease-out]
                            `}>
                                <div className="flex items-center gap-2">
                                    {message.type === 'success' ? (
                                        <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                        </svg>
                                    )}
                                    <p className="font-semibold text-sm">
                                        {message.text}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Bottom small text */}
                        <p className="text-xs md:text-sm text-gray-700 mt-8 font-semibold">
                            Get weekly update about our product on your email, no spam guaranteed we promise
                        </p>

                        {/* Privacy consent */}
                        <p className="text-[11px] text-gray-500 mt-2">
                            By continuing you agree to our{' '}
                            <a href="/privacy-policy" className="underline hover:text-gray-700 transition-colors">Privacy Policy</a>
                            {' '}&amp;{' '}
                            <a href="/terms-and-conditions" className="underline hover:text-gray-700 transition-colors">Terms &amp; Conditions</a>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewsletterSubscription;