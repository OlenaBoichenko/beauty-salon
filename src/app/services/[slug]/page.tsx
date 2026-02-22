import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getActiveServices, getServiceBySlug } from '@/data/services';
import { formatPrice, formatDuration, getCategoryLabel } from '@/lib/utils';
import Breadcrumbs from '@/components/Breadcrumbs';
import BookButton from '@/components/BookButton';
import Accordion from '@/components/Accordion';
import GalleryGrid from '@/components/GalleryGrid';
import ServiceCard from '@/components/ServiceCard';
import PlaceholderImage from '@/components/PlaceholderImage';
import { ServiceSchema } from '@/components/SchemaOrg';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getActiveServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} — Lumière Beauty Studio Vancouver`,
      description: service.shortDescription,
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const allServices = getActiveServices();
  const relatedServices = service.relatedServices
    .map(rs => allServices.find(s => s.slug === rs))
    .filter(Boolean)
    .slice(0, 3);

  const accordionItems = [
    ...(service.preparation ? [{ title: 'How to Prepare', content: service.preparation }] : []),
    ...(service.aftercare ? [{ title: 'Aftercare', content: service.aftercare }] : []),
    ...(service.contraindications ? [{ title: 'Important Notes', content: service.contraindications }] : []),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <ServiceSchema service={service} />
      <Breadcrumbs items={[{ label: 'Services', href: '/services' }, { label: service.title }]} />

      {/* Hero */}
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
          <PlaceholderImage
            src={service.heroImage}
            alt={service.title}
            label={getCategoryLabel(service.category)}
            className="object-cover"
          />
        </div>
        <div>
          <span className="text-sm font-medium uppercase tracking-wider text-gold-dark">
            {getCategoryLabel(service.category)}
          </span>
          <h1 className="mt-2 text-3xl font-bold text-dark sm:text-4xl">{service.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-charcoal/70">{service.shortDescription}</p>

          {/* Quick Facts */}
          <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-light-border p-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted">Price</p>
              <p className="mt-1 text-lg font-semibold text-dark">{formatPrice(service)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted">Duration</p>
              <p className="mt-1 text-lg font-semibold text-dark">{formatDuration(service.durationMin, service.durationMax)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted">Category</p>
              <p className="mt-1 text-sm font-medium text-dark">{getCategoryLabel(service.category)}</p>
            </div>
            {service.tags.length > 0 && (
              <div>
                <p className="text-xs uppercase tracking-wider text-muted">Tags</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {service.tags.map(t => (
                    <span key={t} className="rounded bg-cream px-2 py-0.5 text-xs text-charcoal/70">{t}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6">
            <BookButton
              placement="service"
              serviceSlug={service.slug}
              bookingLink={service.bookingLink}
              className="inline-block rounded-full bg-dark px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-charcoal"
            >
              Book This Service
            </BookButton>
          </div>
        </div>
      </div>

      {/* Long description */}
      {service.longDescription && (
        <div className="mt-12 max-w-3xl">
          <p className="text-base leading-relaxed text-charcoal/80">{service.longDescription}</p>
        </div>
      )}

      {/* What's Included */}
      {service.whatIncluded.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-dark">What&apos;s Included</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {service.whatIncluded.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-charcoal/80">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Preparation / Aftercare / Contraindications */}
      {accordionItems.length > 0 && (
        <div className="mt-12 max-w-2xl">
          <Accordion items={accordionItems} />
        </div>
      )}

      {/* Service Gallery */}
      {service.gallery.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-dark">Gallery</h2>
          <div className="mt-6">
            <GalleryGrid images={service.gallery} columns={3} />
          </div>
        </div>
      )}

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-dark">You Might Also Like</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((rs) => (
              <ServiceCard key={rs!.slug} service={rs!} />
            ))}
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <div className="mt-16 rounded-2xl bg-cream p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold text-dark">Ready to book?</h2>
        <p className="mt-2 text-muted">Reserve your {service.title.toLowerCase()} appointment today.</p>
        <div className="mt-6 flex justify-center gap-4">
          <BookButton
            placement="service-bottom"
            serviceSlug={service.slug}
            bookingLink={service.bookingLink}
            className="rounded-full bg-dark px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-charcoal"
          >
            Book Now
          </BookButton>
          <Link
            href="/services"
            className="rounded-full border border-light-border px-8 py-3 text-sm font-medium text-dark transition-colors hover:bg-white"
          >
            Browse Services
          </Link>
        </div>
      </div>
    </div>
  );
}
