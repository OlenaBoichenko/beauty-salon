'use client';

import { useState, FormEvent } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('success');
    setEmail('');
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl bg-cream p-8 text-center">
        <p className="text-sm font-medium text-dark">Thank you for subscribing!</p>
        <p className="mt-1 text-sm text-muted">You will receive our latest news and exclusive offers.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-cream p-8">
      <h3 className="text-lg font-semibold text-dark">Stay in the loop</h3>
      <p className="mt-1 text-sm text-muted">
        Subscribe for exclusive offers, beauty tips, and salon updates.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 flex gap-3">
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="flex-1 rounded-full border border-light-border bg-white px-4 py-2.5 text-sm text-dark placeholder:text-muted focus:border-gold focus:ring-1 focus:ring-gold"
        />
        <button
          type="submit"
          className="rounded-full bg-dark px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-charcoal"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}
