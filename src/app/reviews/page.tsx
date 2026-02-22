import type { Metadata } from 'next';
import { reviews } from '@/data/reviews';
import ReviewCard from '@/components/ReviewCard';

export const metadata: Metadata = {
  title: 'Reviews',
  description: 'Read what our clients say about their experience at Lumière Beauty Studio in Vancouver, BC.',
};

export default function ReviewsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-dark">Client Reviews</h1>
        <p className="mt-3 text-muted">
          Real words from the people who trust us with their beauty.
        </p>
      </div>

      {/* Average rating summary */}
      <div className="mt-10 flex justify-center">
        <div className="rounded-2xl border border-light-border bg-white px-8 py-6 text-center">
          <div className="flex items-center justify-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg key={star} width="24" height="24" viewBox="0 0 24 24" fill="#C9A96E" stroke="#C9A96E" strokeWidth="1">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <p className="mt-2 text-2xl font-bold text-dark">4.9</p>
          <p className="text-sm text-muted">Based on {reviews.length} reviews</p>
        </div>
      </div>

      {/* Reviews grid */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {/* Google CTA */}
      <div className="mt-16 rounded-2xl bg-cream p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold text-dark">Share Your Experience</h2>
        <p className="mt-2 text-muted">
          Had a great visit? We would love to hear from you.
        </p>
        <a
          href="https://g.page/lumiere-beauty-vancouver/review"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-full bg-dark px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-charcoal"
        >
          Leave a Review on Google
        </a>
      </div>
    </div>
  );
}
