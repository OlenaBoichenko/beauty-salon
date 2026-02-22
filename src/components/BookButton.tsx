'use client';

import { siteSettings } from '@/data/settings';
import { trackBookClick } from '@/lib/analytics';

interface BookButtonProps {
  placement: string;
  serviceSlug?: string;
  teamSlug?: string;
  bookingLink?: string;
  className?: string;
  children: React.ReactNode;
}

export default function BookButton({
  placement,
  serviceSlug,
  teamSlug,
  bookingLink,
  className = '',
  children,
}: BookButtonProps) {
  const href = bookingLink || siteSettings.primaryBookingLink;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackBookClick(placement, serviceSlug, teamSlug)}
      className={className}
    >
      {children}
    </a>
  );
}
