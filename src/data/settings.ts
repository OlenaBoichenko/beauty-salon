import { SiteSettings } from '@/types';

export const siteSettings: SiteSettings = {
  brandName: 'Lumière Beauty Studio',
  tagline: 'Where artistry meets self-care',
  logo: '/images/logo.svg',
  socialLinks: [
    { platform: 'instagram', url: 'https://instagram.com/lumierebeautyvancouver', label: 'Follow us on Instagram' },
    { platform: 'facebook', url: 'https://facebook.com/lumierebeautyvancouver', label: 'Like us on Facebook' },
    { platform: 'tiktok', url: 'https://tiktok.com/@lumierebeautyvancouver', label: 'Watch us on TikTok' },
  ],
  primaryBookingLink: 'https://booking.example.com/lumiere-beauty',
  giftCardLink: 'https://giftcards.example.com/lumiere-beauty',
  showNewsletter: true,
  showGiftCards: true,
  newsletterFormAction: '#',
  seoDefaults: {
    titleSuffix: ' | Lumière Beauty Studio — Vancouver, BC',
    defaultDescription: 'Lumière Beauty Studio in Vancouver, BC offers premium hair, nails, brows, lashes, and skincare services. Book your appointment today.',
    ogImage: '/images/og-default.jpg',
  },
  tracking: {
    ga4Id: 'G-XXXXXXXXXX',
  },
};
