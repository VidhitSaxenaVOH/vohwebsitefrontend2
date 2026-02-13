/**
 * Category News Page with API Integration
 * Path: app/news/[category]/page.tsx
 * 
 * Handles both:
 * - Section pages: /news (shows all News section content)
 * - Subsection pages: /news/breaking-news (shows Breaking News subsection)
 */

import React from "react";
import CategoryHero from "../components/CategoryHero";
import NewsGrid from "../components/NewsGrid";
import NewsTicker from "@/app/home/components/NewsTicker";
import NewsletterSubscription from "../components/NewsletterSubscription";
import WhyChooseUs from "@/app/home/components/WhyChooseUs";
import { newsApi } from "@/services/api/news.api";
import { sectionsApi } from "@/services/api/sections.api";
import { notFound } from "next/navigation";
import { transformNewsArray } from "@/lib/utils/newsTransform";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;

  console.log('🔍 Category page - slug:', category);

  // Step 1: Get all sections with subsections
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  
  // Step 2: Try to find as a section first
  const section = sectionsResponse.sections.find(
    (s) => s.slug.toLowerCase() === category.toLowerCase()
  );

  // Step 3: If not found as section, try as subsection
  let subsection = null;
  let parentSection = null;
  
  if (!section) {
    // Search through all sections for a subsection with this slug
    for (const sec of sectionsResponse.sections) {
      if (sec.subsections && sec.subsections.length > 0) {
        const foundSubsection = sec.subsections.find(
          (sub) => sub.slug.toLowerCase() === category.toLowerCase()
        );
        
        if (foundSubsection) {
          subsection = foundSubsection;
          parentSection = sec;
          console.log('✅ Found as subsection:', subsection.name, 'under', parentSection.name);
          break;
        }
      }
    }
  } else {
    console.log('✅ Found as section:', section.name);
  }

  // If neither section nor subsection found
  if (!section && !subsection) {
    console.error('❌ Category not found:', category);
    notFound();
  }

  // Step 4: Fetch news based on whether it's a section or subsection
  let allNews;
  let pageTitle;

  if (subsection && parentSection) {
    // It's a subsection - fetch news by subsection
    console.log('📰 Fetching news for subsection:', subsection.id);
    const newsResponse = await newsApi.getNewsBySubsection(subsection.id, {
      limit: 20,
      status: 'published'
    });
    allNews = newsResponse.news;
    pageTitle = subsection.name;
  } else if (section) {
    // It's a section - fetch news by section
    console.log('📰 Fetching news for section:', section.id);
    const newsResponse = await newsApi.getNewsBySection(section.id, {
      limit: 20,
      status: 'published'
    });
    allNews = newsResponse.news;
    pageTitle = section.name;
  }

  // If no news found
  if (!allNews || allNews.length === 0) {
    return (
      <>
        <NewsTicker />
        <NewsletterSubscription />
        <section className="bg-[#EBF2F3] overflow-hidden rounded-b-[40px]">
          <div className="bg-white">
            <div className="max-w-6xl mx-auto px-4 py-20 text-center">
              <h1 
                className="text-[56px] text-[#5D5D5D] font-bold mb-4 uppercase" 
                style={{ fontFamily: "var(--font-poppins)" }}
              >
                {pageTitle}
              </h1>
              <p className="text-gray-500 text-xl">No news available yet.</p>
            </div>
            <WhyChooseUs />
          </div>
        </section>
      </>
    );
  }

  console.log('✅ Fetched', allNews.length, 'news articles');

  // Fetch trending news for sidebar
  console.log('📰 Fetching trending news...');
  const trendingResponse = await newsApi.getTrendingNews(4, category);
  console.log('Tred', trendingResponse);
// HARD FILTER trending here
const trendingNews = trendingResponse.news
  .filter((item) => item.is_trending)
  .slice(0, 4);

  console.log('✅ Trending news:', trendingNews.length, 'articles');

  // Transform API data to component format
  // Pass pageTitle so subsection pages show correct category name
  const transformedNews = transformNewsArray(allNews, pageTitle);
  const transformedTrending = transformNewsArray(trendingNews); // Don't override category for trending

  // Split news data
  const heroNews = transformedNews[0];           // First item for hero
  const gridNews = transformedNews.slice(1);     // Rest for grid (no need to skip for related news)

  console.log('📊 Data split:', {
    hero: heroNews ? 'Yes' : 'No',
    trending: transformedTrending.length,
    grid: gridNews.length,
    category: pageTitle  // ← This should now show "Finance" for subsections
  });

  return (
    <>
      <section className="bg-[#EBF2F3] overflow-hidden rounded-b-[40px]">
        <div className="bg-white">
          <NewsTicker />
          <NewsletterSubscription />
          <div className="max-w-6xl mx-auto px-4 py-4">

            {/* Category Title */}
            <h1 
              className="text-[56px] text-[#5D5D5D] font-bold text-center mb-8 uppercase" 
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              {pageTitle}
            </h1>

            <div 
              className="grid grid-cols-1 lg:grid-cols-3 gap-10" 
              style={{ fontFamily: "var(--font-ibm)" }}
            >

              {/* Left Side — HERO NEWS (spans 2 columns) */}
              <div className="lg:col-span-2">
                <CategoryHero item={heroNews} />
              </div>

              {/* Right Side — Trending News */}
              <div className="lg:col-span-1">
                <div className="sticky top-4">
                  <div className="bg-gray-800 rounded-t-lg">
                    <h2 className="text-white text-xl font-bold px-4 py-3">
                      Trending News
                    </h2>
                  </div>
                  <div className="bg-white rounded-b-lg shadow-lg">
                    {transformedTrending.length > 0 ? (
                      <div className="divide-y divide-gray-200">
                        {transformedTrending.map((item: { id: React.Key | null | undefined; url: string | undefined; image: string | Blob | undefined; title: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; category: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; }) => (
                          <a
                            key={item.id}
                            href={item.url}
                            className="flex gap-3 p-4 hover:bg-gray-50 transition-colors group"
                          >
                            <div className="relative w-28 h-20 shrink-0 overflow-hidden rounded bg-gray-100">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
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
                          </a>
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

            {/* Bottom News Grid */}
            {gridNews.length > 0 && (
              <div className="">
                <NewsGrid items={gridNews} />
              </div>
            )}
          </div>

          <WhyChooseUs />
        </div>
      </section>
    </>
  );
}

// Generate metadata for SEO
export async function generateMetadata({ params }: CategoryPageProps) {
  const { category } = await params;

  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  
  // Try section first
  // eslint-disable-next-line prefer-const
  let section = sectionsResponse.sections.find(
    (s) => s.slug.toLowerCase() === category.toLowerCase()
  );

  // Try subsection
  let subsection = null;
  if (!section) {
    for (const sec of sectionsResponse.sections) {
      if (sec.subsections && sec.subsections.length > 0) {
        const foundSubsection = sec.subsections.find(
          (sub) => sub.slug.toLowerCase() === category.toLowerCase()
        );
        if (foundSubsection) {
          subsection = foundSubsection;
          break;
        }
      }
    }
  }

  const title = section?.name || subsection?.name || 'Category Not Found';

  return {
    title: `${title} - VOH Network`,
    description: `Latest news and updates in ${title} from Voice of Healthcare`,
    openGraph: {
      title: `${title} News`,
      description: `Latest ${title} news and updates`,
    },
  };
}

// Generate static params for build time
export async function generateStaticParams() {
  const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: true });
  
  const params: { category: string; }[] = [];

  // Add all sections
  sectionsResponse.sections.forEach((section) => {
    params.push({
      category: section.slug,
    });

    // Add all subsections
    if (section.subsections && section.subsections.length > 0) {
      section.subsections.forEach((subsection) => {
        params.push({
          category: subsection.slug,
        });
      });
    }
  });

  console.log('📋 Generated static params:', params.length, 'routes');
  
  return params;
}