/**
 * Insights Article Detail Page
 * Path: app/insights/[slug]/page.tsx
 * 
 * All insights are text type, so we use TextContentLayout
 */

import { newsApi } from '@/services/api/news.api';
import { notFound } from 'next/navigation';
import TextContentLayout from '@/components/content-layouts/TextContentLayout';

interface InsightsArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default async function InsightsArticlePage({ params }: InsightsArticlePageProps) {
  const { slug } = await params;

  console.log('📊 Loading insights article:', slug);

  // Fetch article by slug
  const article = await newsApi.getNewsBySlug(slug);

  console.log('✅ Insights article loaded:', {
    id: article.id,
    title: article.title,
    type: article.news_type,
    sections: article.sections.map(s => s.slug)
  });

  // Verify article is published
  if (article.status !== 'published') {
    console.log('❌ Article not published');
    notFound();
  }

  // Verify article belongs to Insights section
  const isInsights = article.sections.some(
    s => s.slug.toLowerCase() === 'insights'
  );

  if (!isInsights) {
    console.log('❌ Article does not belong to Insights section');
    notFound();
  }

  console.log('✅ Rendering insights article');

  // Use reusable TextContentLayout (all insights are text type)
  return <TextContentLayout content={article} />;
}

// Generate metadata for SEO
export async function generateMetadata({ params }: InsightsArticlePageProps) {
  const { slug } = await params;

  try {
    const article = await newsApi.getNewsBySlug(slug);
    
    // Get first text block for description
    const firstTextBlock = article.content_blocks?.find(
      block => block.block_type === 'text' || block.block_type === 'summary'
    );
    
    const description = article.seo_description || 
                       article.subtitle || 
                       firstTextBlock?.content?.replace(/<[^>]*>/g, '').slice(0, 160) || 
                       article.title;

    return {
      title: article.seo_title || `${article.title} - Insights | VOH Network`,
      description,
      keywords: article.seo_keywords,
      openGraph: {
        title: article.title,
        description,
        images: article.hero_image ? [{ url: article.hero_image }] : [],
        type: 'article',
        publishedTime: article.date,
        authors: [article.author_name],
      },
      twitter: {
        card: 'summary_large_image',
        title: article.title,
        description,
        images: article.hero_image ? [article.hero_image] : [],
      },
    };
  } catch (error) {
    return {
      title: 'Insights Article - VOH Network',
      description: 'Healthcare insights and analysis from VOH Network',
    };
  }
}