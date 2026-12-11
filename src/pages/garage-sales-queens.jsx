import CityLandingPage from '../components/seo/CityLandingPage';

const config = {
  city: 'Queens',
  state: 'NY',
  title: 'Queens Garage Sales',
  metaTitle: 'Garage Sales in Queens | Upcoming Listings | Stooplify',
  metaDescription: 'Check dates, locations and sources for upcoming garage, yard and estate sales in Queens. See how to plan your pickup and find the map.',
  keywords: 'garage sales near me, queens garage sale, garage sales queens, queens yard sales, yard sales near me queens, astoria yard sale, jackson heights stoop sale, flushing garage sale, queens NYC yard sales',
  h1: 'Garage Sales in Queens',
  intro: 'Queens sellers often list a neighborhood as their city. Look for Jamaica, Astoria or Flushing in the event details. Confirm the street number and cross street before leaving for a pickup.',
  canonicalUrl: 'https://stooplify.com/garage-sales-queens',
  neighborhoods: ['Astoria', 'Jackson Heights', 'Flushing', 'Jamaica', 'Forest Hills', 'Rego Park', 'Ridgewood', 'Elmhurst', 'Corona', 'Sunnyside', 'Long Island City', 'Woodside', 'Bayside', 'Howard Beach'],
  relatedCities: [
    { label: 'Brooklyn', url: '/stoop-sales-brooklyn' },
    { label: 'Manhattan', url: '/stoop-sales-manhattan' },
    { label: 'Bronx', url: '/stoop-sales-bronx' },
    { label: 'All NYC', url: '/garage-sales-nyc' },
  ],
  relatedGuides: [
    { label: 'Advertise Your Queens Sale', url: '/guides-advertise-yard-sale' },
    { label: 'Best Days to Host', url: '/guides-best-time-yard-sale' },
    { label: 'NYC Permit Requirements', url: '/guides-permit-requirements-nyc' },
    { label: 'How to Price Your Items', url: '/guides-pricing-yard-sale-items' },
  ],
};

export default function GarageSalesQueens() {
  return <CityLandingPage config={config} />;
}