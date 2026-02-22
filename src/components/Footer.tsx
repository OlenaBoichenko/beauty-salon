import Link from 'next/link';
import { siteSettings } from '@/data/settings';
import { getPrimaryLocation } from '@/data/locations';
import BookButton from './BookButton';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const location = getPrimaryLocation();

  return (
    <footer className="border-t border-light-border bg-cream" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand & CTA */}
          <div>
            <p className="text-xl font-semibold text-dark">{siteSettings.brandName}</p>
            <p className="mt-2 text-sm text-muted">{siteSettings.tagline}</p>
            <div className="mt-6">
              <BookButton placement="footer" className="inline-block rounded-full bg-dark px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-charcoal">
                Book Appointment
              </BookButton>
            </div>
            <div className="mt-6">
              <SocialLinks />
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-dark">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-charcoal/80">
              <li>
                <a href={`tel:${location.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-gold-dark">
                  {location.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${location.email}`} className="transition-colors hover:text-gold-dark">
                  {location.email}
                </a>
              </li>
              <li>
                {location.addressLine1}<br />
                {location.city}, {location.province} {location.postalCode}
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-dark">Hours</h3>
            <ul className="mt-4 space-y-2 text-sm text-charcoal/80">
              {location.hours.map((h) => (
                <li key={h.day} className="flex justify-between">
                  <span>{h.day}</span>
                  <span>{h.isClosed ? 'Closed' : `${h.open}–${h.close}`}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-dark">Quick Links</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link href="/services" className="text-charcoal/80 transition-colors hover:text-gold-dark">Services</Link></li>
              <li><Link href="/team" className="text-charcoal/80 transition-colors hover:text-gold-dark">Our Team</Link></li>
              <li><Link href="/gallery" className="text-charcoal/80 transition-colors hover:text-gold-dark">Gallery</Link></li>
              <li><Link href="/reviews" className="text-charcoal/80 transition-colors hover:text-gold-dark">Reviews</Link></li>
              {siteSettings.showGiftCards && (
                <li><Link href="/gift-cards" className="text-charcoal/80 transition-colors hover:text-gold-dark">Gift Cards</Link></li>
              )}
              <li><Link href="/locations" className="text-charcoal/80 transition-colors hover:text-gold-dark">Contact & Directions</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-light-border pt-8 sm:flex-row">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} {siteSettings.brandName}. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-muted">
            <Link href="/policies" className="transition-colors hover:text-charcoal">Policies</Link>
            <Link href="/privacy" className="transition-colors hover:text-charcoal">Privacy Policy</Link>
            <Link href="/accessibility" className="transition-colors hover:text-charcoal">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
