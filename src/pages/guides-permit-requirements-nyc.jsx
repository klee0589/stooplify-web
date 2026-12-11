import React from 'react';
import { GuideContent } from '@/components/GuideContent';
import SEO from '@/components/SEO';

export default function GuidePermitRequirementsNYC() {
  return <div className="min-h-screen bg-muted py-8">
    <SEO title="NYC Stoop Sale Rules for Private Yards and Sidewalks | Stooplify" description="Check NYC311 licensing exceptions, building permission, sidewalk rules and block sale permits before hosting your sale."
      canonical="https://stooplify.com/guides-permit-requirements-nyc" keywords="" />
    <div className="max-w-4xl mx-auto px-3 md:px-8">
      <GuideContent guide="permit" image="https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=1200&h=400&fit=crop" />
    </div>
  </div>;
}
