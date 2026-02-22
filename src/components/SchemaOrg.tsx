import { siteSettings } from '@/data/settings';
import { getPrimaryLocation } from '@/data/locations';
import { Service } from '@/types';

export function LocalBusinessSchema() {
  const location = getPrimaryLocation();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: siteSettings.brandName,
    description: siteSettings.seoDefaults.defaultDescription,
    url: 'https://lumierebeauty.ca',
    telephone: location.phone,
    email: location.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: location.addressLine1,
      addressLocality: location.city,
      addressRegion: location.province,
      postalCode: location.postalCode,
      addressCountry: 'CA',
    },
    openingHoursSpecification: location.hours
      .filter(h => !h.isClosed)
      .map(h => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.day,
        opens: h.open,
        closes: h.close,
      })),
    sameAs: siteSettings.socialLinks.map(l => l.url),
    priceRange: '$$',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceSchema({ service }: { service: Service }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.shortDescription,
    provider: {
      '@type': 'BeautySalon',
      name: siteSettings.brandName,
    },
    areaServed: {
      '@type': 'City',
      name: 'Vancouver',
    },
    ...(service.priceType === 'fixed' && service.priceFixed
      ? {
          offers: {
            '@type': 'Offer',
            price: service.priceFixed,
            priceCurrency: 'CAD',
          },
        }
      : service.priceType === 'from' && service.priceFrom
        ? {
            offers: {
              '@type': 'Offer',
              price: service.priceFrom,
              priceCurrency: 'CAD',
            },
          }
        : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
