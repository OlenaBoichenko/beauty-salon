export type ServiceCategory = 'hair' | 'nails' | 'brows_lashes' | 'skin' | 'packages';
export type PriceType = 'from' | 'range' | 'fixed' | 'consultation';

export interface Service {
  title: string;
  slug: string;
  category: ServiceCategory;
  shortDescription: string;
  longDescription: string;
  priceType: PriceType;
  priceFrom?: number;
  priceTo?: number;
  priceFixed?: number;
  currency: string;
  durationMin: number;
  durationMax: number;
  tags: string[];
  whatIncluded: string[];
  preparation: string;
  aftercare: string;
  contraindications?: string;
  heroImage: string;
  gallery: GalleryImage[];
  relatedServices: string[];
  bookingLink?: string;
  isFeatured: boolean;
  isActive: boolean;
}

export interface TeamMember {
  name: string;
  slug: string;
  roleTitle: string;
  specialties: string[];
  bioShort: string;
  bioLong: string;
  photo: string;
  portfolio: GalleryImage[];
  languages?: string[];
  yearsExperience?: number;
  techniques?: string[];
  bookingLink?: string;
  isFeatured: boolean;
  isActive: boolean;
}

export interface Location {
  name: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  province: string;
  postalCode: string;
  phone: string;
  email: string;
  hours: DayHours[];
  mapLink: string;
  mapEmbed: string;
  parkingNotes: string;
  transitNotes: string;
  isPrimary: boolean;
}

export interface DayHours {
  day: string;
  open: string;
  close: string;
  isClosed: boolean;
}

export interface Review {
  id: string;
  authorName: string;
  rating: number;
  text: string;
  source: string;
  date: string;
  isFeatured: boolean;
}

export interface GalleryImage {
  src: string;
  alt: string;
  category?: string;
  tags?: string[];
  isBeforeAfter?: boolean;
  beforeSrc?: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  logo: string;
  socialLinks: SocialLink[];
  primaryBookingLink: string;
  giftCardLink: string;
  showNewsletter: boolean;
  showGiftCards: boolean;
  newsletterFormAction?: string;
  seoDefaults: {
    titleSuffix: string;
    defaultDescription: string;
    ogImage: string;
  };
  tracking: {
    ga4Id?: string;
    gtmId?: string;
  };
}

export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface ConsultationFormData {
  name: string;
  email: string;
  phone?: string;
  serviceInterest: string;
  preferredTimes?: string;
  message: string;
}
