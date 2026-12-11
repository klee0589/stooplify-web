import CityLandingPage from '../components/seo/CityLandingPage';

const config = {
  city: 'Manhattan',
  state: 'NY',
  title: 'Manhattan Garage Sales',
  metaTitle: 'Garage Sales in Manhattan | Upcoming Listings | Stooplify',
  metaDescription: 'Check dates, locations and sources for upcoming garage, yard and estate sales in Manhattan. See how to plan your pickup and find the map.',
  keywords: 'garage sales manhattan, manhattan garage sale, stoop sale manhattan, upper west side yard sale, harlem stoop sale, NYC apartment sale',
  h1: 'Garage Sales in Manhattan',
  intro: 'For an apartment cleanout, confirm the floor and whether a freight elevator needs a booking. Ask the host for the pickup window before hiring a van.',
  canonicalUrl: 'https://stooplify.com/garage-sales-manhattan',
  neighborhoods: ['Upper West Side', 'Upper East Side', 'Harlem', 'Washington Heights', 'Inwood', 'Hell\'s Kitchen', 'Chelsea', 'Greenwich Village', 'East Village', 'Lower East Side', 'SoHo', 'Tribeca', 'Midtown'],
  relatedCities: [
    { label: 'Brooklyn', url: '/stoop-sales-brooklyn' },
    { label: 'Queens', url: '/stoop-sales-queens' },
    { label: 'Bronx', url: '/stoop-sales-bronx' },
    { label: 'All NYC', url: '/garage-sales-nyc' },
  ],
  relatedGuides: [
    { label: 'How to Advertise Your Sale', url: '/guides-advertise-yard-sale' },
    { label: 'NYC Permit Requirements', url: '/guides-permit-requirements-nyc' },
    { label: 'Best Days to Host', url: '/guides-best-time-yard-sale' },
    { label: 'How to Price Items', url: '/guides-pricing-yard-sale-items' },
  ],
};

export default function GarageSalesManhattan() {
  return <CityLandingPage config={config} />;
}