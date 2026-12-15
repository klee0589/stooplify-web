# Advertising privacy

December 11, 2026. Sitewide AdSense Auto ads are paused. The ownership meta tag and public/ads.txt remain available. Consent defaults and saved preferences remain intact. Avoid loading an automatic ad script across this single-page application. Before enabling ads, check Google consent configuration and use reviewed placements only on substantive editorial content. Leave search, listings, account, error and empty states free of ad code.

Ad clicks are reported by AdSense, not by page code: the ads run in Google's own
frame, so nothing on the page can observe a click. `/ad-performance` (admin only)
reads the AdSense Management API reports through `adsenseReport` and shows clicks,
impressions, CTR and earnings per page once the three ADSENSE_* secrets are set.

Run node --test tests/*.mjs and npm run build before publishing.
