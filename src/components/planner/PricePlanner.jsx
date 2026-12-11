import React, { useRef, useState } from 'react';
import { Plus, Printer } from 'lucide-react';
import PriceRow from '@/components/planner/PriceRow';
import { dollars, priceLine, sample, totalPrices } from '@/components/planner/pricing.mjs';
import { printCards } from '@/components/planner/printCards.mjs';

export default function PricePlanner() {
  const [rows, setRows] = useState(sample);
  const nextId = useRef(3);
  const lines = rows.map(priceLine);
  const totals = totalPrices(lines);
  const add = () => setRows([...rows, { id: nextId.current++, name: '', qty: '1', ask: '', min: '' }]);
  return (
    <section id="price-planner" data-clarity-mask="true" aria-labelledby="planner-title" className="ph-no-capture not-prose my-6 scroll-mt-24 space-y-4 rounded-2xl border border-border bg-card p-4 text-foreground print:hidden sm:p-6">
      <h2 id="planner-title" className="text-xl font-bold tracking-tight">Plan your sale prices</h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Edit the example below. Enter your asking price and the least you’d accept for each piece. Changes last until you leave this page.
      </p>
      {rows.map((row, index) => (
        <PriceRow key={row.id} row={row} index={index} line={lines[index]}
          onChange={(key, value) => setRows(rows.map(r => r.id === row.id ? { ...r, [key]: value } : r))}
          onRemove={() => setRows(rows.filter(r => r.id !== row.id))} />
      ))}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
        <button type="button" onClick={add} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-3 hover:bg-muted">
          <Plus className="h-4 w-4" aria-hidden="true" /> Add item
        </button>
        {!rows.length && <button type="button" className="min-h-11 underline" onClick={() => setRows(sample)}>Load example</button>}
      </div>
      <div aria-live="polite" aria-atomic="true" className="rounded-xl bg-muted p-4">
        {totals ? <>
          <div className="text-sm">If you sell {totals.count === 1 ? 'one item' : 'all ' + totals.count + ' items'}</div>
          <div className="mt-2 flex flex-wrap gap-x-8 gap-y-2 font-semibold tabular-nums">
            <span>Asking <strong className="block text-xl">{dollars(totals.asking)}</strong></span>
            <span>Minimum <strong className="block text-xl">{dollars(totals.minimum)}</strong></span>
          </div>
        </> : <span className="text-sm">{rows.length ? 'Complete each row to see your totals.' : 'Add your first item to start.'}</span>}
      </div>
      <button type="button" disabled={!totals} onClick={() => printCards(lines.map(line => line.card))}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50">
        <Printer className="h-4 w-4" aria-hidden="true" /> Print price cards
      </button>
      <p className="text-xs text-muted-foreground">One card per row. Only item names and asking prices appear on the cards. Your minimum stays private.</p>
    </section>
  );
}
