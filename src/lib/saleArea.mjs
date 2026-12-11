// Match a city, not an entire state. Handle Queens mail addresses that use a neighborhood.
const groups = {
  Brooklyn: ['brooklyn','williamsburg','park slope','crown heights','greenpoint','bushwick','bed-stuy','bedford-stuyvesant','sunset park','carroll gardens','bay ridge','flatbush','red hook','dumbo','cobble hill'],
  Queens: ['queens','astoria','long island city','jackson heights','flushing','jamaica','queens village','bayside','ridgewood','sunnyside','elmhurst','woodside','forest hills','rego park','fresh meadows','kew gardens','corona','richmond hill','far rockaway','rockaway park','middle village','maspeth','woodhaven','ozone park'],
  Manhattan: ['manhattan','new york','harlem','upper west side','upper east side','east village','west village','chelsea','inwood','washington heights','soho'],
  Bronx: ['the bronx','bronx','riverdale','pelham bay','fordham'],
  'Staten Island': ['staten island']
};
const norm = v => String(v || '').trim().toLowerCase().replace(/\s+/g, ' ');
export function saleArea(sale, area, state = 'NY') {
  const region = norm(sale.state).replace(/^new york$/, 'ny').replace(/^new jersey$/, 'nj');
  if (region && region !== norm(state)) return false;
  const city = norm(sale.city);
  const local = norm(sale.general_location).split(',').map(norm).filter(Boolean);
  const zip = String(sale.zip_code || '').slice(0,5);
  if (area === 'Hoboken') return ['hoboken','jersey city'].includes(city);
  if (state !== 'NY') return city === norm(area) || local.includes(norm(area));
  const nyc = area === 'New York City' || area === 'NYC';
  if (nyc && ['nyc','new york city'].includes(city)) return true;
  const byName = Object.keys(groups).find(b => groups[b].includes(city) && city !== 'new york');
  if (byName) return nyc || byName === area;
  const byZip = /^112\d{2}$/.test(zip) ? 'Brooklyn' :
    /^(113|114|116)\d{2}$|^1110[1-6]$|^1100[45]$/.test(zip) ? 'Queens' :
    /^104\d{2}$/.test(zip) ? 'Bronx' : /^103\d{2}$/.test(zip) ? 'Staten Island' :
    /^10[012]\d{2}$/.test(zip) ? 'Manhattan' : null;
  if (byZip) return nyc || area === byZip;
  const byLocation = Object.keys(groups).find(b => local.some(p => p !== 'new york' && groups[b].includes(p)));
  if (byLocation) return nyc || area === byLocation;
  return (nyc || area === 'Manhattan') && city === 'new york';
}
export function weekendWindow(now = new Date()) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  if (now.getDay() !== 0) start.setDate(now.getDate() + 6 - now.getDay());
  const end = new Date(start);
  if (start.getDay() === 6) end.setDate(start.getDate() + 1);
  end.setHours(23,59,59,999);
  return { start, end };
}
