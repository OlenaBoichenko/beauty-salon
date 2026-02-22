'use client';

import { useState, useMemo } from 'react';
import { GalleryImage } from '@/types';
import { getCategoryLabel } from '@/lib/utils';
import GalleryGrid from '@/components/GalleryGrid';

interface GalleryPageClientProps {
  images: GalleryImage[];
  categories: string[];
}

export default function GalleryPageClient({ images, categories }: GalleryPageClientProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return images;
    return images.filter(img => img.category === selectedCategory);
  }, [images, selectedCategory]);

  return (
    <>
      <div className="mt-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter gallery by category">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            selectedCategory === 'all'
              ? 'bg-dark text-white'
              : 'border border-light-border text-charcoal/70 hover:bg-cream'
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              selectedCategory === cat
                ? 'bg-dark text-white'
                : 'border border-light-border text-charcoal/70 hover:bg-cream'
            }`}
          >
            {getCategoryLabel(cat)}
          </button>
        ))}
      </div>

      <div className="mt-10">
        <GalleryGrid images={filtered} columns={4} limit={12} />
      </div>
    </>
  );
}
