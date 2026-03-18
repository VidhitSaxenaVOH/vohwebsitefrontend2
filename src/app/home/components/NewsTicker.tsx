'use client'

import React, { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { newsApi } from '@/services/api/news.api'
import type { News } from '@/types/news.types'

interface NewsItem {
  id: number
  title: string
  created_at: string
  url: string
  hero_image?: string
}

interface NewsTickerProps {
  label?: string
  autoplayDelay?: number
  initialData?: NewsItem[]
}

const NewsTicker: React.FC<NewsTickerProps> = ({
  label = 'TOP NEWS',
  autoplayDelay = 4000,
  initialData,
}) => {
  const [newsData, setNewsData] = useState<NewsItem[]>(initialData ?? [])
  const [loading, setLoading] = useState(!initialData)

  // Only fetch from API if no server-side data was provided
  useEffect(() => {
    if (initialData) return;

    const fetchNews = async () => {
      try {
        const data = await newsApi.getLatestNewsBySectionSlug("news", 3)
        setNewsData(
          data.news.map((item: News) => {
            let url = item.url || '';
            if (url.startsWith('http://') || url.startsWith('https://')) {
              try { url = new URL(url).pathname; } catch { /* keep as-is */ }
            }
            return {
              id: item.id,
              title: item.title,
              created_at: item.created_at,
              url,
              hero_image: item.hero_image || undefined,
            };
          })
        )
      } catch (error) {
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, []); // eslint-disable-line react-hooks/exhaustive-deps


  const [mobileEmblaRef] = useEmblaCarousel(
    { loop: true },
    [Autoplay({ delay: autoplayDelay, stopOnInteraction: false })]
  )

  const [desktopEmblaRef, desktopEmblaApi] = useEmblaCarousel(
    { loop: true },
    [Autoplay({ delay: autoplayDelay, stopOnInteraction: false })]
  )

  const scrollPrevDesktop = useCallback(() => {
    desktopEmblaApi?.scrollPrev()
  }, [desktopEmblaApi])

  const scrollNextDesktop = useCallback(() => {
    desktopEmblaApi?.scrollNext()
  }, [desktopEmblaApi])

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
    })
  }

  if (loading) {
    return (
      <section className="py-4 bg-[#EBF2F3]">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-500">Loading news...</p>
        </div>
      </section>
    )
  }

  if (!newsData.length) return null

  return (
    <section className="py-4 bg-[#EEF2F3]">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">

        {/* ── MOBILE: one card at a time ── */}
        <div className="lg:hidden overflow-hidden rounded-xl shadow-sm" ref={mobileEmblaRef}>
          <div className="flex">
            {newsData.map((item) => (
              <div key={item.id} className="flex-[0_0_100%] min-w-0">
                <Link href={item.url} className="flex h-[68px] group">

                  {/* Image — fixed 16:9 */}
                  {item.hero_image && (
                    <div className="relative w-[120px] h-[68px] shrink-0">
                      <Image
                        src={item.hero_image}
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="120px"
                      />
                    </div>
                  )}

                  {/* Content */}
                  <div className="flex-1 min-w-0 bg-white px-3 flex flex-col justify-center overflow-hidden">
                    <span className="text-[9px] font-bold text-[#00A7B5] uppercase tracking-wider mb-0.5 shrink-0">
                      {label}
                    </span>
                    <p className="text-xs font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-[#00A7B5] transition-colors">
                      {item.title}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* ── DESKTOP: card row ── */}
        <div className="hidden lg:flex items-center gap-6">
          <h3 className="font-bold shrink-0">{label}</h3>

          <div className="flex-1 overflow-hidden" ref={desktopEmblaRef}>
            <div className="flex">
              {newsData.map((item) => (
                <div key={item.id} className="flex-[0_0_33.33%] pl-4">
                  <Link href={item.url} className="flex gap-3 group">
                    {item.hero_image && (
                      <div className="relative w-24 h-[54px] rounded-md overflow-hidden shrink-0">
                        <Image
                          src={item.hero_image}
                          alt={item.title}
                          fill
                          className="object-cover"
                          sizes="96px"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex flex-col space-y-0">
                      <p className="font-semibold text-sm group-hover:text-[#00A7B5] line-clamp-2 leading-snug">
                        {item.title}
                      </p>
                      <span className="text-xs text-gray-500">
                        {formatTime(item.created_at)}
                      </span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsTicker
