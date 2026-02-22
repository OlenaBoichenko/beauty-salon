'use client';

import { Location } from '@/types';
import { trackCallClick, trackEmailClick, trackDirectionsClick } from '@/lib/analytics';

interface ContactActionsProps {
  location: Location;
}

export default function ContactActions({ location }: ContactActionsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={`tel:${location.phone.replace(/\s/g, '')}`}
        onClick={() => trackCallClick(location.name)}
        className="rounded-full border border-light-border px-5 py-2 text-sm font-medium text-dark transition-colors hover:bg-cream"
      >
        Call {location.phone}
      </a>
      <a
        href={`mailto:${location.email}`}
        onClick={() => trackEmailClick(location.name)}
        className="rounded-full border border-light-border px-5 py-2 text-sm font-medium text-dark transition-colors hover:bg-cream"
      >
        Email Us
      </a>
      <a
        href={location.mapLink}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackDirectionsClick(location.name)}
        className="rounded-full border border-light-border px-5 py-2 text-sm font-medium text-dark transition-colors hover:bg-cream"
      >
        Get Directions
      </a>
    </div>
  );
}
