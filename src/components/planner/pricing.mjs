const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const dollars = cents => currency.format(cents / 100);

export const sample = [
  { id: 1, name: 'Books', qty: '8', ask: '2', min: '1' },
  { id: 2, name: 'Table lamp', qty: '1', ask: '20', min: '14' },
];

function cents(value) {
  const str = value.trim();
  if (!/^(?:\d{1,6}(?:\.\d{0,2})?|\.\d{1,2})$/.test(str)) return null;
  const [whole, fraction = ''] = str.split('.');
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
}

export function priceLine({ name, qty, ask, min }) {
  const price = cents(ask);
  const floor = cents(min);
  const count = Number(qty);
  if (!name.trim()) return { error: 'Give this item a name for its price card.', field: 'name' };
  if (!/^\d{1,4}$/.test(qty) || count < 1) return { error: 'Enter a quantity from 1 to 9,999.', field: 'qty' };
  if (price === null || floor === null) return {
    error: 'Enter dollars from 0 to 999,999.99 with up to two decimal places.',
    field: price === null ? 'ask' : 'min',
  };
  if (floor > price) return { error: 'Set the minimum at or below the asking price.', field: 'min' };
  return {
    count, asking: count * price, minimum: count * floor,
    card: { name: name.trim(), price: price ? dollars(price) : 'Free', each: count > 1 },
  };
}

export function totalPrices(lines) {
  if (!lines.length || lines.some(line => line.error)) return null;
  return lines.reduce((totals, line) => ({
    count: totals.count + line.count,
    asking: totals.asking + line.asking,
    minimum: totals.minimum + line.minimum,
  }), { count: 0, asking: 0, minimum: 0 });
}
