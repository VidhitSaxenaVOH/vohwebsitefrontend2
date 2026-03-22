import Image from 'next/image';
import Link from 'next/link';
import SafeDate from '@/app/components/SafeDate';

interface NewsItem {
  id: number;
  title: string;
  category: string;
  date: string;
  image: string;
  url: string;
}

interface DailyBroadcastPreviewProps {
  articles: NewsItem[];
}

const DailyBroadcastPreview = ({ articles }: DailyBroadcastPreviewProps) => {
  if (!articles || articles.length === 0) return null;

  const items = articles.slice(0, 3);

  return (
    <section className="bg-[#EBF2F3]">
      <div className="max-w-full bg-white rounded-b-[20px] md:rounded-b-[40px]">
        <div className="py-8 md:py-8 max-w-7xl mx-auto px-4">

        <div className="text-center mb-8 md:mb-10">
            <h2
              className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[42px] uppercase font-extrabold text-[#5D5D5D] tracking-wide"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              Daily Broadcast
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {items.map((video) => (
              <Link key={video.id} href={video.url} className="flex flex-col group">
                <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-md">
                  <Image
                    src={video.image}
                    alt={video.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-[#FF0000] rounded-full flex items-center justify-center group-hover:bg-[#CC0000] transition-colors">
                      <svg className="w-5 h-5 md:w-6 md:h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 mt-4">
                  <p className="text-xs md:text-sm text-[#5D5D5D]" style={{ fontFamily: 'var(--font-poppins)' }}>
                    <SafeDate dateString={video.date} />
                  </p>
                  <h3
                    className="text-base md:text-lg font-bold text-[#363030] leading-snug line-clamp-2 group-hover:text-[#03A8BF] transition-colors"
                    style={{ fontFamily: 'var(--font-ibm)' }}
                  >
                    {video.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex justify-center mt-10 md:mt-14">
            <Link
              href="/voh-tv/daily-broadcast"
              className="px-4 py-1.5 sm:px-6 sm:py-2 bg-[#363030] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#00A7B5] transition-colors"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              View More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DailyBroadcastPreview;
