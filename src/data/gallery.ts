import { GalleryImage } from '@/types';

export const galleryImages: GalleryImage[] = [
  { src: '/images/gallery/balayage-1.jpg', alt: 'Warm caramel balayage on brunette hair', category: 'hair', tags: ['Color', 'Balayage'] },
  { src: '/images/gallery/balayage-2.jpg', alt: 'Blonde balayage highlights on medium-length hair', category: 'hair', tags: ['Color', 'Balayage'] },
  { src: '/images/gallery/balayage-3.jpg', alt: 'Caramel balayage on dark brown hair', category: 'hair', tags: ['Color', 'Balayage'] },
  { src: '/images/gallery/haircut-1.jpg', alt: 'Layered haircut with movement and volume', category: 'hair', tags: ['Cut'] },
  { src: '/images/gallery/haircut-2.jpg', alt: 'Sleek bob haircut with blunt ends', category: 'hair', tags: ['Cut'] },
  { src: '/images/gallery/manicure-1.jpg', alt: 'Classic manicure with glossy red polish', category: 'nails', tags: ['Nails'] },
  { src: '/images/gallery/gel-1.jpg', alt: 'Gel manicure with pink ombre effect', category: 'nails', tags: ['Nails', 'Gel'] },
  { src: '/images/gallery/nailart-1.jpg', alt: 'Hand-painted floral nail art on nude base', category: 'nails', tags: ['Nails', 'Creative'] },
  { src: '/images/gallery/brows-1.jpg', alt: 'Freshly shaped and tinted brows', category: 'brows_lashes', tags: ['Brows'] },
  { src: '/images/gallery/lash-1.jpg', alt: 'Lash lift showing natural curl enhancement', category: 'brows_lashes', tags: ['Lashes'], isBeforeAfter: true },
  { src: '/images/gallery/facial-1.jpg', alt: 'Relaxing facial treatment with sheet mask', category: 'skin', tags: ['Facial'] },
  { src: '/images/gallery/bridal-1.jpg', alt: 'Bridal hair styling — romantic updo in progress', category: 'hair', tags: ['Bridal', 'Style'] },
  { src: '/images/gallery/bridal-2.jpg', alt: 'Finished bridal updo with floral accents', category: 'hair', tags: ['Bridal', 'Style'] },
  { src: '/images/gallery/isabelle-work-1.jpg', alt: 'Balayage by Isabelle — warm caramel tones', category: 'hair', tags: ['Color', 'Balayage'] },
  { src: '/images/gallery/isabelle-work-2.jpg', alt: 'Platinum blonde transformation by Isabelle', category: 'hair', tags: ['Color'] },
  { src: '/images/gallery/anika-work-1.jpg', alt: 'Curly hair cut shaped by Anika', category: 'hair', tags: ['Cut', 'Curly'] },
  { src: '/images/gallery/sophie-work-1.jpg', alt: 'Floral gel nail art by Sophie', category: 'nails', tags: ['Nails', 'Creative'] },
  { src: '/images/gallery/elena-work-1.jpg', alt: 'Brow shaping transformation by Elena', category: 'brows_lashes', tags: ['Brows'] },
  { src: '/images/gallery/maya-work-1.jpg', alt: 'Glowing skin result after facial by Maya', category: 'skin', tags: ['Facial'] },
  { src: '/images/gallery/salon-interior-1.jpg', alt: 'Lumière Beauty Studio interior — styling stations', category: 'salon', tags: ['Salon'] },
  { src: '/images/gallery/salon-interior-2.jpg', alt: 'Nail station with natural light', category: 'salon', tags: ['Salon'] },
  { src: '/images/gallery/salon-interior-3.jpg', alt: 'Relaxation area with warm lighting', category: 'salon', tags: ['Salon'] },
];

export function getGalleryByCategory(category?: string): GalleryImage[] {
  if (!category || category === 'all') return galleryImages;
  return galleryImages.filter(img => img.category === category);
}

export function getGalleryByTag(tag: string): GalleryImage[] {
  return galleryImages.filter(img => img.tags?.includes(tag));
}

export function getAllGalleryTags(): string[] {
  const tags = new Set<string>();
  galleryImages.forEach(img => img.tags?.forEach(t => tags.add(t)));
  return Array.from(tags).sort();
}

export function getAllGalleryCategories(): string[] {
  const cats = new Set<string>();
  galleryImages.forEach(img => {
    if (img.category) cats.add(img.category);
  });
  return Array.from(cats).sort();
}
