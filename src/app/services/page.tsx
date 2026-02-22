import type { Metadata } from 'next';
import { getActiveServices } from '@/data/services';
import ServiceCard from '@/components/ServiceCard';
import ServicesFilter from './ServicesFilter';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore our full range of beauty services including hair colouring, cuts, nails, brows, lashes, facials, and bridal packages at Lumière Beauty Studio in Vancouver.',
};

export default function ServicesPage() {
  const services = getActiveServices();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-dark">Our Services</h1>
        <p className="mt-3 text-muted">
          From expert colour and precision cuts to relaxing facials and intricate nail art — discover the full range of treatments at Lumière.
        </p>
      </div>
      <ServicesFilter services={services} />
    </div>
  );
}
