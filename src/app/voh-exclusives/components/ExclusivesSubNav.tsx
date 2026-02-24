'use client';

import React, { useState, useEffect } from 'react';

const navItems = [
  { label: 'Listicles', href: '#listicles', id: 'listicles' },
  { label: 'Brand in Focus', href: '#brand-in-focus', id: 'brand-in-focus' },
  { label: 'Idea Leader', href: '#idea-leader', id: 'idea-leader' },
  { label: 'Editorials', href: '#editorials', id: 'editorials' },
  { label: 'Knowledge Hub', href: '#knowledge-hub', id: 'knowledge-hub' },
  { label: 'Insights', href: '#insights', id: 'insights' },
];

export default function ExclusivesSubNav() {
  const [activeId, setActiveId] = useState<string>('');
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsSticky(window.scrollY > 300);

      // Determine active section
      for (const item of [...navItems].reverse()) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveId(item.id);
            return;
          }
        }
      }
      setActiveId('');
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isSticky
          ? 'bg-white/95 backdrop-blur-sm shadow-md border-b border-gray-100'
          : 'bg-white border-b border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`relative shrink-0 px-4 py-3 text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                activeId === item.id
                  ? 'text-[#00A7B5]'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              {item.label}
              {/* Active underline */}
              <span
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-[#00A7B5] rounded-full transition-all duration-300 ${
                  activeId === item.id ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
