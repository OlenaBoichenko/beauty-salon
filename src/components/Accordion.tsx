'use client';

import { useState } from 'react';

interface AccordionItem {
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-light-border rounded-2xl border border-light-border">
      {items.map((item, i) => (
        <div key={i}>
          <button
            type="button"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-dark transition-colors hover:bg-cream/50"
            aria-expanded={openIndex === i}
          >
            {item.title}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={`ml-2 shrink-0 transition-transform duration-200 ${openIndex === i ? 'rotate-180' : ''}`}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          <div
            className={`overflow-hidden transition-all duration-200 ${
              openIndex === i ? 'max-h-96' : 'max-h-0'
            }`}
          >
            <div className="px-5 pb-4 text-sm leading-relaxed text-charcoal/70">
              {item.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
