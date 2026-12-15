import ListingSource from '@/components/sales/ListingSource';
import { weekendWindow } from '@/lib/saleArea.mjs';
import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { activeSaleQuery } from '@/lib/listingLifecycle';
import { Calendar, MapPin, Clock, PlusCircle, ArrowRight } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function WeekendSales() {
  const { start, end } = weekendWindow();
  const satStr = format(start, 'yyyy-MM-dd');
  const sunStr = format(end, 'yyyy-MM-dd');

  const { data: sales = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['weekendSales', satStr, sunStr],
    queryFn: async () => {
      const rows = await base44.entities.YardSale.filter(activeSaleQuery({ status: 'approved', date: { $gte: satStr, $lte: sunStr } }), 'date', 500);
      return rows.filter(s => !s.is_free_item && !(new Date(s.date + 'T' + (s.end_time || '23:59')) < new Date()));
    },
    staleTime: 120000,
  });

  const weekendLabel = (() => {
    const sat = parseISO(satStr);
    const sun = parseISO(sunStr);
    if (satStr === sunStr) return format(sun, 'MMM d');
    const sameMonth = sat.getMonth() === sun.getMonth();
    if (sameMonth) {
      return `${format(sat, 'MMM d')}–${format(sun, 'd')}`;
    }
    return `${format(sat, 'MMM d')} – ${format(sun, 'MMM d')}`;
  })();

  // November through March: the outdoor season is over, so an empty weekend is
  // expected rather than a sign the site is broken.
  const isOffSeason = [10, 11, 0, 1, 2].includes(new Date().getMonth());

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-semibold mb-3">
              <Calendar className="w-3.5 h-3.5" />
              {weekendLabel}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: 'Poppins, sans-serif' }}>
              This Weekend's Sales
            </h2>
            <p className="text-muted-foreground mt-1 text-sm md:text-base">
              {isError ? 'Could not load this weekend’s listings.' : isLoading ? 'Checking weekend listings…' : sales.length + (sales.length === 1 ? ' listing' : ' listings') + ' across the US.'} Check the source and pickup terms before you go.
            </p>
          </div>
          <Link
            to="/yard-sales-near-me-this-weekend"
            className="hidden sm:inline-flex items-center gap-1.5 text-primary font-medium text-sm hover:underline whitespace-nowrap"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-40 bg-card border border-border rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : isError ? (
          <button type="button" className="font-semibold underline" onClick={() => refetch()}>Try again</button>
        ) : sales.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center"
          >
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <PlusCircle className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
              No sales listed for this weekend yet
            </h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              {isOffSeason
                ? 'NYC stoop sale season runs from late April through October, and the weeks around the holidays are the quietest of the year. Sales still appear — moving sales, apartment cleanouts and indoor estate sales — so check the map and the calendar rather than waiting for a Saturday morning.'
                : 'Hosting a sale? Add the date and neighborhood so shoppers can plan ahead.'}
            </p>
            {isOffSeason ? (
              <div className="grid sm:grid-cols-3 gap-3 max-w-2xl mx-auto mb-6 text-left">
                <Link to="/yard-sales" className="p-4 bg-background border border-border rounded-xl hover:border-primary transition-colors">
                  <p className="font-semibold text-foreground text-sm mb-1">Check the live map</p>
                  <p className="text-xs text-muted-foreground">Every upcoming sale, wherever it is.</p>
                </Link>
                <Link to="/free-items" className="p-4 bg-background border border-border rounded-xl hover:border-primary transition-colors">
                  <p className="font-semibold text-foreground text-sm mb-1">Free curbside finds</p>
                  <p className="text-xs text-muted-foreground">Giveaways keep going through winter.</p>
                </Link>
                <Link to="/guides-pricing-yard-sale-items" className="p-4 bg-background border border-border rounded-xl hover:border-primary transition-colors">
                  <p className="font-semibold text-foreground text-sm mb-1">Plan next season</p>
                  <p className="text-xs text-muted-foreground">Price your items and print tags now.</p>
                </Link>
              </div>
            ) : null}
            <Link
              to="/add-yard-sale"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              List Your Sale — Free
            </Link>
          </motion.div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sales.slice(0, 6).map((sale, i) => (
              <motion.div
                key={sale.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/YardSaleDetails?id=${sale.id}`}
                  className="block bg-card border border-border rounded-2xl overflow-hidden hover:border-primary hover:shadow-card-hover transition-all group h-full"
                >
                  {!sale.is_imported && sale.photos?.length > 0 ? (
                    <div className="h-32 overflow-hidden bg-muted">
                      <img
                        src={sale.photos[0]}
                        alt={sale.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                  ) : null}
                  <div className="p-4">
                    <ListingSource sale={sale} />
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1 mb-2">
                      {sale.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {format(parseISO(sale.date), 'EEE, MMM d')}
                      </span>
                      {sale.start_time && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {sale.start_time}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="truncate">
                        {sale.city && sale.state ? [sale.city,sale.state].join(", ") : sale.general_location || `${sale.city}, ${sale.state}`}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {sales.length > 0 && (
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              to="/add-yard-sale"
              className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:underline"
            >
              <PlusCircle className="w-4 h-4" />
              List your sale — free
            </Link>
            <Link
              to="/yard-sales-near-me-this-weekend"
              className="inline-flex items-center gap-1.5 text-primary font-medium text-sm hover:underline"
            >
              Filter by state and day <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}