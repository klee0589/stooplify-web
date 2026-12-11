import CityLandingPage from '../components/seo/CityLandingPage';

const config = {
  city: 'Bronx',
  state: 'NY',
  title: 'Bronx Garage Sales',
  metaTitle: 'Garage Sales in the Bronx | Upcoming Listings | Stooplify',
  metaDescription: 'Check dates, locations and sources for upcoming garage, yard and estate sales in the Bronx. See how to plan your pickup and find the map.',
  keywords: 'garage sales bronx, bronx garage sale, bronx yard sale, riverdale garage sale, fordham stoop sale, bronx NYC yard sales',
  h1: 'Garage Sales in the Bronx',
  intro: 'If you plan to drive between Riverdale and Pelham Bay, start with the sale that closes earlier. Ask for pickup instructions and agree on a meeting place before loading furniture.',
  canonicalUrl: 'https://stooplify.com/garage-sales-bronx',
  neighborhoods: ['Riverdale', 'Fordham', 'Pelham Bay', 'Mott Haven', 'Tremont', 'Norwood', 'Kingsbridge', 'Soundview', 'Throgs Neck', 'Co-op City', 'Wakefield', 'Woodlawn'],
  relatedCities: [
    { label: 'Brooklyn', url: '/stoop-sales-brooklyn' },
    { label: 'Queens', url: '/stoop-sales-queens' },
    { label: 'Manhattan', url: '/stoop-sales-manhattan' },
    { label: 'All NYC', url: '/garage-sales-nyc' },
  ],
  relatedGuides: [
    { label: 'How to Advertise Your Sale', url: '/guides-advertise-yard-sale' },
    { label: 'Best Days to Host', url: '/guides-best-time-yard-sale' },
    { label: 'NYC Permit Requirements', url: '/guides-permit-requirements-nyc' },
    { label: 'How to Price Your Items', url: '/guides-pricing-yard-sale-items' },
  ],
};

export default function GarageSalesBronx() {
  return <CityLandingPage config={config} />;
}