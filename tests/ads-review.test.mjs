import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('AdSense ownership remains, without sitewide ads',()=>{
  const html = readFileSync('index.html','utf8');
  const account = html.match(/name="google-adsense-account" content="ca-(pub-\d+)"/);
  assert.ok(account);
  assert.ok(readFileSync('public/ads.txt','utf8').includes(account[1]));
  assert.doesNotMatch(html,/adsbygoogle\.js/);
});
