// import PartnershipOpportunities from '@/app/Home/components/PartnershipOpportunities'
// import React from 'react'
// import RelatedPodcasts from './components/RelatedPodcasts'

// const IndividualPodcastPage = () => {
//   return (
//     <>
//     <section></section>
//     <RelatedPodcasts />
//     <PartnershipOpportunities />
//     </>
//   )
// }

// export default IndividualPodcastPage



import PartnershipOpportunities from '@/app/home/components/PartnershipOpportunities'
import React from 'react'
import RelatedPodcasts from './components/RelatedPodcasts'
import Image from 'next/image'
import Link from 'next/link'
import Vohtv from '@/app/home/components/Vohtv'

interface PodcastData {
    tag: string
    title: string
    description: string
    thumbnail: string
    videoUrl: string
    publishedDate: string
    publishedTime: string
    tags: string[]
}

const podcastData: PodcastData = {
    tag: 'Bold Voices',
    title: 'Episode 5 Featuring: Dr. Shuchin Bajaj, Founder & Director, Ujala Cygnus Healthcare Services',
    description: 'Voice of Healthcare, in collaboration with Polymed, continues its Bold Voices podcast series — spotlighting healthcare leaders who are driving transformation with purpose, compassion, and innovation. In this episode, we sit down with Dr. Shuchin Bajaj, a visionary doctor and social entrepreneur whose mission has been to make quality healthcare accessible and affordable in underserved regions of India.',
    thumbnail: '/images/podcasts/bold-voices-episode-5.jpg',
    videoUrl: 'https://www.youtube.com/embed/your-video-id',
    publishedDate: '23 Oct, 2025',
    publishedTime: '5:07 PM',
    tags: ['Bold Voices', 'Dr. Shuchin Bajaj', 'Ujala Cygnus Healthcare']
}

const SocialShareButton = ({ icon, href, bgColor }: { icon: React.ReactNode; href: string; bgColor: string }) => (
    <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="w-7 h-7 rounded-full flex items-center justify-center transition-transform hover:scale-110"
        style={{ backgroundColor: bgColor }}
    >
        {icon}
    </Link>
)

const IndividualPodcastPage = () => {
    return (
        <>
            <section className="py-8 md:py-12 md:pb-0 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
                {/*Tag*/}
                <div className='text-center mb-3'>
                    <span className="inline-block w-fit px-2 py-0.5 text-base font-semibold text-[#03A8BF] border border-[#03A8BF]/50">
                                    {podcastData.tag}
                                </span>
                </div>
                {/* Title */}
                <h1 
                    className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold text-black leading-tight mb-4 md:mb-4"
                    style={{ fontFamily: "var(--font-ibm)" }}
                >
                    {podcastData.title}
                </h1>

                {/* Description */}
                <p 
                    className="text-sm md:text-lg text-[#5D5D5D] leading-tight mb-6 md:mb-8"
                    style={{ fontFamily: "var(--font-ibm)" }}
                >
                    {podcastData.description}
                </p>

                {/* Video Embed */}
                <div className="relative w-full md:h-[500px] aspect-video rounded-lg overflow-hidden mb-6 md:mb-8 group">
                    <Image
                        src={podcastData.thumbnail}
                        alt={podcastData.title}
                        fill
                        className="object-cover"
                    />
                    
                    {/* Play Button Overlay */}
                    <Link 
                        href={podcastData.videoUrl}
                        target="_blank"
                        className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors"
                    >
                        <div className="w-14 h-10 md:w-16 md:h-12 bg-[#FF0000] rounded-xl flex items-center justify-center hover:bg-[#CC0000] transition-colors">
                            <svg 
                                className="w-6 h-6 md:w-7 md:h-7 text-white ml-1" 
                                fill="currentColor" 
                                viewBox="0 0 24 24"
                            >
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </div>
                    </Link>

                    {/* Sound/Volume Icon - Top Right */}
                    {/* <button 
                        className="absolute top-3 right-3 w-8 h-8 bg-[#03A8BF] rounded-full flex items-center justify-center hover:bg-[#028a9b] transition-colors"
                        aria-label="Toggle sound"
                    >
                        <svg 
                            className="w-4 h-4 text-white" 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M12 6v12m0 0l-4-4m4 4l4-4" />
                        </svg>
                    </button> */}
                </div>

                {/* Meta Info Row */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-gray-200">
                    {/* Published Date */}
                    <p 
                        className="text-sm md:text-base text-[#363030]"
                        style={{ fontFamily: "var(--font-ibm)" }}
                    >
                        <span className="font-semibold">Published on : </span>
                        {podcastData.publishedDate} | {podcastData.publishedTime}
                    </p>

                    {/* Social Share Icons */}
                    <div className="flex items-center gap-2">
                        {/* Share Icon */}
                        <button className="mr-1 text-gray-500 hover:text-gray-700 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                            </svg>
                        </button>

                        {/* Facebook */}
                        <SocialShareButton
                            href="https://facebook.com"
                            bgColor="#1877F2"
                            icon={
                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            }
                        />

                        {/* Instagram */}
                        <SocialShareButton
                            href="https://instagram.com"
                            bgColor="#E4405F"
                            icon={
                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                                </svg>
                            }
                        />

                        {/* YouTube */}
                        <SocialShareButton
                            href="https://youtube.com"
                            bgColor="#FF0000"
                            icon={
                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                </svg>
                            }
                        />

                        {/* X (Twitter) */}
                        <SocialShareButton
                            href="https://twitter.com"
                            bgColor="#000000"
                            icon={
                                <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            }
                        />

                        {/* LinkedIn */}
                        <SocialShareButton
                            href="https://linkedin.com"
                            bgColor="#0A66C2"
                            icon={
                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            }
                        />
                    </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                    {podcastData.tags.map((tag, index) => (
                        <Link
                            key={index}
                            href={`/podcasts/tag/${tag.toLowerCase().replace(/\s+/g, '-')}`}
                            className="px-4 py-1.5 text-xs md:text-sm text-[#4D4D4D] bg-[#EAF2F3] hover:bg-[#EAF2F3] transition-colors border border-[#E0E0E0] font-semibold"
                            style={{ fontFamily: "var(--font-ibm)" }}
                        >
                            {tag}
                        </Link>
                    ))}
                </div>
            </section>

            <RelatedPodcasts />
            <Vohtv />
            <PartnershipOpportunities />
        </>
    )
}

export default IndividualPodcastPage