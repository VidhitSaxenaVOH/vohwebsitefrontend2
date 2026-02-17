'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSections } from '@/hooks/useSections'
import { newsApi } from '@/services/api/news.api'
import type { News } from '@/types/news.types'

interface NewsArticle {
  id: number
  title: string
  category: string
  date: string
  image: string
  url: string
}

interface TrendingNewsItem {
  id: number
  title: string
  category: string
  image: string
  url: string
}

interface LatestNewsProps {
  showReadMore?: boolean
  readMoreUrl?: string
}

const LatestNews: React.FC<LatestNewsProps> = ({
  showReadMore = true,
  readMoreUrl = '/news'
}) => {
  // Find News section
  const { sections, loading: sectionsLoading } = useSections()
  const newsSection = sections.find(s => s.name.toLowerCase() === 'news')

  const [leftColumnNews, setLeftColumnNews] = useState<NewsArticle[]>([])
  const [middleColumnNews, setMiddleColumnNews] = useState<NewsArticle[]>([])
  const [trendingNews, setTrendingNews] = useState<TrendingNewsItem[]>([])
  const [allFeaturedNews, setAllFeaturedNews] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  // Format date helper
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    const day = date.getDate().toString().padStart(2, '0')
    const month = date.toLocaleString('en-US', { month: 'short' })
    const year = date.getFullYear()
    return `${day}, ${month} ${year}`
  }

  // Get category helper
  // CORRECT ✅
const getCategory = (item: News): string => {
  // Priority: subsection > section > default
  if (item.subsections && item.subsections.length > 0) {
    return item.subsections[0].name  // Shows "Pharma News", "Medical Devices", etc.
  }
  return item.sections.length > 0 ? item.sections[0].name : 'News'
}

  // Transform to NewsArticle
  const transformToNewsArticle = (item: News): NewsArticle => ({
    id: item.id,
    title: item.title,
    category: getCategory(item),
    date: formatDate(item.date),
    image: item.hero_image || '/placeholder-news.png',
    url: item.url || '/news'
  })

  // Transform to TrendingNewsItem
  const transformToTrendingItem = (item: News): TrendingNewsItem => ({
    id: item.id,
    title: item.title,
    category: getCategory(item),
    image: item.hero_image || '/placeholder-news.png',
    url: item.url || '/news'
  })

  useEffect(() => {
    const fetchNews = async () => {
      if (!newsSection) return

      try {
        setLoading(true)
        setError(null)

        console.log('📰 Fetching news for News section:', newsSection.id)

        // Fetch all news from News section
        const response = await newsApi.getNewsBySection(newsSection.id, {
          limit: 50, // Get enough news
          status: 'published'
        })

        const allNews = response.news

        console.log('✅ Total news fetched:', allNews.length)

        // Sort by created_at (newest first)
        const sortedNews = [...allNews].sort((a, b) => {
          const dateA = new Date(a.created_at).getTime()
          const dateB = new Date(b.created_at).getTime()
          return dateB - dateA // Descending order
        })

        console.log('📅 Sorted by created_at (newest first)')

        // Separate trending and non-trending
        const trendingItems = sortedNews.filter(item => item.is_trending)
        const latestNews = sortedNews

        // Set trending news (up to 5 items)
        const trendingTransformed = trendingItems.slice(0, 5).map(transformToTrendingItem)
        setTrendingNews(trendingTransformed)

        // Rearranged layout:
        // Left column: 2nd latest (top), 3rd latest (bottom)
        // Middle column: 1st latest (top), 4th latest (bottom)
        const leftItems = [latestNews[1], latestNews[2]].filter(Boolean)
        const middleItems = [latestNews[0], latestNews[3]].filter(Boolean)
        const allFeatured = latestNews.slice(0, 6)

        setLeftColumnNews(leftItems.map(transformToNewsArticle))
        setMiddleColumnNews(middleItems.map(transformToNewsArticle))
        setAllFeaturedNews(allFeatured.map(transformToNewsArticle))



      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load news'
        setError(errorMessage)
        console.error('❌ Error fetching news:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [newsSection])

  // Loading skeleton
  const LoadingSkeleton = () => (
    <div className="animate-pulse">
      <div className="bg-gray-200 aspect-video rounded-lg mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
      <div className="h-6 bg-gray-200 rounded w-3/4"></div>
    </div>
  )

  if (sectionsLoading || loading) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="py-8 md:py-8 rounded-t-[20px] sm:rounded-t-[40px] bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <LoadingSkeleton key={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="py-8 md:py-8 rounded-t-[20px] sm:rounded-t-[40px] bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center py-12">
              <p className="text-red-500 text-lg mb-4">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-[#00A7B5] text-white rounded-full hover:bg-[#008a96] transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Check if we have any data
  const hasNews = allFeaturedNews.length > 0 || trendingNews.length > 0

  if (!hasNews) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="py-8 md:py-8 rounded-t-[20px] sm:rounded-t-[40px] bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No news available at the moment.</p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-[#EBF2F3]">
      <div className="py-8 md:py-8 bg-white">
        <div className="container mx-auto px-4 max-w-7xl" style={{ fontFamily: "var(--font-ibm)" }}>

          {/* Mobile Layout */}
          <div className="lg:hidden">
            {/* Hero Featured Article */}
            {allFeaturedNews[0] && (
              <Link href={allFeaturedNews[0].url} className="group block mb-4">
                <div className="bg-white overflow-hidden">
                  <div className="relative aspect-video overflow-hidden rounded-lg">
                    <Image
                      src={allFeaturedNews[0].image}
                      alt={allFeaturedNews[0].title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="py-3">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-semibold rounded">
                        {allFeaturedNews[0].category}
                      </span>
                      <span className="text-xs text-gray-500">
                        <span className="font-medium">Date</span> {allFeaturedNews[0].date}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
                      {allFeaturedNews[0].title}
                    </h2>
                  </div>
                </div>
              </Link>
            )}

            {/* Two Column Grid - Small Cards */}
            {allFeaturedNews.slice(1, 3).length > 0 && (
              <div className="grid grid-cols-2 gap-3 mb-4">
                {allFeaturedNews.slice(1, 3).map((article) => (
                  <Link key={`mobile-grid-${article.id}`} href={article.url} className="group block">
                    <div className="bg-white overflow-hidden">
                      <div className="relative aspect-video overflow-hidden rounded-lg">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="py-2">
                        <div className="flex flex-wrap justify-between items-center gap-1 mb-1">
                          <span className="px-1.5 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[8px] font-semibold rounded">
                            {article.category}
                          </span>
                          <span className="text-[8px] text-gray-500">
                            <span className="font-medium">Date</span> {article.date}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* List Style News Items */}
            {allFeaturedNews.slice(3).length > 0 && (
              <div className="space-y-4 mb-6">
                {allFeaturedNews.slice(3).map((article) => (
                  <Link key={`mobile-list-${article.id}`} href={article.url} className="group flex items-start gap-3">
                    <div className="relative w-28 aspect-video overflow-hidden rounded-md shrink-0">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] font-medium text-[#00A7B5] border border-[#00A7B5] px-1.5 py-0.5 rounded w-fit mb-1">
                        {article.category}
                      </span>
                      <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
                        {article.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Trending News Section - Mobile */}
            {trendingNews.length > 0 && (
              <div className="mb-6">
                <div className="bg-black">
                  <h2 className="text-white text-lg font-bold px-4 py-2">
                    Trending News
                  </h2>
                </div>
                <div className="bg-gray-50 rounded-b-lg">
                  <div className="divide-y divide-gray-200">
                    {trendingNews.map((item) => (
                      <Link
                        key={`mobile-trending-${item.id}`}
                        href={item.url}
                        className="flex gap-3 p-3 hover:bg-gray-100 transition-colors group"
                      >
                        <div className="relative w-26 aspect-video shrink-0 overflow-hidden rounded">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                          <span className="inline-block px-1.5 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[8px] font-semibold rounded mb-1 w-fit">
                            {item.category}
                          </span>
                          <h4 className="text-base font-bold text-gray-900 line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
                            {item.title}
                          </h4>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Read More Button - Mobile */}
            {showReadMore && (
              <div className="flex justify-center">
                <Link
                  href={readMoreUrl}
                  className="px-8 py-2 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg text-sm"
                >
                  Read More
                </Link>
              </div>
            )}
          </div>

          {/* Tablet Layout (md) */}
          <div className="hidden md:block lg:hidden">
            {/* Hero Featured Article */}
            {allFeaturedNews[0] && (
              <Link href={allFeaturedNews[0].url} className="group block mb-6">
                <div className="bg-white overflow-hidden">
                  <div className="relative aspect-video overflow-hidden rounded-xl">
                    <Image
                      src={allFeaturedNews[0].image}
                      alt={allFeaturedNews[0].title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="py-4">
                    <div className="flex items-center gap-3 mb-2 justify-between">
                      <span className="px-3 py-1 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                        {allFeaturedNews[0].category}
                      </span>
                      <span className="text-sm text-gray-500">
                        <span className="font-medium">Date</span> {allFeaturedNews[0].date}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
                      {allFeaturedNews[0].title}
                    </h2>
                  </div>
                </div>
              </Link>
            )}

            {/* Two Column Grid */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              {/* Left Column - News Cards */}
              {allFeaturedNews.slice(1, 5).length > 0 && (
                <div className="space-y-4">
                  {allFeaturedNews.slice(1, 5).map((article) => (
                    <Link key={`tablet-left-${article.id}`} href={article.url} className="group block">
                      <div className="bg-white overflow-hidden hover:shadow-lg transition-shadow duration-300 rounded-lg">
                        <div className="relative aspect-video overflow-hidden rounded-t-lg">
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-3">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                              {article.category}
                            </span>
                            <span className="text-xs text-gray-500">
                              <span className="font-medium">Date</span> {article.date}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
                            {article.title}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* Right Column - Trending News */}
              {trendingNews.length > 0 && (
                <div>
                  <div className="bg-black">
                    <h2 className="text-white text-lg font-bold px-4 py-2">
                      Trending News
                    </h2>
                  </div>
                  <div className="bg-gray-50 rounded-b-lg">
                    <div className="divide-y divide-gray-200">
                      {trendingNews.map((item) => (
                        <Link
                          key={`tablet-trending-${item.id}`}
                          href={item.url}
                          className="flex gap-3 p-3 hover:bg-gray-100 transition-colors group"
                        >
                          <div className="relative w-20 aspect-video shrink-0 overflow-hidden rounded">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                          </div>
                          <div className="flex-1 min-w-0 flex flex-col justify-center">
                            <span className="inline-block px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-semibold rounded mb-1 w-fit">
                              {item.category}
                            </span>
                            <h4 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
                              {item.title}
                            </h4>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Read More Button - Tablet */}
            {showReadMore && (
              <div className="flex justify-center">
                <Link
                  href={readMoreUrl}
                  className="px-8 py-2 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
                >
                  Read More
                </Link>
              </div>
            )}
          </div>

          {/* Desktop Layout (lg+) */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-12 gap-6">
              {/* Left Column - Small News Cards */}
              <div className="col-span-3">
                {leftColumnNews.length > 0 && (
                  <div className="space-y-6">
                    {leftColumnNews.map((article) => (
                      <Link key={`desktop-left-${article.id}`} href={article.url} className="group block">
                        <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
                          <div className="relative aspect-video overflow-hidden">
                            <Image
                              src={article.image}
                              alt={article.title}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="py-1">
                            <div className="flex items-center justify-between w-full mb-1">
                              <span className="px-3 py-1 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                                {article.category}
                              </span>
                              <span className="text-xs text-gray-500">
                                <span className="font-medium mr-1">Date</span> {article.date}
                              </span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-700 group-hover:text-[#00A7B5] transition-colors line-clamp-3">
                              {article.title}
                            </h3>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Middle Column - Featured Cards */}
              <div className="col-span-6">
                <div className="space-y-2">
                  {/* First Featured Article - Large Image */}
                  {middleColumnNews[0] && (
                    <Link href={middleColumnNews[0].url} className="group block">
                      <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        <div className="relative aspect-video overflow-hidden">
                          <Image
                            src={middleColumnNews[0].image}
                            alt={middleColumnNews[0].title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-2">
                          <div className="flex items-center justify-between w-full mb-1">
                            <span className="px-3 py-1 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                              {middleColumnNews[0].category}
                            </span>
                            <span className="text-xs text-gray-500">
                              <span className="font-medium mr-1">Date</span> {middleColumnNews[0].date}
                            </span>
                          </div>
                          <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
                            {middleColumnNews[0].title}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  )}

                  {/* Second Featured Article - Small Thumbnail */}
                  {middleColumnNews[1] && (
                    <Link href={middleColumnNews[1].url} className="group block">
                      <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        <div className="p-2 flex gap-4 items-start">
                          <div className="relative w-32 aspect-video shrink-0 overflow-hidden">
                            <Image
                              src={middleColumnNews[1].image}
                              alt={middleColumnNews[1].title}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between w-full mb-1">
                              <span className="px-3 py-1 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                                {middleColumnNews[1].category}
                              </span>
                              <span className="text-xs text-gray-500">
                                <span className="font-medium mr-1">Date</span> {middleColumnNews[1].date}
                              </span>
                            </div>
                            <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
                              {middleColumnNews[1].title}
                            </h3>
                          </div>
                        </div>
                      </div>
                    </Link>
                  )}
                </div>
              </div>

              {/* Right Column - Trending News */}
              <div className="col-span-3">
                <div className="sticky top-4">
                  <div className="bg-gray-800">
                    <h2 className="text-white text-xl font-bold px-4 py-1">
                      Trending News
                    </h2>
                  </div>
                  {trendingNews.length > 0 ? (
                    <div className="space-y-3">
                      {trendingNews.map((item) => (
                        <Link
                          key={`desktop-trending-${item.id}`}
                          href={item.url}
                          className="flex gap-3 bg-white rounded-lg px-1 py-2 hover:shadow-lg transition-shadow duration-300 group"
                        >
                          <div className="relative w-26 aspect-video shrink-0 overflow-hidden">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                          </div>
                          <div className="flex-1 min-w-0 flex flex-col justify-center">
                            <span className="inline-block px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-semibold rounded mb-1 w-fit">
                              {item.category}
                            </span>
                            <h4 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#00A7B5] transition-colors">
                              {item.title}
                            </h4>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-gray-500">
                      <p>No trending news available</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default LatestNews