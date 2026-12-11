import { test } from 'node:test';
import assert from 'node:assert/strict';
import { priceLine, sample, totalPrices } from '../src/components/planner/pricing.mjs';

const price = changes => priceLine({ ...sample[0], ...changes });

test('sample sale covers 9 pieces at $36 asking and $22 minimum', () => {
  assert.deepEqual(totalPrices(sample.map(priceLine)), { count: 9, asking: 3600, minimum: 2200 });
});

test('cents stay exact, and removing a line changes the total', () => {
  assert.deepEqual(totalPrices([price({ qty: '3', ask: '1.10', min: '.07' })]), { count: 3, asking: 330, minimum: 21 });
  assert.equal(totalPrices([]), null);
});

test('rejects invalid quantities, money, names, and reversed prices', () => {
  for (const row of [{ qty: '0' }, { qty: '1.5' }, { qty: '-1' }, { qty: '10000' }, { name: ' ' },
    { ask: '' }, { ask: '2.001' }, { ask: '3e4' }, { min: '-1' }, { min: '2.01' }, { min: '' }]) {
    assert.ok(price(row).error);
    assert.equal(totalPrices([price({}), price(row)]), null);
  }
});

test('cards only expose the public asking price and support free offers', () => {
  assert.deepEqual(price({}).card, { name: 'Books', price: '$2.00', each: true });
  assert.deepEqual(price({ qty: '1', ask: '0', min: '0' }).card, { name: 'Books', price: 'Free', each: false });
});
