import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Policies',
  description: 'Cancellation, no-show, and refund policies at Lumière Beauty Studio in Vancouver, BC.',
};

export default function PoliciesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-dark">Salon Policies</h1>
      <p className="mt-3 text-muted">
        We want every visit to Lumière to be a positive experience. Please review our policies below so we can serve you and all our clients as smoothly as possible.
      </p>

      <div className="mt-10 space-y-12 text-sm leading-relaxed text-charcoal/80">
        {/* Cancellation */}
        <section id="cancellation">
          <h2 className="text-xl font-bold text-dark">Cancellation Policy</h2>
          <div className="mt-4 space-y-3">
            <p>
              We understand that plans change. If you need to cancel or reschedule an appointment, we ask that you provide at least <strong>24 hours&apos; notice</strong>. This allows us to offer your time slot to another client.
            </p>
            <p>
              Cancellations made with less than 24 hours&apos; notice may be subject to a cancellation fee of up to 50% of the booked service price. For appointments requiring extended time blocks (2 hours or more), we ask for 48 hours&apos; notice.
            </p>
            <p>
              To cancel or reschedule, you can use our online booking system, call us at <a href="tel:+16045550172" className="text-gold-dark underline">+1 (604) 555-0172</a>, or email <a href="mailto:hello@lumierebeauty.ca" className="text-gold-dark underline">hello@lumierebeauty.ca</a>.
            </p>
          </div>
        </section>

        {/* No-Show */}
        <section id="no-show">
          <h2 className="text-xl font-bold text-dark">No-Show Policy</h2>
          <div className="mt-4 space-y-3">
            <p>
              If you do not arrive for your scheduled appointment and have not contacted us to cancel, it will be recorded as a no-show. A no-show fee equal to 100% of the booked service price may apply.
            </p>
            <p>
              After two consecutive no-shows, we may require a deposit at the time of booking for future appointments. We appreciate your understanding — our stylists reserve their time exclusively for you, and no-shows affect their livelihood.
            </p>
          </div>
        </section>

        {/* Late Arrival */}
        <section id="late-arrival">
          <h2 className="text-xl font-bold text-dark">Late Arrivals</h2>
          <div className="mt-4 space-y-3">
            <p>
              We welcome you to arrive 5–10 minutes early to settle in. If you arrive late, we will do our best to accommodate your full service within the remaining time. However, if your late arrival impacts the next client&apos;s appointment, we may need to modify or shorten your service accordingly.
            </p>
            <p>
              If you are running more than 15 minutes late, please call us. Arrivals more than 15 minutes late may be treated as a no-show at our discretion.
            </p>
          </div>
        </section>

        {/* Refund */}
        <section id="refund">
          <h2 className="text-xl font-bold text-dark">Refund Policy</h2>
          <div className="mt-4 space-y-3">
            <p>
              Your satisfaction is our priority. If you are not happy with a service, please let your stylist or our front desk team know <strong>before leaving the salon</strong>. We will do everything we can to address your concern right away.
            </p>
            <p>
              If an issue arises after you leave, please contact us within <strong>7 days</strong> of your appointment. We will arrange a complimentary correction appointment at no additional charge. Refunds are evaluated on a case-by-case basis and are offered at the salon&apos;s discretion.
            </p>
            <p>
              Gift card purchases are non-refundable but never expire.
            </p>
          </div>
        </section>

        {/* Health & Safety */}
        <section id="health">
          <h2 className="text-xl font-bold text-dark">Health & Safety</h2>
          <div className="mt-4 space-y-3">
            <p>
              The health and safety of our clients and team is paramount. We follow all BC Provincial Health guidelines for personal care services, including sanitization and sterilization protocols for all tools and stations between appointments.
            </p>
            <p>
              If you are feeling unwell, experiencing cold sore outbreaks, or have a contagious condition, we kindly ask that you reschedule your appointment. We will waive the cancellation fee in these circumstances.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
