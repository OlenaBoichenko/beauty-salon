import type { Metadata } from 'next';
import { siteSettings } from '@/data/settings';
import { redirect } from 'next/navigation';
import Accordion from '@/components/Accordion';
import GiftCardButton from './GiftCardButton';

export const metadata: Metadata = {
  title: 'Gift Cards',
  description: 'Purchase a Lumière Beauty Studio gift card for someone special. Available in any amount, redeemable for all services.',
};

const faqItems = [
  {
    title: 'What amounts are available?',
    content: 'Gift cards are available in any custom amount starting from $25. You can also choose from our preset options of $50, $100, $150, and $250.',
  },
  {
    title: 'How are gift cards delivered?',
    content: 'Digital gift cards are sent instantly via email to the recipient. Physical gift cards are available for purchase in-salon and come in a beautiful presentation envelope.',
  },
  {
    title: 'Do gift cards expire?',
    content: 'No, Lumière gift cards never expire. They can be used towards any service or product at our studio.',
  },
  {
    title: 'Can gift cards be used for any service?',
    content: 'Yes, gift cards are redeemable for all services at Lumière Beauty Studio, including hair, nails, brows, lashes, facials, and packages.',
  },
  {
    title: 'What if the service costs more than the gift card value?',
    content: 'If your chosen service exceeds the gift card balance, you can pay the difference with any accepted payment method. Any remaining balance stays on the card for future visits.',
  },
];

export default function GiftCardsPage() {
  if (!siteSettings.showGiftCards) redirect('/');

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-dark">Gift Cards</h1>
        <p className="mt-3 text-lg text-charcoal/70">
          Give the gift of self-care. A Lumière gift card is the perfect way to treat someone special — or yourself.
        </p>
      </div>

      <div className="mt-10 rounded-2xl bg-cream p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold text-dark">Purchase a Gift Card</h2>
        <p className="mt-3 text-charcoal/70">
          Available in any amount. Digital cards delivered instantly by email. Physical cards available in-salon.
        </p>
        <div className="mt-6">
          <GiftCardButton />
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-dark">Frequently Asked Questions</h2>
        <div className="mt-6">
          <Accordion items={faqItems} />
        </div>
      </div>
    </div>
  );
}
