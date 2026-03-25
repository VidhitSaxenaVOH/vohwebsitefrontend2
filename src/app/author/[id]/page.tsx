/**
 * Author Stories Page - Server Component
 * Route: /author/[id]
 * Fetches all published stories by a given author_id
 */

export const revalidate = 60;

import { newsApi } from '@/services/api/news.api';
import AuthorStoriesClient from './AuthorStoriesClient';
import { notFound } from 'next/navigation';

interface AuthorPageProps {
  params: Promise<{ id: string }>;
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { id } = await params;

  let data;
  try {
    data = await newsApi.getNewsByAuthor({
      author_id: id,
      status: 'published',
      limit: 100,
    });
  } catch {
    notFound();
  }

  if (!data || data.news.length === 0) {
    notFound();
  }

  const authorName = data.news[0].author_name;

  return (
    <AuthorStoriesClient
      authorName={authorName}
      initialStories={data.news}
      total={data.total}
    />
  );
}
