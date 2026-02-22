'use client';

import { siteSettings } from '@/data/settings';
import { trackGiftCardClick } from '@/lib/analytics';

export default function GiftCardButton() {
  return (
    <a
      href={siteSettings.giftCardLink}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackGiftCardClick('gift-cards-page')}
      className="inline-block rounded-full bg-dark px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-charcoal"
    >
      Buy a Gift Card
    </a>
  );
}
