import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for Lumière Beauty Studio — how we collect, use, and protect your personal information.',
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-dark">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted">Last updated: January 2026</p>

      <div className="mt-10 space-y-10 text-sm leading-relaxed text-charcoal/80">
        <section>
          <h2 className="text-xl font-bold text-dark">Overview</h2>
          <p className="mt-3">
            Lumière Beauty Studio (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains what information we collect, how we use it, and what choices you have.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-dark">Information We Collect</h2>
          <div className="mt-3 space-y-3">
            <p><strong>Information you provide:</strong> When you book an appointment, submit a consultation form, purchase a gift card, or subscribe to our newsletter, we may collect your name, email address, phone number, and service preferences.</p>
            <p><strong>Automatically collected information:</strong> We use Google Analytics (GA4) to collect anonymized usage data such as pages visited, time on site, device type, and general location (city-level). This data is used to improve our website and understand how visitors interact with our content.</p>
            <p><strong>Cookies:</strong> Our website uses essential cookies required for site functionality and analytics cookies for Google Analytics. You can control cookie preferences through your browser settings.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-dark">How We Use Your Information</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>To process and confirm your appointments and consultation requests</li>
            <li>To send appointment reminders and follow-up communications</li>
            <li>To respond to your inquiries and provide customer service</li>
            <li>To send our newsletter (only if you opted in; you can unsubscribe at any time)</li>
            <li>To improve our website, services, and client experience</li>
            <li>To comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-dark">How We Share Your Information</h2>
          <p className="mt-3">
            We do not sell, rent, or trade your personal information. We may share limited data with trusted third-party service providers who assist us in operating our business, including our booking platform, email service provider, and website analytics. These providers are contractually required to protect your information and use it only for the services they provide to us.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-dark">Data Retention</h2>
          <p className="mt-3">
            We retain your personal information only for as long as necessary to fulfil the purposes described in this policy. Consultation form submissions are retained for up to 12 months. Newsletter subscriber data is retained until you unsubscribe.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-dark">Your Rights</h2>
          <p className="mt-3">
            Under applicable privacy legislation (including British Columbia&apos;s Personal Information Protection Act), you have the right to access, correct, or request deletion of your personal information. To exercise these rights, please contact us at <a href="mailto:hello@lumierebeauty.ca" className="text-gold-dark underline">hello@lumierebeauty.ca</a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-dark">Security</h2>
          <p className="mt-3">
            We take reasonable measures to protect your personal information from unauthorized access, loss, or misuse. Our website is served over HTTPS, and form submissions are transmitted securely. However, no method of electronic storage or transmission is 100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-dark">Changes to This Policy</h2>
          <p className="mt-3">
            We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated &quot;Last updated&quot; date. We encourage you to review this policy periodically.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-dark">Contact Us</h2>
          <p className="mt-3">
            If you have questions about this Privacy Policy or how we handle your personal information, please contact us at:<br />
            Email: <a href="mailto:hello@lumierebeauty.ca" className="text-gold-dark underline">hello@lumierebeauty.ca</a><br />
            Phone: <a href="tel:+16045550172" className="text-gold-dark underline">+1 (604) 555-0172</a><br />
            Address: 2187 West 4th Avenue, Vancouver, BC V6K 1N7
          </p>
        </section>
      </div>
    </div>
  );
}
