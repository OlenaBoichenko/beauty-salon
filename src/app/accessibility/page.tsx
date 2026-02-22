import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accessibility Statement',
  description: 'Accessibility commitment and features at Lumière Beauty Studio website.',
};

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-dark">Accessibility Statement</h1>
      <p className="mt-3 text-sm text-muted">Last updated: January 2026</p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-charcoal/80">
        <section>
          <h2 className="text-xl font-bold text-dark">Our Commitment</h2>
          <p className="mt-3">
            Lumière Beauty Studio is committed to ensuring that our website is accessible to all visitors, including those with disabilities. We strive to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 at the AA level and continuously work to improve the accessibility of our digital experience.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-dark">Measures We Have Taken</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li><strong>Colour contrast:</strong> Text and interactive elements meet WCAG AA minimum contrast ratios to ensure readability for users with low vision or colour vision deficiencies.</li>
            <li><strong>Keyboard navigation:</strong> All interactive elements — including menus, buttons, forms, and the image lightbox — are fully navigable using a keyboard. Visible focus indicators are provided throughout.</li>
            <li><strong>Screen reader support:</strong> We use semantic HTML, ARIA labels, and descriptive alt text for images to provide meaningful context for screen reader users.</li>
            <li><strong>Form accessibility:</strong> All form fields have associated labels. Error messages are programmatically linked to their respective fields and announced to assistive technologies.</li>
            <li><strong>Image descriptions:</strong> All significant images on the site include descriptive alt text. Decorative images are appropriately marked so they are ignored by screen readers.</li>
            <li><strong>Lightbox:</strong> Our image gallery lightbox traps focus within the dialog, can be closed with the Escape key, and restores focus to the triggering element on close.</li>
            <li><strong>Responsive design:</strong> The site is designed to work on screens of all sizes and supports text resizing up to 200% without loss of content or functionality.</li>
            <li><strong>Reduced motion:</strong> Animations on our site are minimal and non-essential. We respect the &quot;prefers-reduced-motion&quot; user preference where applicable.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-dark">Known Limitations</h2>
          <p className="mt-3">
            While we strive for full accessibility, there may be areas that could benefit from further improvement. Third-party content such as the embedded Google Map and external booking widget may have accessibility limitations outside our direct control. We are committed to finding accessible alternatives or workarounds where possible.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-dark">In-Salon Accessibility</h2>
          <p className="mt-3">
            Our Kitsilano studio is located at street level with step-free access. If you have specific accessibility needs for your visit, please let us know when booking and we will do our best to accommodate you.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-dark">Feedback & Assistance</h2>
          <p className="mt-3">
            We welcome your feedback on the accessibility of our website. If you encounter any barriers or have suggestions for improvement, please contact us:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>Email: <a href="mailto:hello@lumierebeauty.ca" className="text-gold-dark underline">hello@lumierebeauty.ca</a></li>
            <li>Phone: <a href="tel:+16045550172" className="text-gold-dark underline">+1 (604) 555-0172</a></li>
          </ul>
          <p className="mt-3">
            We aim to respond to accessibility feedback within 5 business days and to resolve reported issues as promptly as possible.
          </p>
        </section>
      </div>
    </div>
  );
}
