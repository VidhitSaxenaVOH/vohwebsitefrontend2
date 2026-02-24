'use client'
import React, { useState } from 'react';
import Image from 'next/image';

interface NewsItem {
  id: number;
  image: string;
  category: string;
  date: string;
  title: string;
}

interface PolicyAndPublicNewsSectionProps {
  title?: string;
  newsItems?: NewsItem[];
  itemsPerPage?: number;
}

const defaultNewsItems: NewsItem[] = [
  { id: 1, image: '/pharma-1.jpg', category: 'Hospitals & Providers', date: '06 Nov 2025', title: "PM Modi Unveils India's First Indigenous CAR-T Cancer" },
  { id: 2, image: '/pharma-2.jpg', category: 'Hospitals & Providers', date: '06 Nov 2025', title: "PM Modi Unveils India's First Indigenous CAR-T Cancer" },
  { id: 3, image: '/pharma-3.jpg', category: 'Hospitals & Providers', date: '06 Nov 2025', title: "PM Modi Unveils India's First Indigenous CAR-T Cancer" },
  { id: 4, image: '/pharma-4.jpg', category: 'Hospitals & Providers', date: '06 Nov 2025', title: "PM Modi Unveils India's First Indigenous CAR-T Cancer" },

  // Add more news to test
  { id: 5, image: '/pharma-1.jpg', category: 'Hospitals & Providers', date: '07 Nov 2025', title: "Health Ministry Launches New Vaccination Program" },
  { id: 6, image: '/pharma-2.jpg', category: 'Hospitals & Providers', date: '07 Nov 2025', title: "Clinical Trials for Rare Diseases Accelerate" },
  { id: 7, image: '/pharma-3.jpg', category: 'Hospitals & Providers', date: '07 Nov 2025', title: "New Guidelines for Telemedicine Issued" },
  { id: 8, image: '/pharma-4.jpg', category: 'Hospitals & Providers', date: '07 Nov 2025', title: "AI in Healthcare Diagnostics Advances Rapidly" },

  // Add more news to test
  { id: 9, image: '/pharma-1.jpg', category: 'Hospitals & Providers', date: '07 Nov 2025', title: "Health Ministry Launches New Vaccination Program" },
  { id: 10, image: '/pharma-2.jpg', category: 'Hospitals & Providers', date: '07 Nov 2025', title: "Clinical Trials for Rare Diseases Accelerate" },
  { id: 11, image: '/pharma-3.jpg', category: 'Hospitals & Providers', date: '07 Nov 2025', title: "New Guidelines for Telemedicine Issued" },
  { id: 12, image: '/pharma-4.jpg', category: 'Hospitals & Providers', date: '07 Nov 2025', title: "AI in Healthcare Diagnostics Advances Rapidly" },
];

const PolicyAndPublicNewsSection: React.FC<PolicyAndPublicNewsSectionProps> = ({
  title = 'POLICY & PUBLIC HEALTH',
  newsItems = defaultNewsItems,
  itemsPerPage = 4,
}) => {
  const [displayedItems, setDisplayedItems] = useState(itemsPerPage);

  const isAllDisplayed = displayedItems >= newsItems.length;

  const handleButtonClick = () => {
    if (isAllDisplayed) {
      // VIEW LESS → Reset to initial
      setDisplayedItems(itemsPerPage);
    } else {
      // LOAD MORE → Add next 4 items
      setDisplayedItems(prev => Math.min(prev + itemsPerPage, newsItems.length));
    }
  };

  const itemsToShow = newsItems.slice(0, displayedItems);

  return (
    <section className="w-full py-6 md:py-6 lg:py-8 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#5D5D5D] text-center mb-6 md:mb-8 lg:mb-10">
          {title}
        </h2>

        {/* News Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-8 md:mb-12">
          {itemsToShow.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>

        {/* Load More / View Less Button */}
        <div className="flex justify-center">
          <button
            onClick={handleButtonClick}
            className="px-12 py-3 bg-[#5D5D5D] hover:bg-gray-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            {isAllDisplayed ? 'View Less' : 'Load More'}
          </button>
        </div>

      </div>
    </section>
  );
};

interface NewsCardProps {
  item: NewsItem;
}

const NewsCard: React.FC<NewsCardProps> = ({ item }) => {
  return (
    <article className="group cursor-pointer">
      {/* Image Container */}
      <div className="relative w-full aspect-4/3 mb-4 rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>

      {/* Category and Date */}
      <div className="flex flex-wrap justify-between gap-2 mb-3">
        <span className="inline-block px-3 py-1 bg-white border-2 border-[#00A7B5] text-[#00A7B5] text-xs font-semibold rounded">
          {item.category}
        </span>
        <span className="text-gray-600 text-sm">Date {item.date}</span>
      </div>

      {/* Title */}
      <h3 className="text-[#363030] font-semibold text-base md:text-lg leading-snug group-hover:text-teal-600 transition-colors duration-300">
        {item.title}
      </h3>
    </article>
  );
};

export default PolicyAndPublicNewsSection;
