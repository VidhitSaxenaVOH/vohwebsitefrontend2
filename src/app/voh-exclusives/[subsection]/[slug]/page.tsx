/**
 * VOH Exclusives Article Detail Page
 * Path: app/voh-exclusives/[subsection]/[slug]/page.tsx
 * 
 * Shared route for all VOH Exclusives subsections:
 * - brands-in-focus
 * - idea-leader
 * - listicles
 * - editorials
 * - expert-speaks
 * 
 * All use TextContentLayout (text-based content)
 */

import { newsApi } from '@/services/api/news.api';
import { notFound } from 'next/navigation';
import TextContentLayout from '@/components/content-layouts/TextContentLayout';

interface VOHExclusiveArticlePageProps {
  params: Promise<{ subsection: string; slug: string }>;
}

export default async function VOHExclusiveArticlePage({ params }: VOHExclusiveArticlePageProps) {
  const { subsection, slug } = await params;

  console.log('📊 Loading VOH Exclusive article:', { subsection, slug });

  // Fetch article by slug
  const article = await newsApi.getNewsBySlug(slug);

  console.log('✅ Article loaded:', {
    id: article.id,
    title: article.title,
    type: article.news_type,
    sections: article.sections.map(s => s.slug),
    subsections: article.subsections?.map(ss => ss.slug)
  });

  // Verify article is published
  if (article.status !== 'published') {
    console.log('❌ Article not published');
    notFound();
  }

  // Verify article belongs to VOH Exclusives section
  const isVOHExclusive = article.sections.some(
    s => s.slug.toLowerCase() === 'voh-exclusives'
  );

  if (!isVOHExclusive) {
    console.log('❌ Article does not belong to VOH Exclusives section');
    notFound();
  }

  // Verify article belongs to this subsection (case-insensitive)
  const subsectionLower = subsection.toLowerCase();
  const belongsToSubsection = article.subsections?.some(
    ss => ss.slug.toLowerCase() === subsectionLower
  );

  if (!belongsToSubsection) {
    console.log('❌ Article does not belong to subsection:', subsection);
    console.log('   Article subsections:', article.subsections?.map(ss => ss.slug));
    notFound();
  }

  console.log('✅ Rendering VOH Exclusive article');

  // All VOH Exclusives use TextContentLayout (text-based)
  return <TextContentLayout content={article} />;
}

// Generate metadata for SEO
export async function generateMetadata({ params }: VOHExclusiveArticlePageProps) {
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

    // Get subsection name for context
    const subsectionName = article.subsections && article.subsections.length > 0
      ? article.subsections[0].name
      : 'VOH Exclusives';

    return {
      title: article.seo_title || `${article.title} - ${subsectionName} | VOH Network`,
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
      title: 'VOH Exclusives Article - VOH Network',
      description: 'Exclusive healthcare content from Voice of Healthcare',
    };
  }
}