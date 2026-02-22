import type { Metadata } from 'next';
import { galleryImages, getAllGalleryCategories } from '@/data/gallery';
import GalleryPageClient from './GalleryPageClient';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Browse our gallery of hair, nails, brows, lashes, and skincare transformations at Lumière Beauty Studio in Vancouver.',
};

export default function GalleryPage() {
  const categories = getAllGalleryCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-dark">Gallery</h1>
        <p className="mt-3 text-muted">
          A collection of our favourite transformations, styles, and artistry from the Lumière studio.
        </p>
      </div>
      <GalleryPageClient images={galleryImages} categories={categories} />
    </div>
  );
}
