import Link from 'next/link';
import { siteSettings } from '@/data/settings';
import { getFeaturedServices } from '@/data/services';
import { getFeaturedTeamMembers } from '@/data/team';
import { getFeaturedReviews } from '@/data/reviews';
import { galleryImages } from '@/data/gallery';
import { getPrimaryLocation } from '@/data/locations';
import ServiceCard from '@/components/ServiceCard';
import TeamCard from '@/components/TeamCard';
import ReviewCard from '@/components/ReviewCard';
import GalleryGrid from '@/components/GalleryGrid';
import Newsletter from '@/components/Newsletter';
import BookButton from '@/components/BookButton';
import PlaceholderImage from '@/components/PlaceholderImage';
import { LocalBusinessSchema } from '@/components/SchemaOrg';

export default function HomePage() {
  const featuredServices = getFeaturedServices();
  const featuredTeam = getFeaturedTeamMembers();
  const featuredReviews = getFeaturedReviews();
  const location = getPrimaryLocation();
  const heroGallery = galleryImages.slice(0, 9);

  return (
    <>
      <LocalBusinessSchema />
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:flex lg:items-center lg:gap-12 lg:px-8 lg:py-40">
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold tracking-tight text-dark sm:text-5xl lg:text-6xl">
              Your beauty,{' '}
              <span className="text-gold">elevated</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
              {siteSettings.brandName} is a boutique beauty studio in the heart of Vancouver&apos;s Kitsilano neighbourhood.
              We bring together skilled artisans, premium products, and a warm atmosphere to help you look and feel your best.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <BookButton
                placement="hero"
                className="rounded-full bg-dark px-8 py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-charcoal"
              >
                Book Appointment
              </BookButton>
              <Link
                href="/services"
                className="rounded-full border border-light-border px-8 py-3.5 text-center text-sm font-medium text-dark transition-colors hover:bg-white"
              >
                Explore Services
              </Link>
            </div>
          </div>
          <div className="relative mt-12 aspect-[4/3] lg:mt-0 lg:flex-1">
            <PlaceholderImage
              src="/images/hero/salon-hero.jpg"
              alt="Lumière Beauty Studio — elegant salon interior with natural light"
              label="Hero Image"
              className="rounded-2xl shadow-lg object-cover"
            />
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-dark">Our Services</h2>
          <p className="mt-3 text-muted">Curated treatments designed to bring out your natural radiance</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-block rounded-full border border-light-border px-8 py-3 text-sm font-medium text-dark transition-colors hover:bg-cream"
          >
            View All Services
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-dark">Why Choose Lumière</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Expert Artisans',
                desc: 'Our team brings decades of combined experience across hair, nails, brows, lashes, and skincare — each specialist handpicked for their craft.',
              },
              {
                title: 'Premium Products',
                desc: 'We use only professional-grade, cruelty-free products from trusted brands to deliver lasting, salon-quality results you can feel good about.',
              },
              {
                title: 'Tailored to You',
                desc: 'Every appointment begins with a thoughtful consultation. We listen to your goals and customize each service to suit your features and lifestyle.',
              },
              {
                title: 'Warm & Welcoming',
                desc: 'Step into a calm, light-filled studio designed to feel like an escape. No rush, no noise — just dedicated time for your self-care.',
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <h3 className="text-lg font-semibold text-dark">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Team */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-dark">Meet Our Team</h2>
          <p className="mt-3 text-muted">Talented professionals who are passionate about their craft</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTeam.map((member) => (
            <TeamCard key={member.slug} member={member} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/team"
            className="inline-block rounded-full border border-light-border px-8 py-3 text-sm font-medium text-dark transition-colors hover:bg-cream"
          >
            View Full Team
          </Link>
        </div>
      </section>

      {/* Gallery Teaser */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-dark">Our Work</h2>
            <p className="mt-3 text-muted">A glimpse into the artistry happening at Lumière every day</p>
          </div>
          <div className="mt-12">
            <GalleryGrid images={heroGallery} columns={3} />
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-block rounded-full border border-light-border px-8 py-3 text-sm font-medium text-dark transition-colors hover:bg-white"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Teaser */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-dark">What Our Clients Say</h2>
          <p className="mt-3 text-muted">Real experiences from the people who trust us with their beauty</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredReviews.slice(0, 6).map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/reviews"
            className="inline-block rounded-full border border-light-border px-8 py-3 text-sm font-medium text-dark transition-colors hover:bg-cream"
          >
            Read All Reviews
          </Link>
        </div>
      </section>

      {/* Location Teaser */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-dark">Visit Us</h2>
              <div className="mt-6 space-y-4 text-sm text-charcoal/80">
                <p className="text-base font-medium text-dark">{location.name}</p>
                <p>
                  {location.addressLine1}<br />
                  {location.city}, {location.province} {location.postalCode}
                </p>
                <div className="space-y-1">
                  {location.hours.map((h) => (
                    <div key={h.day} className="flex justify-between max-w-xs">
                      <span>{h.day}</span>
                      <span>{h.isClosed ? 'Closed' : `${h.open}–${h.close}`}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`tel:${location.phone.replace(/\s/g, '')}`}
                  className="rounded-full border border-light-border px-5 py-2 text-sm font-medium text-dark transition-colors hover:bg-white"
                >
                  Call Us
                </a>
                <a
                  href={location.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-light-border px-5 py-2 text-sm font-medium text-dark transition-colors hover:bg-white"
                >
                  Get Directions
                </a>
                <BookButton
                  placement="location-teaser"
                  className="rounded-full bg-dark px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-charcoal"
                >
                  Book Now
                </BookButton>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl">
              <iframe
                src={location.mapEmbed}
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map showing ${location.name}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      {siteSettings.showNewsletter && (
        <section className="mx-auto max-w-2xl px-4 py-20 sm:px-6 lg:px-8">
          <Newsletter />
        </section>
      )}
    </>
  );
}
