'use client';

import React, { useMemo, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useNewsBySection } from '@/hooks/useNews';
import { prepareNewsForGrid, transformNewsListToTrending } from '@/lib/utils/newsUtils';
import type { News, NewsArticle, TrendingNewsItem } from '@/types/news.types';
import SafeDate from '@/app/components/SafeDate';
import { newsApi } from '@/services/api/news.api';

const ContentTagBadge = ({ tag }: { tag?: string | null }) => {
  if (!tag) return null;
  const colors: Record<string, string> = {
    sponsored: 'bg-yellow-400 text-yellow-900',
    supported: 'bg-blue-500 text-white',
    editorial: 'bg-gray-800 text-white',
  };
  return (
    <span className={`absolute top-2 right-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded z-10 ${colors[tag] || 'bg-gray-700 text-white'}`}>
      {tag}
    </span>
  );
};

interface NewsGridSectionProps {
  sectionId: number;
  showReadMore?: boolean;
  readMoreUrl?: string;
  initialData?: News[];
}

const NewsGridSection: React.FC<NewsGridSectionProps> = ({
  sectionId = 2,
  showReadMore = true,
  readMoreUrl = '/news',
  initialData,
}) => {
  // Only fetch from API when no server-side data was provided
  const { news, loading, error } = useNewsBySection(initialData ? null : sectionId);

  // Fetch trending news separately via dedicated endpoint
  const [trendingNews, setTrendingNews] = useState<TrendingNewsItem[]>([]);
  useEffect(() => {
    newsApi.getTrendingNews(5)
      .then(res => setTrendingNews(transformNewsListToTrending(res.news ?? []).slice(0, 5)))
      .catch(() => setTrendingNews([]));
  }, []);

  // Derive grid data from whichever source is available — no setState needed
  const { leftColumnNews, middleColumnNews, allFeaturedNews } = useMemo(() => {
    const source = initialData && initialData.length > 0 ? initialData : news;
    if (source.length > 0) {
      return prepareNewsForGrid(source);
    }
    return {
      leftColumnNews: [] as NewsArticle[],
      middleColumnNews: [] as NewsArticle[],
      allFeaturedNews: [] as NewsArticle[],
    };
  }, [initialData, news]);

  const isLoading = initialData ? false : loading;

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <div className="animate-pulse">
      <div className="bg-gray-200 aspect-video rounded-lg mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
      <div className="h-6 bg-gray-200 rounded w-3/4"></div>
    </div>
  );

  if (isLoading) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="py-8 md:py-12 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <LoadingSkeleton key={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="py-8 md:py-12 bg-white">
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
    );
  }

  // Check if we have any data to display
  const hasNews = allFeaturedNews.length > 0 || trendingNews.length > 0;

  if (!hasNews) {
    return (
      <section className="bg-[#EBF2F3]">
        <div className="py-8 md:py-12 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No news available at the moment.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#EBF2F3]">
      <div className="py-8 md:py-12 bg-white">
        <div className="container mx-auto px-4 max-w-7xl" style={{ fontFamily: "var(--font-ibm)" }}>

          {/* Mobile Layout */}
          <div className="md:hidden">
            {/* Hero Featured Article */}
            {allFeaturedNews[0] && allFeaturedNews[0].url && (
              <Link href={allFeaturedNews[0].url} className="group block mb-4">
                <div className="bg-white overflow-hidden">
                  <div className="relative aspect-video overflow-hidden rounded-lg">
                    <Image
                      src={allFeaturedNews[0].image}
                      alt={allFeaturedNews[0].title}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 0vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      unoptimized={allFeaturedNews[0].image.startsWith('http')}
                    />
                    <ContentTagBadge tag={allFeaturedNews[0].content_tag} />
                  </div>
                  <div className="py-3">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[10px] font-semibold rounded">
                        {allFeaturedNews[0].category}
                      </span>
                     <span className="text-xs text-gray-500">
  <SafeDate dateString={allFeaturedNews[0].date} />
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
                {allFeaturedNews.slice(1, 3).map((article, index) => 
                  article.url ? (
                    <Link key={`mobile-grid-${index}-${article.id}`} href={article.url} className="group block">
                      <div className="bg-white overflow-hidden">
                        <div className="relative aspect-video overflow-hidden rounded-lg">
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            loading="lazy"
                            sizes="50vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            unoptimized={article.image.startsWith('http')}
                          />
                          <ContentTagBadge tag={article.content_tag} />
                        </div>
                        <div className="py-2">
                          <div className="flex flex-wrap justify-between items-center gap-1 mb-1">
                            <span className="px-1.5 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-[8px] font-semibold rounded">
                              {article.category}
                            </span>
                            <span className="text-[8px] text-gray-500">
                              <SafeDate dateString={article.date} />
                            </span>
                          </div>
                          <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
                            {article.title}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  ) : null
                )}
              </div>
            )}

            {/* List Style News Items */}
            {allFeaturedNews.slice(3).length > 0 && (
              <div className="space-y-4 mb-6">
                {allFeaturedNews.slice(3).map((article, index) => 
                  article.url ? (
                    <Link
                      key={`mobile-list-${index}-${article.id}`}
                      href={article.url}
                      className="group flex items-start gap-3"
                    >
                      <div className="relative w-28 aspect-video overflow-hidden rounded-md shrink-0">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          loading="lazy"
                          sizes="112px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          unoptimized={article.image.startsWith('http')}
                        />
                        <ContentTagBadge tag={article.content_tag} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[8px] font-medium text-[#00A7B5] border border-[#00A7B5] px-1.5 py-0.5 rounded w-fit mb-1 pr-1">
                          {article.category}
                        </span>
                        <h3 className="text-sm font-bold text-gray-900 leading-tighter group-hover:text-[#00A7B5] transition-colors">
                          {article.title}
                        </h3>
                      </div>
                    </Link>
                  ) : null
                )}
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
                    {trendingNews.map((item, index) => 
                      item.url ? (
                        <Link
                          key={`mobile-trending-${index}-${item.id}`}
                          href={item.url}
                          className="flex gap-3 p-3 hover:bg-gray-100 transition-colors group"
                        >
                          <div className="relative w-24 aspect-video shrink-0 overflow-hidden rounded">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              loading="lazy"
                              sizes="96px"
                              className="object-cover transition-transform duration-300 group-hover:scale-110"
                              unoptimized={item.image.startsWith('http')}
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
                      ) : null
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Read More Button - Mobile */}
            {showReadMore && (
              <div className="flex justify-center">
                <Link
                  href={readMoreUrl}
                  className="px-4 py-1.5 sm:px-6 sm:py-2 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#00A7B5] transition-colors"
                >
                  Read More
                </Link>
              </div>
            )}
          </div>

          {/* Tablet Layout (md) */}
          <div className="hidden md:block lg:hidden">
            {/* Hero Featured Article */}
            {allFeaturedNews[0] && allFeaturedNews[0].url && (
              <Link href={allFeaturedNews[0].url} className="group block mb-6">
                <div className="bg-white overflow-hidden">
                  <div className="relative aspect-video overflow-hidden rounded-xl">
                    <Image
                      src={allFeaturedNews[0].image}
                      alt={allFeaturedNews[0].title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 0vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      unoptimized={allFeaturedNews[0].image.startsWith('http')}
                    />
                    <ContentTagBadge tag={allFeaturedNews[0].content_tag} />
                  </div>
                  <div className="py-4">
                    <div className="flex items-center gap-3 mb-2 justify-between">
                      <span className="px-3 py-1 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                        {allFeaturedNews[0].category}
                      </span>
                      <span className="text-sm text-gray-500">
                        <SafeDate dateString={allFeaturedNews[0].date} />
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
                  {allFeaturedNews.slice(1, 5).map((article, index) => 
                    article.url ? (
                      <Link key={`tablet-left-${index}-${article.id}`} href={article.url} className="group block">
                        <div className="bg-white overflow-hidden hover:shadow-lg transition-shadow duration-300 rounded-lg">
                          <div className="relative aspect-video overflow-hidden rounded-t-lg">
                            <Image
                              src={article.image}
                              alt={article.title}
                              fill
                              loading="lazy"
                              sizes="(max-width: 1024px) 50vw, 0vw"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                              unoptimized={article.image.startsWith('http')}
                            />
                            <ContentTagBadge tag={article.content_tag} />
                          </div>
                          <div className="p-3">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <span className="px-2 py-0.5 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                                {article.category}
                              </span>
                              <span className="text-xs text-gray-500">
                                <SafeDate dateString={article.date} />
                              </span>
                            </div>
                            <h3 className="text-base font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
                              {article.title}
                            </h3>
                          </div>
                        </div>
                      </Link>
                    ) : null
                  )}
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
                      {trendingNews.map((item, index) => 
                        item.url ? (
                          <Link
                            key={`tablet-trending-${index}-${item.id}`}
                            href={item.url}
                            className="flex gap-3 p-3 hover:bg-gray-100 transition-colors group"
                          >
                            <div className="relative w-20 aspect-video shrink-0 overflow-hidden rounded">
                              <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                loading="lazy"
                                sizes="80px"
                                className="object-cover transition-transform duration-300 group-hover:scale-110"
                                unoptimized={item.image.startsWith('http')}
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
                        ) : null
                      )}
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
                  className="px-4 py-1.5 sm:px-6 sm:py-2 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#00A7B5] transition-colors"
                >
                  Read More
                </Link>
              </div>
            )}
          </div>

          {/* Desktop Layout (lg+) - Original */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-12 gap-6">
              {/* Left Column - Small News Cards */}
              <div className="col-span-3">
                {leftColumnNews.length > 0 && (
                  <div className="space-y-6">
                    {leftColumnNews.map((article, index) => 
                      article.url ? (
                        <Link key={`desktop-left-${index}-${article.id}`} href={article.url} className="group block">
                          <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            <div className="relative aspect-video overflow-hidden">
                              <Image
                                src={article.image}
                                alt={article.title}
                                fill
                                loading="lazy"
                                sizes="25vw"
                                className="transition-transform duration-300 group-hover:scale-105"
                                unoptimized={article.image.startsWith('http')}
                              />
                              <ContentTagBadge tag={article.content_tag} />
                            </div>
                            <div className="py-1">
                              <div className="flex flex-col gap-2 mb-1">
                                <div className="flex items-center justify-between w-full mb-1">
                                  <span className="px-3 py-1 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                                    {article.category}
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    <SafeDate dateString={article.date} />
                                  </span>
                                </div>
                              </div>
                              <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
                                {article.title}
                              </h3>
                            </div>
                          </div>
                        </Link>
                      ) : null
                    )}
                  </div>
                )}
              </div>

              {/* Middle Column - Featured Cards */}
              <div className="col-span-6">
                <div className="space-y-2">
                  {/* First Featured Article - Large Image */}
                  {middleColumnNews[0] && middleColumnNews[0].url && (
                    <Link href={middleColumnNews[0].url} className="group block">
                      <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        <div className="relative aspect-video overflow-hidden">
                          <Image
                            src={middleColumnNews[0].image}
                            alt={middleColumnNews[0].title}
                            fill
                            priority
                            sizes="(max-width: 1280px) 50vw, 640px"
                            className="transition-transform duration-300 group-hover:scale-105"
                            unoptimized={middleColumnNews[0].image.startsWith('http')}
                          />
                          <ContentTagBadge tag={middleColumnNews[0].content_tag} />
                        </div>
                        <div className="p-2">
                          <div className="flex items-center justify-between w-full mb-1">
                            <span className="px-3 py-1 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                              {middleColumnNews[0].category}
                            </span>
                            <span className="text-xs text-gray-500">
                              <SafeDate dateString={middleColumnNews[0].date} />
                            </span>
                          </div>
                          <h3 className="text-lg md:text-lg font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors line-clamp-2">
                            {middleColumnNews[0].title}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  )}

                  {/* Second Featured Article - Small Thumbnail with Text */}
                  {middleColumnNews[1] && middleColumnNews[1].url && (
                    <Link href={middleColumnNews[1].url} className="group block">
                      <div className="bg-white overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        <div className="p-2 flex gap-4 items-start">
                          <div className="relative w-32 aspect-video shrink-0 overflow-hidden">
                            <Image
                              src={middleColumnNews[1].image}
                              alt={middleColumnNews[1].title}
                              fill
                              loading="lazy"
                              sizes="128px"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                              unoptimized={middleColumnNews[1].image.startsWith('http')}
                            />
                            <ContentTagBadge tag={middleColumnNews[1].content_tag} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between w-full mb-1">
                              <span className="px-3 py-1 bg-white border border-[#00A7B5]/50 text-[#00A7B5] text-xs font-semibold rounded">
                                {middleColumnNews[1].category}
                              </span>
                              <span className="text-xs text-gray-500">
                                <SafeDate dateString={middleColumnNews[1].date} />
                              </span>
                            </div>
                            <h3 className="text-lg md:text-lg font-bold text-gray-900 group-hover:text-[#00A7B5] transition-colors">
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
                      {trendingNews.map((item, index) => 
                        item.url ? (
                          <Link
                            key={`desktop-trending-${index}-${item.id}`}
                            href={item.url}
                            className="flex gap-3 bg-white rounded-lg px-1 py-2 hover:shadow-lg transition-shadow duration-300 group"
                          >
                            <div className="relative w-24 aspect-video shrink-0 overflow-hidden">
                              <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                loading="lazy"
                                sizes="96px"
                                className="object-cover transition-transform duration-300 group-hover:scale-110"
                                unoptimized={item.image.startsWith('http')}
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
                        ) : null
                      )}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-gray-500">
                      <p>No trending news available</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Read More Button - Desktop */}
            {showReadMore && (
              <div className="flex justify-center mt-6">
                <Link
                  href={readMoreUrl}
                  className="px-4 py-1.5 sm:px-6 sm:py-2 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#00A7B5] transition-colors"
                >
                  Read More
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default NewsGridSection;