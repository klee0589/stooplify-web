import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { secrets } from 'base44:runtime';

/**
 * Live AdSense performance for the admin dashboard.
 *
 * AdSense clicks cannot be read from page code: the ads render inside Google's
 * own cross-origin frame, so the publisher reports are the only source of truth
 * for clicks, CTR and earnings. This function reads those reports with a stored
 * OAuth refresh token (AdSense Management API v2) and hands the numbers to the
 * admin page. It never writes anything and never exposes the credentials.
 */

const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const API = 'https://adsense.googleapis.com/v2';
const TIMEOUT = 15000;

async function readSecret(name: string) {
  try {
    return secrets.get(name) || '';
  } catch (_error) {
    return '';
  }
}

async function getAccessToken() {
  const clientId = await readSecret('ADSENSE_CLIENT_ID');
  const clientSecret = await readSecret('ADSENSE_CLIENT_SECRET');
  const refreshToken = await readSecret('ADSENSE_REFRESH_TOKEN');
  if (!clientId || !clientSecret || !refreshToken) return null;

  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
    signal: AbortSignal.timeout(TIMEOUT),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Google token request failed (${res.status}): ${detail.slice(0, 200)}`);
  }

  const data = await res.json();
  if (!data.access_token) throw new Error('Google did not return an access token');
  return data.access_token;
}

async function googleGet(token: string, url: string) {
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(TIMEOUT),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body?.error?.message || `AdSense request failed (${res.status})`);
  }
  return body;
}

function cell(row: any, index: number) {
  return row?.cells?.[index]?.value ?? '';
}

function toNumber(value: any) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

export default async function (req: Request) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const token = await getAccessToken();
    if (!token) {
      return Response.json({
        configured: false,
        reason: 'Add ADSENSE_CLIENT_ID, ADSENSE_CLIENT_SECRET and ADSENSE_REFRESH_TOKEN on the Secrets page to read live click data.',
      });
    }

    const accounts = await googleGet(token, `${API}/accounts`);
    const accountName = accounts?.accounts?.[0]?.name;
    if (!accountName) {
      return Response.json({ configured: false, reason: 'This Google account is not linked to an AdSense account yet.' });
    }

    const reportUrl = (params: Record<string, string>) =>
      `${API}/${accountName}/reports:generate?${new URLSearchParams(params).toString()}`;

    const [totalsReport, dailyReport, pagesReport] = await Promise.all([
      googleGet(token, reportUrl({ dateRange: 'LAST_30_DAYS', metrics: 'CLICKS', metrics: 'IMPRESSIONS', metrics: 'PAGE_VIEWS_CTR', metrics: 'ESTIMATED_EARNINGS' })),
      googleGet(token, reportUrl({ dateRange: 'LAST_30_DAYS', dimensions: 'DATE', metrics: 'CLICKS', metrics: 'IMPRESSIONS', metrics: 'ESTIMATED_EARNINGS', orderBy: '+date' })),
      googleGet(token, reportUrl({ dateRange: 'LAST_30_DAYS', dimensions: 'PAGE_URL', metrics: 'CLICKS', metrics: 'IMPRESSIONS', metrics: 'ESTIMATED_EARNINGS', orderBy: '-clicks', limit: '15' })),
    ]);

    const totalRow = totalsReport?.totals?.[0] || totalsReport?.rows?.[0];
    const totals = {
      clicks: toNumber(cell(totalRow, 0)),
      impressions: toNumber(cell(totalRow, 1)),
      ctr: toNumber(cell(totalRow, 2)),
      earnings: cell(totalRow, 3) || '0',
    };

    const daily = (dailyReport?.rows || []).map((row: any) => ({
      date: cell(row, 0),
      clicks: toNumber(cell(row, 1)),
      impressions: toNumber(cell(row, 2)),
      earnings: cell(row, 3) || '0',
    }));

    const pages = (pagesReport?.rows || []).map((row: any) => ({
      page: cell(row, 0),
      clicks: toNumber(cell(row, 1)),
      impressions: toNumber(cell(row, 2)),
      earnings: cell(row, 3) || '0',
    }));

    return Response.json({
      configured: true,
      account: accounts?.accounts?.[0]?.displayName || accountName,
      currency: totalsReport?.headers?.[3]?.currencyCode || 'USD',
      range: 'Last 30 days',
      totals,
      daily,
      pages,
    });
  } catch (error) {
    console.error('adsenseReport failed:', error?.message);
    return Response.json({ error: error?.message || 'Could not read AdSense data' }, { status: 500 });
  }
}