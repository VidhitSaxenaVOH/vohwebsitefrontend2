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
import { notFound, redirect } from 'next/navigation';
import TextContentLayout from '@/components/content-layouts/TextContentLayout';

export const revalidate = 60; // ISR: revalidate every 60 seconds

interface VOHExclusiveArticlePageProps {
  params: Promise<{ subsection: string; slug: string }>;
}

export default async function VOHExclusiveArticlePage({ params }: VOHExclusiveArticlePageProps) {
  const { subsection, slug } = await params;


  // Fetch article by slug
  const article = await newsApi.getNewsBySlug(slug);

  if (!article) notFound();

  // Verify article is published
  if (article.status !== 'published') {
    notFound();
  }

  // Verify article belongs to VOH Exclusives section
  const isVOHExclusive = article.sections.some(
    s => s.slug.toLowerCase() === 'voh-exclusives'
  );

  if (!isVOHExclusive) {
    notFound();
  }

  // Verify article belongs to this subsection (case-insensitive)
  const subsectionLower = subsection.toLowerCase();
  // Allow section slug as fallback for articles with no subsection
  const belongsToSubsection =
    article.subsections?.some(ss => ss.slug.toLowerCase() === subsectionLower) ||
    article.sections.some(s => s.slug.toLowerCase() === subsectionLower);

  if (!belongsToSubsection) {
    const correctSubsection = article.subsections?.[0]?.slug || article.sections?.[0]?.slug;
    if (correctSubsection) {
      redirect(`/voh-exclusives/${correctSubsection}/${slug}`);
    }
    notFound();
  }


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