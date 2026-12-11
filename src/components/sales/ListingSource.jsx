import React from 'react';

const directories = {
  'estatesales.net': ['EstateSales.net', 'https://www.estatesales.net/'],
  'yardsaletreasuremap.com': ['Yard Sale Treasure Map', 'https://yardsaletreasuremap.com/'],
  'silive.com': ['SILive', 'https://www.silive.com/'],
};

export default function ListingSource({ sale, details = false }) {
  if (!sale?.is_imported) return null;
  const [name, url] = directories[String(sale.source || '').toLowerCase()] || ['an external directory'];
  if (!details) return <span className="mb-1 block text-xs font-medium leading-5 text-muted-foreground">Imported from {name}</span>;
  return <aside className="rounded-2xl border border-border bg-muted p-4 text-sm leading-relaxed text-foreground">
    <p className="font-semibold">Imported from {url ? <a className="underline underline-offset-2" href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a> : name}</p>
    <p className="mt-1">Search the source for the event title and town to confirm the address, hours and terms. Some events accept online bids and only allow pickup by appointment.</p>
    <a className="mt-2 inline-block font-semibold underline" href="/contact">Report a change or request a correction</a>
  </aside>;
}
