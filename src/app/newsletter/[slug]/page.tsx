import { newsletterApi } from '@/services/api/newsletter.api';
import { notFound } from 'next/navigation';
import NewsletterDetailClient from './NewsletterDetailClient';

export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function NewsletterDetailPage({ params }: Props) {
  const { slug } = await params;

  try {
    const newsletter = await newsletterApi.getNewsletterBySlug(slug);

    if (newsletter.status !== 'published') {
      notFound();
    }

    return <NewsletterDetailClient newsletter={newsletter} />;
  } catch {
    notFound();
  }
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;

  try {
    const newsletter = await newsletterApi.getNewsletterBySlug(slug);

    const description =
      newsletter.seo_description ||
      newsletter.description ||
      newsletter.subtitle ||
      newsletter.title;

    return {
      title: newsletter.seo_title || `${newsletter.title} - VOH Network`,
      description,
      keywords: newsletter.seo_keywords,
      openGraph: {
        title: newsletter.title,
        description,
        images: newsletter.hero_image ? [{ url: newsletter.hero_image }] : [],
        type: 'article',
        publishedTime: newsletter.published_at || newsletter.date,
      },
      twitter: {
        card: 'summary_large_image',
        title: newsletter.title,
        description,
        images: newsletter.hero_image ? [newsletter.hero_image] : [],
      },
    };
  } catch {
    return {
      title: 'Newsletter - VOH Network',
      description: 'VOH Network Newsletter',
    };
  }
}
