'use client';

import { useState, useMemo } from 'react';
import { Service } from '@/types';
import { getCategoryLabel } from '@/lib/utils';
import ServiceCard from '@/components/ServiceCard';

const categories = ['all', 'hair', 'nails', 'brows_lashes', 'skin', 'packages'] as const;

interface ServicesFilterProps {
  services: Service[];
}

export default function ServicesFilter({ services }: ServicesFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    services.forEach(s => s.tags.forEach(t => tags.add(t)));
    return Array.from(tags).sort();
  }, [services]);

  const filtered = useMemo(() => {
    return services.filter(s => {
      if (selectedCategory !== 'all' && s.category !== selectedCategory) return false;
      if (selectedTag !== 'all' && !s.tags.includes(selectedTag)) return false;
      return true;
    });
  }, [services, selectedCategory, selectedTag]);

  return (
    <>
      {/* Filters */}
      <div className="mt-10 space-y-4">
        {/* Category pills */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => { setSelectedCategory(cat); setSelectedTag('all'); }}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-dark text-white'
                  : 'border border-light-border text-charcoal/70 hover:bg-cream'
              }`}
            >
              {cat === 'all' ? 'All' : getCategoryLabel(cat)}
            </button>
          ))}
        </div>

        {/* Tag chips */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
          <button
            type="button"
            onClick={() => setSelectedTag('all')}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedTag === 'all'
                ? 'bg-gold text-white'
                : 'border border-light-border text-muted hover:bg-cream'
            }`}
          >
            All Tags
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag === selectedTag ? 'all' : tag)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedTag === tag
                  ? 'bg-gold text-white'
                  : 'border border-light-border text-muted hover:bg-cream'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="mt-10">
        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-muted">No services match your current filters. Try adjusting your selection.</p>
        )}
      </div>
    </>
  );
}
