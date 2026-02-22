import type { Metadata } from 'next';
import { getActiveTeamMembers } from '@/data/team';
import TeamFilter from './TeamFilter';

export const metadata: Metadata = {
  title: 'Our Team',
  description: 'Meet the talented stylists, colorists, nail artists, and estheticians at Lumière Beauty Studio in Vancouver, BC.',
};

export default function TeamPage() {
  const members = getActiveTeamMembers();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-dark">Our Team</h1>
        <p className="mt-3 text-muted">
          Every member of the Lumière team is handpicked for their skill, creativity, and dedication to making you feel your best.
        </p>
      </div>
      <TeamFilter members={members} />
    </div>
  );
}
