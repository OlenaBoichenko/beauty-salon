import type { Metadata } from 'next';
import Link from 'next/link';
import { siteSettings } from '@/data/settings';
import { getPrimaryLocation } from '@/data/locations';
import BookButton from '@/components/BookButton';

export const metadata: Metadata = {
  title: 'Book Online',
  description: 'Book your beauty appointment at Lumière Beauty Studio in Vancouver. Choose from online booking, phone, or consultation request.',
};

const serviceCategories = [
  { label: 'Hair Services', href: '/services?category=hair' },
  { label: 'Nail Services', href: '/services?category=nails' },
  { label: 'Brows & Lashes', href: '/services?category=brows_lashes' },
  { label: 'Skin Treatments', href: '/services?category=skin' },
  { label: 'Packages', href: '/services?category=packages' },
];

export default function BookPage() {
  const location = getPrimaryLocation();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-dark">Book Your Appointment</h1>
        <p className="mt-3 text-muted">
          Choose the method that works best for you. We look forward to seeing you at Lumière.
        </p>
      </div>

      <div className="mt-12 space-y-6">
        {/* Option 1: Online */}
        <div className="rounded-2xl border border-light-border bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-dark">Book Online</h2>
          <p className="mt-2 text-sm text-charcoal/70">
            Browse available times and book instantly through our online scheduling system. You can select your preferred service and stylist.
          </p>
          <div className="mt-4">
            <BookButton
              placement="book-page"
              className="inline-block rounded-full bg-dark px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-charcoal"
            >
              Open Online Booking
            </BookButton>
          </div>
        </div>

        {/* Option 2: Call */}
        <div className="rounded-2xl border border-light-border bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-dark">Call Us</h2>
          <p className="mt-2 text-sm text-charcoal/70">
            Prefer to speak with someone? Our team is happy to help you find the right service and time.
          </p>
          <div className="mt-4">
            <a
              href={`tel:${location.phone.replace(/\s/g, '')}`}
              className="inline-block rounded-full border border-light-border px-8 py-3.5 text-sm font-medium text-dark transition-colors hover:bg-cream"
            >
              Call {location.phone}
            </a>
          </div>
        </div>

        {/* Option 3: Consultation */}
        <div className="rounded-2xl border border-light-border bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-dark">Request a Consultation</h2>
          <p className="mt-2 text-sm text-charcoal/70">
            Not sure which service is right for you? Send us a consultation request and we will guide you.
          </p>
          <div className="mt-4">
            <Link
              href="/locations"
              className="inline-block rounded-full border border-light-border px-8 py-3.5 text-sm font-medium text-dark transition-colors hover:bg-cream"
            >
              Go to Consultation Form
            </Link>
          </div>
        </div>
      </div>

      {/* Category deep links */}
      <div className="mt-12">
        <h2 className="text-center text-lg font-semibold text-dark">Browse by Category</h2>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {serviceCategories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="rounded-full border border-light-border px-5 py-2 text-sm font-medium text-dark transition-colors hover:bg-cream"
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Gift cards link */}
      {siteSettings.showGiftCards && (
        <div className="mt-12 rounded-2xl bg-cream p-8 text-center">
          <h2 className="text-lg font-semibold text-dark">Give the Gift of Beauty</h2>
          <p className="mt-2 text-sm text-muted">
            Treat someone special with a Lumière gift card — available in any amount.
          </p>
          <Link
            href="/gift-cards"
            className="mt-4 inline-block rounded-full border border-light-border px-6 py-2.5 text-sm font-medium text-dark transition-colors hover:bg-white"
          >
            View Gift Cards
          </Link>
        </div>
      )}
    </div>
  );
}
