// 'use client'
// import React, { useState } from 'react';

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

//     const handleSubmit = async (e: React.FormEvent) => {
//         e.preventDefault();
//         if (!email || !email.includes('@')) {
//             alert('Please enter a valid email address');
//             return;
//         }
//         setIsSubmitting(true);
//         try {
//             if (onSubscribe) {
//                 await onSubscribe(email);
//             }
//             setEmail('');
//             alert('Successfully subscribed!');
//         } catch (error) {
//             console.error(error);
//             alert('Error occurred. Try again.');
//         } finally {
//             setIsSubmitting(false);
//         }
//     };

//     return (
//         <div className={`w-full flex justify-center py-8 ${className}`}>
//             <div className="max-w-3xl w-full px-0">
//                 <div className="
//             bg-linear-to-r from-[#C9E7E8] via-[#8AD2D8] to-[#2FA4D9]
//             rounded-2xl shadow-md
//             p-8
//             flex flex-col items-center text-center
//         ">

//                     {/* Top heading */}
//                     <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
//                         Join the community of <span className="font-bold">2M+ industry professionals</span>
//                     </h2>

//                     {/* Subscribe to — Our Newsletter */}
//                     <div className='flex flex-row justify-end space-x-5'>
//                         <div className="flex flex-col items-center justify-center mb-0">
//                             <span className="text-lg font-medium text-gray-800">Subscribe to</span>
//                             <span className="text-lg font-medium text-gray-800">— Our Newsletter</span>
//                         </div>

//                         {/* Email Input + Button */}
//                         <form
//                             onSubmit={handleSubmit}
//                             className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl"
//                         >
//                             <div className="relative w-full">
//                                 <div className="absolute left-3 top-1/2 -translate-y-1/2">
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
//                                     placeholder="vivek.d@vohnetwork.com"
//                                     className="
//                   w-full pl-10 pr-4 py-3
//                   rounded-lg border border-gray-300
//                   focus:ring-2 focus:ring-blue-500 focus:outline-none
//                   text-gray-700 placeholder-gray-500
//                 "
//                                 />
//                             </div>

//                             <button
//                                 type="submit"
//                                 disabled={isSubmitting}
//                                 className="
//                 bg-blue-600 hover:bg-blue-700 
//                 text-white font-semibold
//                 px-6 py-3 rounded-lg
//                 whitespace-nowrap transition
//                 disabled:opacity-50
//               "
//                             >
//                                 {isSubmitting ? 'SUBSCRIBING...' : 'SUBSCRIBE'}
//                             </button>
//                         </form>
//                     </div>


//                     {/* Bottom small text */}
//                     <p className="text-sm text-gray-700 mt-4">
//                         Get weekly update about our product on your email, no spam guaranteed we promise
//                     </p>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default NewsletterSubscription;



// 'use client'
// import React, { useState } from 'react';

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

//     const handleSubmit = async (e: React.FormEvent) => {
//         e.preventDefault();
//         if (!email || !email.includes('@')) {
//             alert('Please enter a valid email address');
//             return;
//         }
//         setIsSubmitting(true);
//         try {
//             if (onSubscribe) {
//                 await onSubscribe(email);
//             }
//             setEmail('');
//             alert('Successfully subscribed!');
//         } catch (error) {
//             console.error(error);
//             alert('Error occurred. Try again.');
//         } finally {
//             setIsSubmitting(false);
//         }
//     };

//     return (
//         <div className={`w-full flex justify-center py-8 ${className}`}>
//             <div className="max-w-5xl w-full px-4">
//                 <div className="
//                     bg-gradient-to-r from-[#C9E7E8] via-[#8AD2D8] to-[#2FA4D9]
//                     rounded-2xl shadow-md
//                     p-8
//                     flex flex-col items-center text-center
//                 ">
//                     {/* Top heading */}
//                     <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-6">
//                         Join the community of <span className="font-bold">2M+ industry professionals</span>
//                     </h2>

//                     {/* Subscribe Section with Input */}
//                     <div className='flex flex-col md:flex-row items-center justify-center gap-6 w-full max-w-4xl'>
//                         {/* Subscribe to — Our Newsletter */}
//                         <div className="flex flex-col items-start justify-center">
//                             <span className="text-2xl md:text-3xl font-bold text-[#0B8AC6]">Subscribe to</span>
//                             <div className="flex items-center gap-2">
//                                 <div className="w-12 h-1 bg-[#0B8AC6]"></div>
//                                 <span className="text-2xl md:text-3xl font-bold text-[#0B8AC6]">Our Newsletter</span>
//                             </div>
//                         </div>

//                         {/* Email Input + Button */}
//                         <form
//                             onSubmit={handleSubmit}
//                             className="flex-1 flex flex-col sm:flex-row items-center gap-3 w-full"
//                         >
//                             <div className="relative flex-1 w-full">
//                                 <div className="absolute left-3 top-1/2 -translate-y-1/2">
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
//                                     placeholder="vivek.d@vohnetwork.com"
//                                     className="
//                                         w-full pl-10 pr-4 py-3
//                                         rounded-lg border border-gray-300
//                                         focus:ring-2 focus:ring-blue-500 focus:outline-none
//                                         text-gray-700 placeholder-gray-500
//                                         bg-white
//                                     "
//                                 />
//                             </div>

//                             <button
//                                 type="submit"
//                                 disabled={isSubmitting}
//                                 className="
//                                     bg-[#0B8AC6] hover:bg-[#0977A8] 
//                                     text-white font-bold
//                                     px-8 py-3 rounded-lg
//                                     whitespace-nowrap transition
//                                     disabled:opacity-50
//                                     uppercase tracking-wide
//                                 "
//                             >
//                                 {isSubmitting ? 'SUBSCRIBING...' : 'SUBSCRIBE'}
//                             </button>
//                         </form>
//                     </div>

//                     {/* Bottom small text */}
//                     <p className="text-sm text-gray-700 mt-6">
//                         Get weekly update about our product on your email, no spam guaranteed we promise
//                     </p>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default NewsletterSubscription;


'use client'
import React, { useState } from 'react';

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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !email.includes('@')) {
            alert('Please enter a valid email address');
            return;
        }
        setIsSubmitting(true);
        try {
            if (onSubscribe) {
                await onSubscribe(email);
            }
            setEmail('');
            alert('Successfully subscribed!');
        } catch (error) {
            console.error(error);
            alert('Error occurred. Try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className={`w-full flex justify-center py-4 ${className} bg-[#FFFFFF]`}>
            <div className="max-w-4xl w-full px-4" style={{ fontFamily: "var(--font-ibm)" }}>
                <div className="
                    bg-linear-to-r from-[#C9E7E8] via-[#8AD2D8] to-[#2FA4D9]
                    rounded-2xl shadow-md
                    p-8 pb-4 pt-4
                    flex flex-col items-center text-center
                ">
                    {/* Top heading */}
                    <h2 className="text-base md:text-lg text-gray-700 mb-2 font-bold">
                        Join the community of <span className="font-bold">50k+ industry professionals</span>
                    </h2>

                    {/* Subscribe Section with Input */}
                    <div className='flex flex-col md:flex-row items-center justify-center gap-6 w-full max-w-2xl'>
                        {/* Subscribe to — Our Newsletter */}
                        <div className="flex flex-col items-start justify-center">
                            <span className="text-lg md:text-xl font-bold text-[#0B8AC6]">Subscribe to</span>
                            <div className="flex items-center gap-2">
                                <div className="w-12 h-1 bg-[#0B8AC6]"></div>
                                <span className="text-lg md:text-xl font-bold text-[#0B8AC6]">Our Newsletter</span>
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
                                    className="
                                        w-full pl-10 pr-40 py-3
                                        rounded-lg border border-gray-300
                                        focus:ring-2 focus:ring-blue-500 focus:outline-none
                                        text-gray-700 placeholder-gray-500
                                        bg-white
                                    "
                                />

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="
                                        absolute right-0 top-1/2 translate-y-[15px]
                                        bg-[#1A87BD] hover:bg-[#0977A8] 
                                        text-white font-bold
                                        px-4 py-2.5 rounded-b-lg
                                        whitespace-nowrap transition
                                        disabled:opacity-50
                                        uppercase tracking-wide
                                        z-10
                                    "
                                >
                                    {isSubmitting ? 'SUBSCRIBING...' : 'SUBSCRIBE'}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Bottom small text */}
                    <p className="text-sm text-gray-700 mt-8 font-semibold">
                        Get weekly update about our product on your email, no spam guaranteed we promise
                    </p>
                </div>
            </div>
        </div>
    );
};

export default NewsletterSubscription;