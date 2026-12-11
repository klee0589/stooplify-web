import React from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import { format, parseISO, isValid } from 'date-fns';

export default function ListingCover({ sale }) {
  const day = parseISO(sale.date || '');
  return <div className="grid h-full min-h-32 w-full place-content-center gap-1 bg-primary/10 px-4 py-7 text-center text-foreground">
    <div className="flex items-center justify-center gap-1.5 text-sm font-semibold">
      <CalendarDays className="h-4 w-4 text-primary" />{isValid(day) ? format(day, 'EEEE, MMM d') : 'Date pending'}
    </div>
    <div className="flex items-center justify-center gap-1 text-lg font-bold">
      <MapPin className="h-4 w-4 shrink-0 text-primary" />
      <span className="line-clamp-1">{[sale.city, sale.state].filter(Boolean).join(', ') || 'Location pending'}</span>
    </div>
  </div>;
}
