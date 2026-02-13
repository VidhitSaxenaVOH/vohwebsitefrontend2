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
import { notFound } from 'next/navigation';
import VideoContentLayout from '@/components/content-layouts/VideoContentLayout';

interface PodcastVideoPageProps {
  params: Promise<{ subsection: string; slug: string }>;
}

export default async function VOHTVVideoPage({ params }: PodcastVideoPageProps) {
  const { subsection, slug } = await params;

  console.log('📊 Loading VOH-TV video:', { subsection, slug });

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

  // Verify article belongs to VOH-TV section
  const isVOHTV = article.sections.some(
    s => s.slug.toLowerCase() === 'podcast'
  );

  if (!isVOHTV) {
    console.log('❌ Article does not belong to VOH-TV section');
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

  // Verify this is a video type article
  if (article.news_type !== 'video') {
    console.log('⚠️ Warning: Article is not a video type, but rendering with VideoContentLayout');
  }

  console.log('✅ Rendering VOH-TV video with VideoContentLayout');

  // All VOH-TV content uses VideoContentLayout
  return <VideoContentLayout content={article} />;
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