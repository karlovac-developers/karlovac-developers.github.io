import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortCompanies, categoriesInUse, searchKey, searchText } from '../src/lib/companies.ts';

const row = (km: number, name: string) => ({ data: { km, name } });

test('companies sort by distance, then by name in Croatian order', () => {
  const sorted = sortCompanies([row(6, 'B'), row(0, 'Č'), row(0, 'C')]);
  assert.deepEqual(sorted.map((c) => c.data.name), ['C', 'Č', 'B']);
});

test('only categories that have a company are in use, in the fixed order', () => {
  const list = (['web', 'software', 'web'] as const).map((category) => ({ data: { category } }));
  assert.deepEqual(categoriesInUse(list), ['software', 'web']);
});

test('search keys ignore case and Croatian diacritics', () => {
  assert.equal(searchKey('Rok ČERNIČ Đurđa Šiško Žižić'), 'rok cernic durda sisko zizic');
});

test('at the same distance, companies with a website or email come first', () => {
  const list = [
    { data: { km: 0, name: 'A', website: undefined, email: undefined } },
    { data: { km: 0, name: 'B', website: 'https://b.hr', email: undefined } },
    { data: { km: 0, name: 'C', website: undefined, email: 'info@c.hr' } },
    { data: { km: 6, name: 'D', website: 'https://d.hr', email: undefined } },
  ];
  assert.deepEqual(sortCompanies(list).map((c) => c.data.name), ['B', 'C', 'A', 'D']);
});

test('searchText covers name, town and both descriptions, folded', () => {
  const text = searchText({ name: 'Open IT', town: 'Duga Resa', description: { hr: 'Računalni sustavi', en: 'Computer systems' } });
  for (const q of ['open it', 'duga resa', 'racunalni', 'computer']) assert.ok(text.includes(q), q);
});
