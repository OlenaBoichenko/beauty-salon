'use client';

import { useState, FormEvent } from 'react';
import { getActiveServices } from '@/data/services';
import { trackFormSubmit } from '@/lib/analytics';

export default function ConsultationForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const services = getActiveServices();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = data.get('name') as string;
    const email = data.get('email') as string;
    const message = data.get('message') as string;
    const serviceInterest = data.get('serviceInterest') as string;

    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Valid email is required';
    if (!message.trim()) newErrors.message = 'Message is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');

    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone: data.get('phone'),
          serviceInterest,
          preferredTimes: data.get('preferredTimes'),
          message,
        }),
      });

      if (!res.ok) throw new Error('Failed to submit');

      trackFormSubmit(serviceInterest);
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-sage/30 bg-sage/10 p-8 text-center">
        <h3 className="text-lg font-semibold text-dark">Thank you for reaching out</h3>
        <p className="mt-2 text-sm text-charcoal/70">
          We have received your consultation request and will get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="consult-name" className="block text-sm font-medium text-dark">
          Name <span className="text-rose">*</span>
        </label>
        <input
          id="consult-name"
          name="name"
          type="text"
          required
          maxLength={100}
          className="mt-1 w-full rounded-lg border border-light-border bg-input-bg px-4 py-2.5 text-sm text-dark placeholder:text-muted focus:border-gold focus:ring-1 focus:ring-gold"
          placeholder="Your full name"
          aria-describedby={errors.name ? 'name-error' : undefined}
          aria-invalid={!!errors.name}
        />
        {errors.name && <p id="name-error" className="mt-1 text-xs text-rose" role="alert">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="consult-email" className="block text-sm font-medium text-dark">
          Email <span className="text-rose">*</span>
        </label>
        <input
          id="consult-email"
          name="email"
          type="email"
          required
          maxLength={200}
          className="mt-1 w-full rounded-lg border border-light-border bg-input-bg px-4 py-2.5 text-sm text-dark placeholder:text-muted focus:border-gold focus:ring-1 focus:ring-gold"
          placeholder="you@email.com"
          aria-describedby={errors.email ? 'email-error' : undefined}
          aria-invalid={!!errors.email}
        />
        {errors.email && <p id="email-error" className="mt-1 text-xs text-rose" role="alert">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="consult-phone" className="block text-sm font-medium text-dark">
          Phone
        </label>
        <input
          id="consult-phone"
          name="phone"
          type="tel"
          maxLength={20}
          className="mt-1 w-full rounded-lg border border-light-border bg-input-bg px-4 py-2.5 text-sm text-dark placeholder:text-muted focus:border-gold focus:ring-1 focus:ring-gold"
          placeholder="(604) 555-0000"
        />
      </div>

      <div>
        <label htmlFor="consult-service" className="block text-sm font-medium text-dark">
          Service interest
        </label>
        <select
          id="consult-service"
          name="serviceInterest"
          className="mt-1 w-full rounded-lg border border-light-border bg-input-bg px-4 py-2.5 text-sm text-dark focus:border-gold focus:ring-1 focus:ring-gold"
        >
          <option value="">Select a service (optional)</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>{s.title}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="consult-times" className="block text-sm font-medium text-dark">
          Preferred days / times
        </label>
        <input
          id="consult-times"
          name="preferredTimes"
          type="text"
          maxLength={200}
          className="mt-1 w-full rounded-lg border border-light-border bg-input-bg px-4 py-2.5 text-sm text-dark placeholder:text-muted focus:border-gold focus:ring-1 focus:ring-gold"
          placeholder="e.g., Weekday evenings, Saturday mornings"
        />
      </div>

      <div>
        <label htmlFor="consult-message" className="block text-sm font-medium text-dark">
          Message <span className="text-rose">*</span>
        </label>
        <textarea
          id="consult-message"
          name="message"
          required
          maxLength={1000}
          rows={4}
          className="mt-1 w-full rounded-lg border border-light-border bg-input-bg px-4 py-2.5 text-sm text-dark placeholder:text-muted focus:border-gold focus:ring-1 focus:ring-gold"
          placeholder="Tell us about what you're looking for..."
          aria-describedby={errors.message ? 'message-error' : undefined}
          aria-invalid={!!errors.message}
        />
        {errors.message && <p id="message-error" className="mt-1 text-xs text-rose" role="alert">{errors.message}</p>}
      </div>

      {status === 'error' && (
        <p className="rounded-lg bg-rose/10 p-3 text-sm text-rose" role="alert">
          Something went wrong. Please try again or call us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full rounded-full bg-dark px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-charcoal disabled:opacity-50"
      >
        {status === 'submitting' ? 'Sending...' : 'Send Consultation Request'}
      </button>
    </form>
  );
}
