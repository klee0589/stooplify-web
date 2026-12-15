import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { BarChart2, MousePointerClick, Eye, Percent, DollarSign, RefreshCw, ExternalLink, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

function Stat({ icon: Icon, label, value, hint }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium">
        <Icon className="h-4 w-4" /> {label}
      </div>
      <p className="mt-2 text-2xl font-heading font-bold text-foreground">{value}</p>
      {hint && <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export default function AdPerformance() {
  const [user, setUser] = useState(null);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await base44.functions.invoke('adsenseReport', {});
      setData(res.data);
    } catch (e) {
      setError(e?.response?.data?.error || e.message || 'Could not read AdSense data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    base44.auth.me().then((me) => {
      setUser(me);
      if (me?.role === 'admin') load();
      else setLoading(false);
    }).catch(() => base44.auth.redirectToLogin());
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
      </div>
    );
  }

  if (user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="font-semibold text-destructive">Admin access required.</p>
      </div>
    );
  }

  const currency = data?.currency || 'USD';
  const money = (value) => {
    const n = Number(value);
    return Number.isFinite(n)
      ? n.toLocaleString('en-US', { style: 'currency', currency })
      : value;
  };

  return (
    <div className="min-h-screen bg-background py-10 px-4">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <BarChart2 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-heading font-bold text-foreground">Ad performance</h1>
              <p className="text-sm text-muted-foreground">Clicks and earnings reported by AdSense · {data?.range || 'Last 30 days'}</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={load} disabled={loading}>
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>

        {loading && (
          <div className="rounded-xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
            Reading your AdSense reports…
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-5 text-sm text-destructive">
            <p className="flex items-center gap-2 font-semibold"><AlertCircle className="h-4 w-4" /> AdSense reports could not be read</p>
            <p className="mt-2">{error}</p>
          </div>
        )}

        {!loading && !error && data && !data.configured && (
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-heading font-semibold text-foreground">Connect AdSense reporting</h2>
            <p className="mt-2 text-sm text-muted-foreground">{data.reason}</p>
            <ol className="mt-4 space-y-2 text-sm text-muted-foreground list-decimal pl-5">
              <li>In Google Cloud Console, enable the <strong>AdSense Management API</strong> and create an OAuth client (type: Web application).</li>
              <li>In the Google OAuth Playground, authorize the scope <code className="rounded bg-muted px-1">https://www.googleapis.com/auth/adsense.readonly</code> and exchange the code for a refresh token.</li>
              <li>Save the client ID, client secret and refresh token as the three ADSENSE secrets.</li>
            </ol>
            <a
              href="https://developers.google.com/adsense/management/getting_started"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              AdSense Management API setup <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {!loading && !error && data?.configured && (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Stat icon={MousePointerClick} label="Clicks" value={data.totals.clicks.toLocaleString()} hint="People who clicked an ad" />
              <Stat icon={Eye} label="Impressions" value={data.totals.impressions.toLocaleString()} hint="Ad views served" />
              <Stat icon={Percent} label="CTR" value={`${data.totals.ctr.toFixed(2)}%`} hint="Clicks ÷ impressions" />
              <Stat icon={DollarSign} label="Earnings" value={money(data.totals.earnings)} hint="Estimated, last 30 days" />
            </div>

            {data.pages.length > 0 && (
              <div className="mt-6 overflow-hidden rounded-xl border border-border bg-card">
                <div className="border-b border-border px-4 py-3">
                  <h2 className="font-heading font-semibold text-foreground">Top pages by clicks</h2>
                </div>
                <div className="divide-y divide-border">
                  {data.pages.map((row) => (
                    <div key={row.page} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                      <span className="truncate text-muted-foreground">{row.page.replace('https://stooplify.com', '') || '/'}</span>
                      <span className="flex shrink-0 items-center gap-4 tabular-nums">
                        <span className="font-semibold text-foreground">{row.clicks} clicks</span>
                        <span className="text-muted-foreground">{money(row.earnings)}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {data.daily.length > 0 && (
              <div className="mt-6 overflow-hidden rounded-xl border border-border bg-card">
                <div className="border-b border-border px-4 py-3">
                  <h2 className="font-heading font-semibold text-foreground">Daily clicks</h2>
                </div>
                <div className="divide-y divide-border">
                  {data.daily.slice(-14).reverse().map((row) => (
                    <div key={row.date} className="flex items-center justify-between px-4 py-2 text-sm">
                      <span className="text-muted-foreground">{row.date}</span>
                      <span className="flex items-center gap-4 tabular-nums">
                        <span className="font-semibold text-foreground">{row.clicks}</span>
                        <span className="text-muted-foreground">{money(row.earnings)}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-4 text-xs text-muted-foreground">
              Clicks are counted by Google, not by the page: AdSense ads run inside Google's own frame, so the publisher reports are the only accurate click source. Ad blockers and consent choices can reduce both impressions and clicks.
            </p>
          </>
        )}
      </div>
    </div>
  );
}