import Link from 'next/link';
import { TeamMember } from '@/types';
import PlaceholderImage from './PlaceholderImage';

interface TeamCardProps {
  member: TeamMember;
}

export default function TeamCard({ member }: TeamCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-light-border bg-white transition-shadow hover:shadow-md">
      <div className="relative aspect-[3/4] overflow-hidden">
        <PlaceholderImage
          src={member.photo}
          alt={member.name}
          label={member.name.split(' ')[0]}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-dark">{member.name}</h3>
        <p className="text-sm text-gold-dark">{member.roleTitle}</p>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{member.bioShort}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {member.specialties.slice(0, 3).map((s) => (
            <span key={s} className="rounded-full bg-cream px-2.5 py-0.5 text-xs font-medium text-charcoal/70">
              {s}
            </span>
          ))}
        </div>
        <div className="mt-4 flex gap-3">
          <Link
            href={`/team/${member.slug}`}
            className="text-sm font-medium text-gold-dark transition-colors hover:text-dark"
          >
            View profile
          </Link>
        </div>
      </div>
    </article>
  );
}
