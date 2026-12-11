import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calculator, Truck, MapPinned } from 'lucide-react';

const tools = [
  [Calculator, 'Set prices and print tags', 'Calculate your asking total, set a private minimum and print a price card for each group of items.', '/guides-pricing-yard-sale-items'],
  [Truck, 'Is that free find worth it?', 'Compare travel, delivery and cleanup costs with the price of a similar find nearby.', '/free-stuff-nyc'],
  [MapPinned, 'Check your NYC setup', 'Find the city rules for private yards, shared stoops, public sidewalks and block sales.', '/guides-permit-requirements-nyc'],
];

export default function HomeTools() {
  return <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <h2 className="mb-5 font-heading text-2xl font-bold text-foreground">Before you head outside</h2>
    <div className="grid gap-4 md:grid-cols-3">
      {tools.map(([Icon, title, body, url]) => <Link key={url} to={url} className="rounded-2xl border border-border bg-card p-5 hover:border-primary hover:shadow-card">
        <div className="mb-4 flex items-center justify-between text-primary"><Icon aria-hidden="true" /><ArrowUpRight aria-hidden="true" className="h-5 w-5" /></div>
        <h3 className="font-heading text-lg font-bold text-foreground">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
      </Link>)}
    </div>
    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-primary">
      <Link className="underline underline-offset-4" to="/about">Where listings come from</Link>
      <Link className="underline underline-offset-4" to="/contact">Report a correction</Link>
      <a className="underline underline-offset-4" href="/legal#privacy">Privacy</a>
    </div>
  </section>;
}
