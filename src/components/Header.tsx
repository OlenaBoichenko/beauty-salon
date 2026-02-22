'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { siteSettings } from '@/data/settings';
import { trackBookClick } from '@/lib/analytics';

const navLinks = [
  { href: '/services', label: 'Services' },
  { href: '/team', label: 'Team' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/locations', label: 'Locations' },
  { href: '/reviews', label: 'Reviews' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-semibold tracking-tight text-dark"
            aria-label={`${siteSettings.brandName} — Home`}
          >
            {siteSettings.brandName}
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-charcoal/80 transition-colors hover:text-gold-dark"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={siteSettings.primaryBookingLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackBookClick('header')}
              className="hidden rounded-full bg-dark px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-charcoal sm:inline-block"
            >
              Book Appointment
            </a>

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              <span className="sr-only">{isOpen ? 'Close menu' : 'Open menu'}</span>
              {isOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12h18M3 6h18M3 18h18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 top-0 z-50 bg-white transition-transform duration-300 lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between px-4 py-5 sm:px-6">
          <Link
            href="/"
            className="text-xl font-semibold tracking-tight text-dark"
            onClick={() => setIsOpen(false)}
          >
            {siteSettings.brandName}
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col gap-1 px-4 pt-8 sm:px-6" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-4 py-3 text-lg font-medium text-charcoal transition-colors hover:bg-cream"
            >
              {link.label}
            </Link>
          ))}
          {siteSettings.showGiftCards && (
            <Link
              href="/gift-cards"
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-4 py-3 text-lg font-medium text-charcoal transition-colors hover:bg-cream"
            >
              Gift Cards
            </Link>
          )}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t border-light-border p-4 sm:p-6">
          <a
            href={siteSettings.primaryBookingLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackBookClick('mobile-menu');
              setIsOpen(false);
            }}
            className="block w-full rounded-full bg-dark py-3.5 text-center text-base font-medium text-white transition-colors hover:bg-charcoal"
          >
            Book Appointment
          </a>
        </div>
      </div>
    </header>
  );
}
