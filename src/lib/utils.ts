import { Service } from '@/types';

export function formatPrice(service: Service): string {
  switch (service.priceType) {
    case 'fixed':
      return `$${service.priceFixed}`;
    case 'from':
      return `From $${service.priceFrom}`;
    case 'range':
      return `$${service.priceFrom}–$${service.priceTo}`;
    case 'consultation':
      return 'Consultation required';
  }
}

export function formatDuration(min: number, max: number): string {
  if (min === max) return `${min} min`;
  return `${min}–${max} min`;
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    hair: 'Hair',
    nails: 'Nails',
    brows_lashes: 'Brows & Lashes',
    skin: 'Skin',
    packages: 'Packages',
  };
  return labels[category] ?? category;
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
