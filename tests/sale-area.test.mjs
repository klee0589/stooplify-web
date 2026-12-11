import test from 'node:test';
import assert from 'node:assert/strict';
import { saleArea, weekendWindow } from '../src/lib/saleArea.mjs';
test('borough, city and state stay distinct', () => {
  for (const [name,area,state,expected] of [
    ['Brooklyn','New York City','NY',true], ['Jamaica','Queens','NY',true], ['Staten Island','Brooklyn','NY',false],
    ['New York','NYC','NY',true], ['Brooklyn','Brooklyn','OH',false], ['Hoboken','NYC','NJ',false],
    ['Hoboken','Hoboken','NJ',true],['Franklin Lakes','Hoboken','NJ',false],['Beacon','NYC','NY',false],
    ['Ronkonkoma','Queens','NY',false], ['Astoria','Brooklyn','NY',false]
  ]) assert.equal(saleArea({city:name,state},area,area==='Hoboken'?'NJ':'NY'),expected,name);
  assert.equal(saleArea({city:'Long Beach',state:'NY',zip_code:'11561'},'Queens'),false);
});
test('weekend includes Sunday and starts no earlier than today', () => {
  for (const [day,a,b] of [[11,12,13],[12,12,13],[13,13,13],[14,19,20]]) {
    const {start,end}=weekendWindow(new Date(2026,11,day,10));
    assert.equal(start.getDate(),a);
    assert.equal(end.getDate(),b);
    assert.equal(end.getHours(),23);
  }
  assert.equal(weekendWindow(new Date(2026,11,31)).end.getFullYear(),2027);
});