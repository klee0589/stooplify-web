import React, { useState } from 'react';

const fields = ['Round-trip travel ($)', 'Van or delivery ($)', 'Cleaning or parts ($)', 'Local alternative ($)'];
const money = n => (n / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export default function PickupCost() {
  const [fees, setFees] = useState(['6', '20', '4', '35']);
  const valid = fees.every(f => /^(?:\d{1,6}(?:\.\d{0,2})?|\.\d\d?)$/.test(f.trim()));
  const [travel, delivery, parts, nearby] = fees.map(f => Math.round(Number(f) * 100));
  const total = travel + delivery + parts;
  const difference = nearby - total;
  return <section className="my-8 rounded-2xl bg-card p-5 text-foreground border border-border sm:p-8">
    <h2 className="text-2xl font-bold">Is a free pickup worth the trip?</h2>
    <p className="mt-2 leading-relaxed">Compare a free find with a similar item you could get nearby. Replace the example amounts with your own costs. Use zero for any expense you can skip.</p>
    <div className="my-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {fields.map((label, i) => <label key={label} className="text-sm font-semibold">{label}
        <input inputMode="decimal" type="text" maxLength={10} value={fees[i]} onChange={e => setFees(fees.map((f, j) => i === j ? e.target.value : f))}
          className="block mt-2 w-full rounded-lg border border-border bg-background p-3 text-base" />
      </label>)}
    </div>
    <output aria-live="polite" className="block rounded-xl bg-muted p-4 font-semibold">{valid
      ? 'Pickup costs ' + money(total) + '. ' + (difference === 0 ? 'Both options cost the same.' : difference > 0 ? 'You save ' + money(difference) + ' by picking it up.' : 'The nearby option costs ' + money(-difference) + ' less.')
      : 'Enter each cost from $0 to $999,999.99 using up to two decimal places.'}</output>
    <p className="mt-3 text-sm text-muted-foreground">Count a van or fare just once. If the difference is small, compare the time, stairs and risk of a missed pickup before you leave.</p>
  </section>;
}
