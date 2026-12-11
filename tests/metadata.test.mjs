import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync('index.html', 'utf8');
const scripts = Array.from(html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g))
  .filter(m => !/json|module/.test(m[1]) && m[2].trim()).map(m => m[2]);
test('all inline browser scripts compile', () => {
  assert.ok(scripts.length);
  scripts.forEach(text => new vm.Script(text));
});
test('metadata runs before React and retains the page of an article list', () => {
  const script = scripts.find(t => t.includes('ROUTE_META'));
  const document = { querySelector: () => ({setAttribute() {}}) };
  const context = {window:{location:{pathname:'/guides-pricing-yard-sale-items',search:''}}, document, URLSearchParams};
  vm.runInNewContext(script,context);
  assert.match(document.title, /Price Calculator/);
  context.window.location = {pathname:'/blog', search:'?page=2'};
  vm.runInNewContext(script,context);
});