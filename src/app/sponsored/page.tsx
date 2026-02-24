import { newsApi } from '@/services/api/news.api';
import { sectionsApi } from '@/services/api/sections.api';
import { transformNewsArray } from '@/lib/utils/newsTransform';
import SponsoredClient from './components/SponsoredClient';

export default async function SponsoredPage() {
  let articles: ReturnType<typeof transformNewsArray> = [];

  try {
    const sectionsResponse = await sectionsApi.getAllSections({ include_subsections: false });
    const sponsoredSection = (sectionsResponse.sections ?? []).find(
      (s) => s.slug.toLowerCase() === 'sponsored'
    );

    if (sponsoredSection) {
      const data = await newsApi.getNewsBySection(sponsoredSection.id, {
        limit: 20,
        status: 'published',
      });
      articles = transformNewsArray(data.news, 'Sponsored');
    }
  } catch {
    // render with empty articles — client handles gracefully
  }

  return <SponsoredClient articles={articles} />;
}

export async function generateMetadata() {
  return {
    title: 'Sponsored Content | Voice of Healthcare',
    description: 'Explore sponsored healthcare stories, brand features, and expert content on Voice of Healthcare.',
    openGraph: {
      title: 'Sponsored Content - Voice of Healthcare',
      description: 'Sponsored healthcare stories and brand features.',
    },
  };
}
