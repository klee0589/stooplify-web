import React from 'react';
import { Trash2 } from 'lucide-react';

const fields = [
  ['name', 'Item', 'text', 'e.g. Lamp'],
  ['qty', 'Qty', 'numeric', '1'],
  ['ask', 'Ask ($)', 'decimal', '0.00'],
  ['min', 'Min ($)', 'decimal', '0.00'],
];

export default function PriceRow({ row, line, index, onChange, onRemove }) {
  const errorId = 'stoop-price-error-' + row.id;
  return (
    <fieldset className="grid min-w-0 grid-cols-3 gap-2 rounded-xl border border-border bg-background p-3 sm:grid-cols-6">
      <legend className="sr-only">Item {index + 1}</legend>
      {fields.map(([key, label, mode, hint]) => (
        <label key={key} className={key === 'name' ? 'col-span-2 min-w-0' : 'min-w-0'}>
          <span className="text-xs font-semibold text-muted-foreground">{label}</span>
          <input type="text" inputMode={mode} maxLength={key === 'name' ? 50 : 12}
            value={row[key]} placeholder={hint} autoComplete="off"
            aria-invalid={line.field === key} aria-describedby={line.field === key ? errorId : undefined}
            onChange={e => onChange(key, e.target.value)}
            className="mt-1 block h-11 w-full min-w-0 rounded-lg border border-border bg-card px-2 text-base text-foreground focus-visible:ring-2 focus-visible:ring-primary" />
        </label>
      ))}
      <button type="button" onClick={onRemove} aria-label={'Remove item ' + (index + 1)}
        className="col-start-3 row-start-1 flex h-11 w-11 items-center justify-center self-end justify-self-end rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground sm:col-start-6">
        <Trash2 className="h-4 w-4" aria-hidden="true" />
      </button>
      {line.error && <span id={errorId} className="col-span-full text-sm text-destructive">{line.error}</span>}
    </fieldset>
  );
}
