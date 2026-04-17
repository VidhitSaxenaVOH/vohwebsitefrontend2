import WhyChooseUs from '../home/components/WhyChooseUs'
import Heading from '../podcast/components/Heading'
import Stories from './components/Stories'
import { newsApi } from '@/services/api/news.api'

export const dynamic = 'force-dynamic';

interface WebStory {
  id: number
  title: string
  image: string
  ctaUrl: string
  ctaText: string
}

export default async function WebStoriesPage() {
  const webStoriesData = await newsApi.getWebStories({ status: 'published', limit: 100 })

  const stories: WebStory[] = webStoriesData.web_stories
    .map((story) => {
      if (!story.title || !story.hero_image) return null
      const ctaBlock = story.content_blocks?.find((b) => b.block_type === 'cta')
      const metadata = ctaBlock?.metadata as { url?: string; button_text?: string } | undefined
      return {
        id: story.id,
        title: story.title,
        image: story.hero_image as string,
        ctaUrl: metadata?.url || '#',
        ctaText: metadata?.button_text || 'Read More',
      }
    })
    .filter((s): s is WebStory => s !== null)

  return (
    <section className='pt-2'>
      <Heading title="WEB STORIES" />
      <Stories stories={stories} />
      <WhyChooseUs />
    </section>
  )
}
