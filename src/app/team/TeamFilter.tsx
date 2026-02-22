'use client';

import { useState, useMemo } from 'react';
import { TeamMember } from '@/types';
import TeamCard from '@/components/TeamCard';

interface TeamFilterProps {
  members: TeamMember[];
}

export default function TeamFilter({ members }: TeamFilterProps) {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');

  const allSpecialties = useMemo(() => {
    const specs = new Set<string>();
    members.forEach(m => m.specialties.forEach(s => specs.add(s)));
    return Array.from(specs).sort();
  }, [members]);

  const filtered = useMemo(() => {
    if (selectedSpecialty === 'all') return members;
    return members.filter(m => m.specialties.includes(selectedSpecialty));
  }, [members, selectedSpecialty]);

  return (
    <>
      <div className="mt-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by specialty">
        <button
          type="button"
          onClick={() => setSelectedSpecialty('all')}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            selectedSpecialty === 'all'
              ? 'bg-dark text-white'
              : 'border border-light-border text-charcoal/70 hover:bg-cream'
          }`}
        >
          All
        </button>
        {allSpecialties.map((spec) => (
          <button
            key={spec}
            type="button"
            onClick={() => setSelectedSpecialty(spec === selectedSpecialty ? 'all' : spec)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              selectedSpecialty === spec
                ? 'bg-dark text-white'
                : 'border border-light-border text-charcoal/70 hover:bg-cream'
            }`}
          >
            {spec}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((member) => (
          <TeamCard key={member.slug} member={member} />
        ))}
      </div>
    </>
  );
}
