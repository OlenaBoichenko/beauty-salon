import Link from 'next/link';
import { Service } from '@/types';
import { formatPrice, formatDuration, getCategoryLabel } from '@/lib/utils';
import PlaceholderImage from './PlaceholderImage';

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-light-border bg-white transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden">
        <PlaceholderImage
          src={service.heroImage}
          alt={service.title}
          label={getCategoryLabel(service.category)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {service.tags.some(t => t === 'Most Popular' || t === 'New') && (
          <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-medium text-white">
            {service.tags.find(t => t === 'Most Popular' || t === 'New')}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-gold-dark">
          {getCategoryLabel(service.category)}
        </p>
        <h3 className="mt-1 text-lg font-semibold text-dark">
          {service.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted">
          {service.shortDescription}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-light-border pt-4">
          <div className="text-sm">
            <span className="font-semibold text-dark">{formatPrice(service)}</span>
            <span className="ml-2 text-muted">{formatDuration(service.durationMin, service.durationMax)}</span>
          </div>
          <Link
            href={`/services/${service.slug}`}
            className="text-sm font-medium text-gold-dark transition-colors hover:text-dark"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
