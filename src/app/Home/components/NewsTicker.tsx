'use client'

import React, { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { newsApi } from '@/services/api/news.api'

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
}

const NewsTicker: React.FC<NewsTickerProps> = ({
  label = 'TOP NEWS',
  autoplayDelay = 4000,
}) => {
  const [newsData, setNewsData] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch latest 3 news
  useEffect(() => {
  const fetchNews = async () => {
    try {
      const data = await newsApi.getLatestNewsBySectionSlug("news", 3)
      setNewsData(
        data.news.map((item: any) => ({
          id: item.id,
          title: item.title,
          created_at: item.created_at,
          url: item.url,
          hero_image: item.hero_image,
        }))
      )
    } catch (error) {
      console.error('Failed to fetch news ticker:', error)
    } finally {
      setLoading(false)
    }
  }

  fetchNews()
}, [])


  const [mobileEmblaRef, mobileEmblaApi] = useEmblaCarousel(
    { loop: true },
    [Autoplay({ delay: autoplayDelay, stopOnInteraction: false })]
  )

  const [desktopEmblaRef, desktopEmblaApi] = useEmblaCarousel(
    { loop: true },
    [Autoplay({ delay: autoplayDelay, stopOnInteraction: false })]
  )

  const scrollPrevMobile = useCallback(() => {
    mobileEmblaApi?.scrollPrev()
  }, [mobileEmblaApi])

  const scrollNextMobile = useCallback(() => {
    mobileEmblaApi?.scrollNext()
  }, [mobileEmblaApi])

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
      <section className="py-4 bg-[#EEF2F3]">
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

        {/* MOBILE */}
        <div className="lg:hidden">
          <h3 className="text-xl font-bold text-center mb-4">{label}</h3>

          <div className="relative">
            <button
              onClick={scrollPrevMobile}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-gray-700 text-white"
            >
              ‹
            </button>

            <button
              onClick={scrollNextMobile}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-gray-700 text-white"
            >
              ›
            </button>

            <div className="mx-8 overflow-hidden" ref={mobileEmblaRef}>
              <div className="flex">
                {newsData.map((item) => (
                  <div key={item.id} className="flex-[0_0_85%] pl-4">
                    <Link href={item.url} className="flex gap-3 group">
                      {item.hero_image && (
                        <div className="relative w-28 aspect-video rounded-lg overflow-hidden shrink-0 bg-gray-100">
                          <Image
                            src={item.hero_image}
                            alt={item.title}
                            fill
                            className="object-contain"
                            sizes="112px"
                          />
                        </div>

                      )}
                      <div>
                        <p className="font-semibold text-sm group-hover:text-[#00A7B5]">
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

        {/* DESKTOP */}
        <div className="hidden lg:flex items-center gap-6">
          <h3 className="font-bold">{label}</h3>

          <div className="flex-1 overflow-hidden" ref={desktopEmblaRef}>
            <div className="flex">
              {newsData.map((item) => (
                <div key={item.id} className="flex-[0_0_33.33%] pl-4">
                  <Link href={item.url} className="flex gap-3 group">
                    {item.hero_image && (
                      <div className="relative w-24 aspect-video rounded-md overflow-hidden shrink-0 bg-gray-100">
                        <Image
                          src={item.hero_image}
                          alt={item.title}
                          fill
                          className="object-contain"
                          sizes="96px"
                        />
                      </div>

                    )}
                    <div>
                      <p className="font-semibold text-sm group-hover:text-[#00A7B5]">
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

          {/* <button onClick={scrollPrevDesktop}>‹</button>
          <button onClick={scrollNextDesktop}>›</button> */}
        </div>
      </div>
    </section>
  )
}

export default NewsTicker
