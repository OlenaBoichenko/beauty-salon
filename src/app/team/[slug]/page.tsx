import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getActiveTeamMembers, getTeamMemberBySlug } from '@/data/team';
import Breadcrumbs from '@/components/Breadcrumbs';
import BookButton from '@/components/BookButton';
import GalleryGrid from '@/components/GalleryGrid';
import PlaceholderImage from '@/components/PlaceholderImage';

interface TeamMemberPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getActiveTeamMembers().map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: TeamMemberPageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);
  if (!member) return {};
  return {
    title: `${member.name} — ${member.roleTitle}`,
    description: member.bioShort,
  };
}

export default async function TeamMemberPage({ params }: TeamMemberPageProps) {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);
  if (!member) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Team', href: '/team' }, { label: member.name }]} />

      {/* Profile header */}
      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <div className="relative aspect-[3/4] lg:col-span-1 overflow-hidden rounded-2xl">
          <PlaceholderImage
            src={member.photo}
            alt={member.name}
            label={member.name.split(' ')[0]}
            className="object-cover"
          />
        </div>
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold text-dark sm:text-4xl">{member.name}</h1>
          <p className="mt-1 text-lg text-gold-dark">{member.roleTitle}</p>

          {/* Highlights */}
          <div className="mt-6 flex flex-wrap gap-4">
            {member.yearsExperience && (
              <div className="rounded-xl border border-light-border px-4 py-3 text-center">
                <p className="text-2xl font-bold text-dark">{member.yearsExperience}+</p>
                <p className="text-xs text-muted">Years Experience</p>
              </div>
            )}
            {member.languages && member.languages.length > 0 && (
              <div className="rounded-xl border border-light-border px-4 py-3">
                <p className="text-xs uppercase tracking-wider text-muted">Languages</p>
                <p className="mt-1 text-sm font-medium text-dark">{member.languages.join(', ')}</p>
              </div>
            )}
          </div>

          {/* Specialties */}
          <div className="mt-6 flex flex-wrap gap-2">
            {member.specialties.map((s) => (
              <span key={s} className="rounded-full bg-cream px-3 py-1 text-sm font-medium text-charcoal/70">
                {s}
              </span>
            ))}
          </div>

          {/* Techniques */}
          {member.techniques && member.techniques.length > 0 && (
            <div className="mt-4">
              <p className="text-xs uppercase tracking-wider text-muted">Techniques</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {member.techniques.map((t) => (
                  <span key={t} className="rounded bg-gold-light/30 px-2.5 py-0.5 text-xs text-dark">{t}</span>
                ))}
              </div>
            </div>
          )}

          {/* Bio */}
          <div className="mt-6">
            <p className="text-base leading-relaxed text-charcoal/80">{member.bioLong}</p>
          </div>

          <div className="mt-8">
            <BookButton
              placement="team"
              teamSlug={member.slug}
              bookingLink={member.bookingLink}
              className="inline-block rounded-full bg-dark px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-charcoal"
            >
              Book with {member.name.split(' ')[0]}
            </BookButton>
          </div>
        </div>
      </div>

      {/* Portfolio */}
      {member.portfolio.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-dark">Portfolio</h2>
          <div className="mt-6">
            <GalleryGrid images={member.portfolio} columns={3} limit={9} />
          </div>
        </div>
      )}
    </div>
  );
}
