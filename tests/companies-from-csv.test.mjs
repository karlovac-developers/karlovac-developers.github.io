import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toCompanies } from '../scripts/companies-from-csv.mjs';

const HEAD = 'Name,Category,What they do,Town,Km from Karlovac,Country,Employees,Founded,Website / contact,Notes,Source';
const csv = (...rows) => [HEAD, ...rows].join('\n') + '\n';
const hr = (id, text = 'Opis') => ({ id, description: { hr: text, en: 'x' } });

test('strips a BOM and maps every CSV category', () => {
  const out = toCompanies('﻿' + csv(
    'A d.o.o.,Software development,x,Karlovac,0,HR,,,,,S',
    'B d.o.o.,IT infrastructure & sysadmin,x,Karlovac,0,HR,,,,,S',
    'C d.o.o.,Web & digital agency,x,Karlovac,0,HR,,,,,S',
    'D d.o.o.,Game development,x,Karlovac,0,HR,,,,,S',
    'E d.o.o.,Hardware,x,Karlovac,0,HR,,,,,S',
  ), ['a', 'b', 'c', 'd', 'e'].map((id) => hr(id)));
  assert.deepEqual(out.map((c) => c.category), ['software', 'infrastructure', 'web', 'games', 'hardware']);
  assert.equal(out[0].name, 'A d.o.o.');
});

test('an unknown category throws', () => {
  assert.throws(() => toCompanies(csv('A d.o.o.,Bakery,x,Karlovac,0,HR,,,,,S'), [hr('a')]), /Bakery/);
});

test('the contact column becomes a website or an email', () => {
  const out = toCompanies(csv(
    'Open IT d.o.o.,Software development,x,Karlovac,0,HR,,,openit.hr,,S',
    'KLIK d.o.o.,Software development,x,Karlovac,0,HR,,,info@klik-doo.hr,,S',
    'Q d.o.o.,Software development,x,Karlovac,0,HR,,,,,S',
  ), [hr('open-it'), hr('klik'), hr('q')]);
  assert.equal(out[0].website, 'https://openit.hr');
  assert.equal(out[0].email, undefined);
  assert.equal(out[1].email, 'info@klik-doo.hr');
  assert.equal(out[1].website, undefined);
  assert.equal('website' in out[2] || 'email' in out[2], false);
});

test('a dormant note marks the company inactive and notes are never copied', () => {
  const [c] = toCompanies(csv('Q d.o.o.,Software development,x,Karlovac,0,HR,,,,"Very low revenue, may be dormant",S'), [hr('q')]);
  assert.equal(c.inactive, true);
  assert.equal(JSON.stringify(c).includes('revenue'), false);
});

test('descriptions: English from the CSV, Croatian from a HR column, else from existing data, else throw', () => {
  const withCol = toCompanies(
    'Name,Category,What they do,What they do (HR),Town,Km from Karlovac,Country,Employees,Founded,Website / contact,Notes,Source\n'
    + 'A d.o.o.,Software development,Programming,Programiranje,Karlovac,0,HR,,,,,S\n');
  assert.deepEqual(withCol[0].description, { en: 'Programming', hr: 'Programiranje' });
  const fromExisting = toCompanies(csv('A d.o.o.,Software development,Programming,Karlovac,0,HR,,,,,S'), [hr('a', 'Programiranje')]);
  assert.deepEqual(fromExisting[0].description, { en: 'Programming', hr: 'Programiranje' });
  assert.throws(() => toCompanies(csv('A d.o.o.,Software development,Programming,Karlovac,0,HR,,,,,S')), /A d\.o\.o\./);
});

test('ids are slugs of the name without the legal suffix', () => {
  const out = toCompanies(csv(
    'Open IT d.o.o.,Software development,x,Karlovac,0,HR,,,,,S',
    'Rok Černič s.p.,Software development,x,Metlika,26,SI,,,,,S',
    'Navigator-KA (obrt),Software development,x,Karlovac,0,HR,,,,,S',
  ), [hr('open-it'), hr('rok-cernic'), hr('navigator-ka')]);
  assert.deepEqual(out.map((c) => c.id), ['open-it', 'rok-cernic', 'navigator-ka']);
});

test('numbers are parsed and empty ones are left out', () => {
  const [a, b] = toCompanies(csv(
    'A d.o.o.,Software development,x,Karlovac,0,HR,244,2005,,,S',
    'B d.o.o.,Software development,x,Duga Resa,6,HR,,,,,S',
  ), [hr('a'), hr('b')]);
  assert.equal(a.km, 0); assert.equal(a.employees, 244); assert.equal(a.founded, 2005);
  assert.equal(b.km, 6); assert.equal('employees' in b, false); assert.equal('founded' in b, false);
});
