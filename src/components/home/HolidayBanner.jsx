import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Snowflake, X } from 'lucide-react';
import { createPageUrl } from '@/utils';

// Seasonal (Christmas / New Year). Bumping the key brings the banner back for
// the next season even for people who dismissed it last year.
const DISMISS_KEY = 'stooplify_holiday_banner_2026';

export default function HolidayBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(localStorage.getItem(DISMISS_KEY) !== 'dismissed');
  }, []);

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, 'dismissed');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="relative bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2.5 pr-12 sm:px-6 sm:pr-10 lg:px-8">
        <Snowflake className="hidden h-4 w-4 shrink-0 text-holiday-gold sm:block" />
        <p className="text-center text-xs font-medium sm:text-sm">
          Happy holidays! Find last-minute gifts and New Year deals at sales near you.
        </p>
        <Link
          to={createPageUrl('yard-sales')}
          className="hidden shrink-0 items-center justify-center rounded-full bg-holiday-gold px-4 py-1 text-xs font-semibold leading-none text-holiday-gold-foreground transition-opacity hover:opacity-90 sm:inline-flex"
        >
          Browse sales
        </Link>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss holiday message"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-foreground/75 transition-colors hover:text-primary-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}