'use client';

import { useState } from 'react';
import { GalleryImage } from '@/types';
import PlaceholderImage from './PlaceholderImage';
import Lightbox from './Lightbox';

interface GalleryGridProps {
  images: GalleryImage[];
  columns?: 3 | 4;
  limit?: number;
}

export default function GalleryGrid({ images, columns = 3, limit }: GalleryGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(limit ?? images.length);

  const displayed = images.slice(0, visibleCount);
  const hasMore = visibleCount < images.length;

  const gridClass = columns === 4
    ? 'grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4'
    : 'grid grid-cols-2 gap-3 sm:grid-cols-3';

  return (
    <>
      <div className={gridClass}>
        {displayed.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setLightboxIndex(i)}
            className="group relative aspect-square overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label={`View image: ${img.alt}`}
          >
            <PlaceholderImage
              src={img.src}
              alt={img.alt}
              label={img.category || ''}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
            {img.isBeforeAfter && (
              <span className="absolute bottom-2 left-2 rounded bg-dark/70 px-2 py-0.5 text-xs text-white">
                Before & After
              </span>
            )}
          </button>
        ))}
      </div>

      {hasMore && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((v) => Math.min(v + 12, images.length))}
            className="rounded-full border border-light-border px-8 py-2.5 text-sm font-medium text-dark transition-colors hover:bg-cream"
          >
            Load more
          </button>
        </div>
      )}

      {lightboxIndex !== null && (
        <Lightbox
          images={displayed}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNext={() => setLightboxIndex((lightboxIndex + 1) % displayed.length)}
          onPrev={() => setLightboxIndex((lightboxIndex - 1 + displayed.length) % displayed.length)}
        />
      )}
    </>
  );
}
