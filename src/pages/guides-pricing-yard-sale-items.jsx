import React from 'react';
import { GuideContent } from '@/components/GuideContent';
import SEO from '@/components/SEO';

export default function GuidePricingYardSaleItems() {
  return <div className="min-h-screen bg-muted py-8">
    <SEO title="Yard Sale Price Calculator and Printable Tags | Stooplify" description="Set asking prices and minimums, compare bundle offers and print price cards for your sale. Includes an editable worked example."
      canonical="https://stooplify.com/guides-pricing-yard-sale-items" keywords="" />
    <div className="max-w-4xl mx-auto px-3 md:px-8">
      <GuideContent guide="pricing" image="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=400&fit=crop" />
    </div>
  </div>;
}
