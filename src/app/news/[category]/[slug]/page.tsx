import { newsApi } from '@/services/api/news.api';
import { notFound, redirect } from 'next/navigation';
import TextContentLayout from '@/components/content-layouts/TextContentLayout';

export const revalidate = 60; // ISR: revalidate every 60 seconds

interface NewsDetailPageProps {
  params: Promise<{ category: string; slug: string }>;
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { category, slug } = await params;


  try {
    // Fetch news by slug
    const news = await newsApi.getNewsBySlug(slug);


    // Verify news is published
    if (news.status !== 'published') {
      notFound();
    }

    // Verify news belongs to this category (case-insensitive)
    // Priority: Check subsections first, then sections
    const categoryLower = category.toLowerCase();
    const belongsToCategory = 
      // Priority 1: Check if category matches a subsection
      news.subsections?.some(ss => ss.slug.toLowerCase() === categoryLower) ||
      // Priority 2: Fallback to checking sections
      news.sections.some(s => s.slug.toLowerCase() === categoryLower);

    if (!belongsToCategory) {
      // Article moved to a different section/subsection — redirect to correct URL
      const correctCategory =
        news.subsections?.[0]?.slug || news.sections?.[0]?.slug;
      if (correctCategory) {
        redirect(`/news/${correctCategory}/${slug}`);
      }
      notFound();
    }


    // Use reusable TextContentLayout
    return <TextContentLayout content={news} />;

  } catch (error) {
    notFound();
  }
}

// Generate metadata for SEO
export async function generateMetadata({ params }: NewsDetailPageProps) {
  const { slug } = await params;

  try {
    const news = await newsApi.getNewsBySlug(slug);
    
    // Get first text block for description
    const firstTextBlock = news.content_blocks?.find(
      block => block.block_type === 'text' || block.block_type === 'summary'
    );
    
    const description = news.seo_description || 
                       news.subtitle || 
                       firstTextBlock?.content?.replace(/<[^>]*>/g, '').slice(0, 160) || 
                       news.title;

    return {
      title: news.seo_title || `${news.title} - VOH Network`,
      description,
      keywords: news.seo_keywords,
      openGraph: {
        title: news.title,
        description,
        images: news.hero_image ? [{ url: news.hero_image }] : [],
        type: 'article',
        publishedTime: news.date,
        authors: [news.author_name],
      },
      twitter: {
        card: 'summary_large_image',
        title: news.title,
        description,
        images: news.hero_image ? [news.hero_image] : [],
      },
    };
  } catch (error) {
    return {
      title: 'News Article - VOH Network',
      description: 'Latest healthcare news and updates from VOH Network',
    };
  }
}