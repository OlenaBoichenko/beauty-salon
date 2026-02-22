import type { Metadata } from 'next';
import { getPrimaryLocation } from '@/data/locations';
import BookButton from '@/components/BookButton';
import ConsultationForm from '@/components/ConsultationForm';
import ContactActions from './ContactActions';

export const metadata: Metadata = {
  title: 'Locations & Contact',
  description: 'Find Lumière Beauty Studio in Vancouver\'s Kitsilano neighbourhood. View our hours, address, parking info, and get in touch.',
};

export default function LocationsPage() {
  const location = getPrimaryLocation();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-dark">Visit Us</h1>
        <p className="mt-3 text-muted">
          We are located in the heart of Kitsilano, Vancouver. Drop by, give us a call, or book online.
        </p>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        {/* Location info */}
        <div>
          <h2 className="text-2xl font-bold text-dark">{location.name}</h2>

          <div className="mt-6 space-y-6">
            {/* Address */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Address</h3>
              <p className="mt-2 text-charcoal/80">
                {location.addressLine1}<br />
                {location.city}, {location.province} {location.postalCode}
              </p>
            </div>

            {/* Hours */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Hours</h3>
              <div className="mt-2 space-y-1.5">
                {location.hours.map((h) => (
                  <div key={h.day} className="flex justify-between text-sm max-w-xs">
                    <span className="text-charcoal/80">{h.day}</span>
                    <span className={h.isClosed ? 'text-muted' : 'font-medium text-dark'}>
                      {h.isClosed ? 'Closed' : `${h.open}–${h.close}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact buttons */}
            <ContactActions location={location} />

            {/* Parking & Transit */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Parking</h3>
              <p className="mt-2 text-sm text-charcoal/70">{location.parkingNotes}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Transit</h3>
              <p className="mt-2 text-sm text-charcoal/70">{location.transitNotes}</p>
            </div>
          </div>

          <div className="mt-8">
            <BookButton
              placement="locations"
              className="inline-block rounded-full bg-dark px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-charcoal"
            >
              Book Appointment
            </BookButton>
          </div>
        </div>

        {/* Map & Form */}
        <div className="space-y-10">
          <div className="overflow-hidden rounded-2xl">
            <iframe
              src={location.mapEmbed}
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map showing ${location.name}`}
            />
          </div>

          <div className="rounded-2xl border border-light-border bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-dark">Request a Consultation</h2>
            <p className="mt-2 text-sm text-muted">
              Have questions about a service or want to discuss your goals? Fill out the form and we will get back to you within 24 hours.
            </p>
            <div className="mt-6">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
