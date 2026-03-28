/**
 * VOH-TV Video Detail Page
 * Path: app/voh-tv/[subsection]/[slug]/page.tsx
 * 
 * Shared route for VOH-TV subsections:
 * - daily-broadcast
 * - expert-speaks
 * 
 * All use VideoContentLayout (video-based content)
 */

import { newsApi } from '@/services/api/news.api';
import { notFound, redirect } from 'next/navigation';
import VideoContentLayout from '@/components/content-layouts/VideoContentLayout';
import Partners from '@/components/events/OneUp/Template/Template1/Partners';
import PartnershipOpportunities from '@/app/home/components/PartnershipOpportunities';

export const revalidate = 60; // ISR: revalidate every 60 seconds

interface PodcastVideoPageProps {
  params: Promise<{ subsection: string; slug: string }>;
}

export default async function VOHTVVideoPage({ params }: PodcastVideoPageProps) {
  const { subsection, slug } = await params;


  // Fetch article by slug
  const article = await newsApi.getNewsBySlug(slug);

  if (!article) notFound();

  // Verify article is published
  if (article.status !== 'published') {
    notFound();
  }

  // Verify article belongs to VOH-TV section
  const isVOHTV = article.sections.some(
    s => s.slug.toLowerCase() === 'podcast'
  );

  if (!isVOHTV) {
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
      redirect(`/podcast/${correctSubsection}/${slug}`);
    }
    notFound();
  }

  // Verify this is a video type article
  if (article.news_type !== 'video') {
  }


  // All VOH-TV content uses VideoContentLayout
  return (
    <>
    <VideoContentLayout content={article} />
    <PartnershipOpportunities />
    </>
  );
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PodcastVideoPageProps) {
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
      : 'Podcast';

    return {
      title: article.seo_title || `${article.title} - ${subsectionName} | VOH Network`,
      description,
      keywords: article.seo_keywords,
      openGraph: {
        title: article.title,
        description,
        images: article.hero_image ? [{ url: article.hero_image }] : [],
        type: 'video.other',
        publishedTime: article.date,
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
      title: 'VOH-TV Video - VOH Network',
      description: 'Watch exclusive healthcare video content from Voice of Healthcare',
    };
  }
}