import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Snowflake, X } from 'lucide-react';
import { createPageUrl } from '@/utils';

const DISMISS_KEY = 'stooplify_holiday_banner_dismissed';

export default function HolidayBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(DISMISS_KEY) !== '1') setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div className="relative bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-10 py-2.5 text-center">
        <Snowflake className="hidden h-4 w-4 shrink-0 text-holiday-gold sm:block" />
        <p className="text-xs sm:text-sm font-medium">
          <span className="font-heading font-semibold">Happy Holidays from Stooplify.</span>{' '}
          <span className="text-primary-foreground/85">
            Last-minute gifts, decorations and free finds are waiting at sales near you.
          </span>
        </p>
        <Link
          to="/yard-sales"
          className="hidden shrink-0 rounded-full bg-holiday-gold px-3 py-1 text-xs font-semibold text-holiday-gold-foreground hover:opacity-90 transition-opacity sm:inline-flex"
        >
          Find holiday deals
        </Link>
      </div>
      <button
        type="button"
        aria-label="Dismiss holiday message"
        onClick={() => {
          localStorage.setItem(DISMISS_KEY, '1');
          setVisible(false);
        }}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}