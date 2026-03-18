'use client'

import Heading from '@/app/components/heading'
import React, { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useNewsBySection } from '@/hooks/useNews'
import SafeDate from '@/app/components/SafeDate'

const PODCAST_SECTION_ID = 3;

interface PodcastEpisode {
  id: number
  title: string
  date: string
  image: string
  url: string
}

const Podcast = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const { news, loading } = useNewsBySection(PODCAST_SECTION_ID);

  const fallbackEpisodes: PodcastEpisode[] = [
    { id: 1, title: 'Pioneering the IVF Revolution in India', date: '22 June, 2025', image: '/podcast1.jpg', url: '/Podcast/ivf-revolution' },
    { id: 2, title: 'Episode 3 Featuring: Dr. Sanjeev Singh, Medical Director, Amrita Institute of Medical Sciences', date: '22 June, 2025', image: '/podcast2.jpg', url: '/Podcast/dr-sanjeev-singh' },
    { id: 3, title: 'Management Diaries: Lessons and Pivots', date: '22 June, 2025', image: '/podcast1.jpg', url: '/Podcast/management-diaries' },
    { id: 4, title: 'Healthcare Innovation Summit 2025', date: '22 June, 2025', image: '/podcast2.jpg', url: '/Podcast/healthcare-summit' },
    { id: 5, title: 'Future of Telemedicine', date: '22 June, 2025', image: '/podcast1.jpg', url: '/Podcast/telemedicine' },
  ];

  const apiEpisodes: PodcastEpisode[] = [...news]
    .sort((a, b) => new Date(b.published_at || b.date).getTime() - new Date(a.published_at || a.date).getTime())
    .slice(0, 3)
    .map((item) => {
      let url = item.url || '/news';
      if (url.startsWith('http://') || url.startsWith('https://')) {
        try { url = new URL(url).pathname; } catch { /* keep as-is */ }
      }
      return { id: item.id, title: item.title, date: item.published_at || item.date, image: item.hero_image || '/podcast1.jpg', url };
    });

  const episodes = apiEpisodes.length > 0 ? apiEpisodes : fallbackEpisodes;

  // Derived safe index — prevents out-of-bounds when episodes change without triggering setState in an effect
  const safeActiveIndex = episodes.length > 0 ? Math.min(activeIndex, episodes.length - 1) : 0;

  // Auto-advance
  useEffect(() => {
    if (episodes.length === 0) return;
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % episodes.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [episodes.length]);

  const goToSlide = useCallback((index: number) => setActiveIndex(index), []);
  const goToPrevious = useCallback(() => setActiveIndex(prev => (prev - 1 + episodes.length) % episodes.length), [episodes.length]);
  const goToNext     = useCallback(() => setActiveIndex(prev => (prev + 1) % episodes.length), [episodes.length]);

  /**
   * Returns the normalised relative position of a slide vs the active one.
   * 0 = active, 1 = next, -1 = previous, ±2+ = off-screen
   */
  const getRelPos = (index: number) => {
    const total = episodes.length;
    const diff  = ((index - activeIndex) % total + total) % total;
    return diff > total / 2 ? diff - total : diff;
  };

  /** CSS values for each slide based on its relative position */
  const getSlideStyle = (relPos: number): React.CSSProperties => {
    const transition = 'transform 650ms cubic-bezier(0.4, 0, 0.2, 1), opacity 650ms ease';
    if (relPos === 0) {
      return { transform: 'translateX(0px) scale(1) perspective(1200px) rotateY(0deg)',     opacity: 1,   zIndex: 20, transition };
    } else if (relPos === 1) {
      return { transform: 'translateX(350px) scale(0.75) perspective(1200px) rotateY(-28deg)', opacity: 1, zIndex: 10, transition };
    } else if (relPos === -1) {
      return { transform: 'translateX(-350px) scale(0.75) perspective(1200px) rotateY(28deg)',  opacity: 1, zIndex: 10, transition };
    } else {
      const far = relPos > 0 ? '750px' : '-750px';
      return { transform: `translateX(${far}) scale(0.5)`, opacity: 0, zIndex: 0, transition, pointerEvents: 'none' };
    }
  };

  // Loading skeleton
  if (loading) {
    return (
      <section>
        <div className="py-4 md:py-6 md:pt-4 bg-white">
          <Heading title="PODCAST" linkText="EXPLORE ALL" linkHref="/podcast" />
          <div className="container mx-auto px-6">
            <div className="mt-6 animate-pulse">
              <div className="lg:hidden">
                <div className="w-full aspect-video bg-gray-200 rounded-2xl mb-4" />
                <div className="h-16 bg-gray-200 rounded-2xl" />
              </div>
              <div className="hidden lg:block">
                <div className="flex items-center justify-center gap-4 h-96">
                  <div className="w-96 h-64 bg-gray-200 rounded-xl" />
                  <div className="w-[560px] h-80 bg-gray-200 rounded-2xl" />
                  <div className="w-96 h-64 bg-gray-200 rounded-xl" />
                </div>
                <div className="max-w-4xl mx-auto mt-4">
                  <div className="h-28 bg-gray-200 rounded-3xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className='bg-[#EBF2F3]'>
      <div className="py-6 md:py-8 bg-white rounded-[20px] md:rounded-[40px]">
        <Heading title="PODCAST" linkText="EXPLORE ALL" linkHref="/podcast" />

        <div className="container mx-auto px-4 md:px-6">
          <div className="mt-6 md:mt-8" style={{ fontFamily: 'var(--font-ibm)' }}>

            {/* ─── Mobile Carousel ─── */}
            <div className="lg:hidden w-full">

              {/* Sliding image strip */}
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-4">
                <div
                  className="flex h-full"
                  style={{
                    width: `${episodes.length * 100}%`,
                    transform: `translateX(-${(activeIndex * 100) / episodes.length}%)`,
                    transition: 'transform 500ms cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  {episodes.map((ep) => (
                    <div key={ep.id} className="relative h-full" style={{ width: `${100 / episodes.length}%` }}>
                      <Image src={ep.image} alt={ep.title} fill loading="lazy" sizes="100vw" className="object-cover" unoptimized={ep.image.startsWith('http')} />
                    </div>
                  ))}
                </div>

                {/* Prev arrow */}
                <button onClick={goToPrevious} className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 transition-colors" aria-label="Previous">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
                </button>
                {/* Next arrow */}
                <button onClick={goToNext} className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 transition-colors" aria-label="Next">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>

              {/* Dots */}
              <div className="flex justify-center gap-1.5 mb-4">
                {episodes.map((_, i) => (
                  <button key={i} onClick={() => goToSlide(i)} aria-label={`Go to slide ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${i === activeIndex ? 'bg-[#00A7B5] w-6' : 'bg-gray-300 w-2'}`}
                  />
                ))}
              </div>

              {/* Info card — fades on content change */}
              <div className="bg-gradient-to-r from-[#00A7B5] to-[#00BCC9] rounded-2xl px-4 py-4 shadow-xl overflow-hidden">
                <div
                  key={activeIndex}
                  className="flex items-center gap-3"
                  style={{ animation: 'podcastFadeIn 400ms ease forwards' }}
                >
                  <div className="shrink-0 text-white text-center border-r border-white/30 pr-3 text-sm font-semibold">
                    <SafeDate dateString={episodes[safeActiveIndex].date} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-white line-clamp-2 leading-relaxed">
                      {episodes[safeActiveIndex].title}
                    </h3>
                  </div>
                  <Link href={episodes[safeActiveIndex].url} className="shrink-0 flex items-center gap-1 text-white font-bold text-xs whitespace-nowrap hover:opacity-90 transition-opacity">
                    <span>WATCH</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" /></svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* ─── Desktop Carousel ─── */}
            <div className="hidden lg:block">

              {/* All slides rendered; CSS transitions handle movement */}
              <div className="relative h-[380px] flex items-center justify-center mb-8 overflow-hidden">
                {episodes.map((ep, index) => {
                  const relPos = getRelPos(index);
                  const style  = getSlideStyle(relPos);
                  const isVisible = Math.abs(relPos) <= 1;

                  return (
                    <div
                      key={ep.id}
                      className="absolute top-1/2 left-1/2"
                      style={{
                        ...style,
                        marginLeft: '-280px', // half of 560px width
                        marginTop:  '-157px', // half of 314px height (560 * 9/16)
                        visibility: isVisible ? 'visible' : 'hidden',
                        cursor: relPos !== 0 ? 'pointer' : 'default',
                      }}
                      onClick={relPos === 1 ? goToNext : relPos === -1 ? goToPrevious : undefined}
                    >
                      <div className={`relative w-[560px] aspect-video overflow-hidden ${relPos === 0 ? 'rounded-2xl ring-2 ring-[#00A7B5]/30' : 'rounded-xl'}`}>
                        <Image src={ep.image} alt={ep.title} fill loading="lazy" sizes="560px" className="object-cover" unoptimized={ep.image.startsWith('http')} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dots */}
              <div className="flex justify-center gap-2 mb-6">
                {episodes.map((_, i) => (
                  <button key={i} onClick={() => goToSlide(i)} aria-label={`Go to slide ${i + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${i === activeIndex ? 'bg-gray-800 w-8' : 'bg-gray-300 hover:bg-gray-400 w-2.5'}`}
                  />
                ))}
              </div>

              {/* Info card — fades + slides up on change */}
              <div className="max-w-5xl mx-auto">
                <div className="bg-gradient-to-r from-[#00A7B5] to-[#00BCC9] rounded-3xl px-8 py-4 shadow-xl min-h-[120px] flex items-center overflow-hidden">
                  <div
                    key={activeIndex}
                    className="flex w-full items-center justify-between gap-6"
                    style={{ animation: 'podcastFadeIn 400ms ease forwards' }}
                  >
                    <div className="flex-1 text-white">
                      <h3 className="text-xl font-bold mb-2 line-clamp-2 leading-tight">
                        {episodes[safeActiveIndex].title}
                      </h3>
                      <p className="text-base text-white/90 font-medium">
                        <SafeDate dateString={episodes[safeActiveIndex].date} />
                      </p>
                    </div>
                    <Link href={episodes[safeActiveIndex].url}
                      className="inline-flex items-center gap-3 px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-all whitespace-nowrap">
                      WATCH NOW
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Keyframe for info-card fade-in */}
      <style>{`
        @keyframes podcastFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0);   }
        }
      `}</style>
    </section>
  );
};

export default Podcast
