'use client';

type EventParams = Record<string, string | number | boolean | undefined>;

export function trackEvent(eventName: string, params?: EventParams) {
  if (typeof window !== 'undefined' && 'gtag' in window) {
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', eventName, params);
  }
}

export function trackBookClick(placement: string, serviceSlug?: string, teamSlug?: string) {
  trackEvent('book_click', {
    page: typeof window !== 'undefined' ? window.location.pathname : '',
    placement,
    service_slug: serviceSlug,
    team_slug: teamSlug,
  });
}

export function trackCallClick(locationId?: string) {
  trackEvent('contact_call_click', {
    page: typeof window !== 'undefined' ? window.location.pathname : '',
    location_id: locationId,
  });
}

export function trackEmailClick(locationId?: string) {
  trackEvent('contact_email_click', {
    page: typeof window !== 'undefined' ? window.location.pathname : '',
    location_id: locationId,
  });
}

export function trackDirectionsClick(locationId?: string) {
  trackEvent('directions_click', {
    page: typeof window !== 'undefined' ? window.location.pathname : '',
    location_id: locationId,
  });
}

export function trackFormSubmit(serviceInterest: string) {
  trackEvent('form_submit_consultation', {
    page: typeof window !== 'undefined' ? window.location.pathname : '',
    service_interest: serviceInterest,
  });
}

export function trackGiftCardClick(placement: string) {
  trackEvent('giftcard_click', {
    page: typeof window !== 'undefined' ? window.location.pathname : '',
    placement,
  });
}
