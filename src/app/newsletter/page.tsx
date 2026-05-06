import { newsletterApi } from '@/services/api/newsletter.api';
import type { Newsletter } from '@/types/newsletter.types';
import NewsletterListClient from './components/NewsletterListClient';

export const revalidate = 60;

export const metadata = {
  title: 'Newsletter - VOH Network',
  description: 'Stay informed with VOH Network newsletters — published daily, weekly, and monthly.',
};

export default async function NewsletterPage() {
  let newsletters: Newsletter[] = [];

  try {
    const data = await newsletterApi.getPublishedNewsletters({ limit: 100 });
    newsletters = data.newsletters || [];
  } catch {
    // render empty state; no crash
  }

  return (
    <section className="bg-[#EBF2F3] min-h-screen">
      <div className="max-w-full rounded-b-[20px] md:rounded-b-[40px] bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">

          {/* Heading */}
          <div className="mb-8" style={{ fontFamily: 'var(--font-ibm)' }}>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Newsletter</h1>
            <p className="text-gray-500 text-base" style={{ fontFamily: 'var(--font-poppins)' }}>
              Curated healthcare insights delivered to you — daily, weekly, and monthly.
            </p>
            <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-[#1D9AEC] to-[#1BC0A8]" />
          </div>

          {/* Client: filter + grid */}
          <NewsletterListClient newsletters={newsletters} />

        </div>
      </div>
    </section>
  );
}
