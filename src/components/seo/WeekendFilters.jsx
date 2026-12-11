import React from 'react';

export default function WeekendFilters({ sales, region, setRegion, day, setDay, direct, setDirect }) {
  const states = [...new Set(sales.map(s => s.state).filter(Boolean))].sort();
  const dates = [...new Set(sales.map(s => s.date))].sort();
  const selectClass = 'block mt-1 w-full rounded-xl border border-border bg-background p-3 text-base';
  return <div className="my-6 grid gap-4 rounded-2xl border border-border bg-card p-5 text-sm font-semibold text-foreground sm:grid-cols-3">
    <label>State
      <select value={region} onChange={e=>setRegion(e.target.value)} className={selectClass}>
        <option value="">All states</option>
        {states.map(state => <option key={state}>{state}</option>)}
      </select>
    </label>
    <label>Sale day
      <select value={day} onChange={e=>setDay(e.target.value)} className={selectClass}>
        <option value="">All dates</option>
        {dates.map(date => <option key={date} value={date}>{new Date(date + 'T12:00:00').toLocaleDateString('en-US', {weekday:'long',month:'short',day:'numeric'})}</option>)}
      </select>
    </label>
    <label className="flex items-center gap-3 self-end py-3">
      <input type="checkbox" checked={direct} onChange={e=>setDirect(e.target.checked)} className="h-5 w-5" />
      Only posts by hosts
    </label>
  </div>;
}
