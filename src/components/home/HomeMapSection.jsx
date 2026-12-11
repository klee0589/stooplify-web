import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { activeSaleQuery, localDateStr } from '@/lib/listingLifecycle';
import SaleMap from '../sales/SaleMap';
import SectionHeader from './SectionHeader';

export default function HomeMapSection() {
  const today = localDateStr();

  const { data: sales = [] } = useQuery({
    queryKey: ['homeMapSales', today],
    queryFn: async () => {
      const page = await base44.entities.YardSale.filter(
        activeSaleQuery({ status: 'approved', date: { $gte: today } }),
        { sort: 'date', limit: 500 }
      );
      return Array.isArray(page) ? page : (page?.items || []);
    },
    staleTime: 120000,
  });

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Live map"
          title="Find your next stop"
          subtitle={
            sales.length > 0
              ? `${sales.length} upcoming listing${sales.length === 1 ? '' : 's'} in the map search. Tap a pin to see the details.`
              : 'Check back for new listings if you don’t see a pin nearby.'
          }
          action={
            <Link to="/yard-sales" className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4">
              Open the full map <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="relative h-[420px] overflow-hidden rounded-2xl border border-border shadow-card md:h-[520px]">
          <SaleMap sales={sales} />
        </div>
      </div>
    </section>
  );
}