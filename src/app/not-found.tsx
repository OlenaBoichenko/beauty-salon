import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-32 text-center sm:px-6">
      <p className="text-6xl font-bold text-gold">404</p>
      <h1 className="mt-4 text-2xl font-bold text-dark">Page Not Found</h1>
      <p className="mt-3 text-muted">
        Sorry, we could not find the page you are looking for. It may have been moved or no longer exists.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/"
          className="rounded-full bg-dark px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-charcoal"
        >
          Go Home
        </Link>
        <Link
          href="/services"
          className="rounded-full border border-light-border px-6 py-2.5 text-sm font-medium text-dark transition-colors hover:bg-cream"
        >
          View Services
        </Link>
        <Link
          href="/book"
          className="rounded-full border border-light-border px-6 py-2.5 text-sm font-medium text-dark transition-colors hover:bg-cream"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
}
