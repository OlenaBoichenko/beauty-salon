import { Review } from '@/types';

interface ReviewCardProps {
  review: Review;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={star <= rating ? '#C9A96E' : 'none'}
          stroke="#C9A96E"
          strokeWidth="1.5"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="rounded-2xl border border-light-border bg-white p-6">
      <StarRating rating={review.rating} />
      <blockquote className="mt-3 text-sm leading-relaxed text-charcoal/80">
        &ldquo;{review.text}&rdquo;
      </blockquote>
      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-dark">{review.authorName}</p>
        <p className="text-xs text-muted">{review.source}</p>
      </div>
    </article>
  );
}
