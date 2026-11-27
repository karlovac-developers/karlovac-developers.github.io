import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortCompanies, categoriesInUse, searchKey } from '../src/lib/companies.ts';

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
