/* Builds src/data/companies.json from the organizers' sheet, exported as CSV.
 *
 *   node scripts/companies-from-csv.mjs <export.csv> [existing.json]
 *
 * Only public columns are carried over; Notes stays in the sheet (a note
 * containing "dormant" only sets `inactive`). Croatian descriptions come from a
 * "What they do (HR)" column, or else from the existing JSON (default:
 * src/data/companies.json) by id. The CSV itself must never be committed. */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const CATEGORIES = {
  'Software development': 'software',
  'IT infrastructure & sysadmin': 'infrastructure',
  'Web & digital agency': 'web',
  'Game development': 'games',
  'Hardware': 'hardware',
  'Association': 'association',
  'Education': 'education',
};

function parseCsv(text) {
  const rows = []; let row = []; let f = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim()));
}

function slug(name) {
  return name
    .replace(/\(.*?\)/g, '')
    .replace(/\b(d\.o\.o\.|s\.p\.|j\.d\.o\.o\.)/gi, '')
    .replace(/đ/gi, 'd')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const num = (s) => (s.trim() === '' ? undefined : Number(s));

export function toCompanies(csvText, existing = []) {
  const [head, ...body] = parseCsv(csvText.replace(/^﻿/, ''));
  const known = new Map(existing.map((c) => [c.id, c]));
  return body.map((r) => {
    const col = Object.fromEntries(head.map((h, i) => [h.trim(), (r[i] ?? '').trim()]));
    const category = CATEGORIES[col.Category];
    if (!category) throw new Error(`Unknown category "${col.Category}" for ${col.Name}`);
    const id = slug(col.Name);
    const hr = col['What they do (HR)'] || known.get(id)?.description?.hr;
    if (!hr) throw new Error(`No Croatian description for ${col.Name} (id ${id})`);
    const contact = col['Website / contact'];
    const out = {
      id,
      name: col.Name,
      category,
      description: { hr, en: col['What they do'] },
      town: col.Town,
      country: col.Country,
      km: Number(col['Km from Karlovac']),
      employees: num(col.Employees ?? ''),
      founded: num(col.Founded ?? ''),
      website: contact && !contact.includes('@') ? `https://${contact.replace(/^https?:\/\//, '')}` : undefined,
      email: contact.includes('@') ? contact : undefined,
      inactive: /dormant/i.test(col.Notes ?? '') || /^(yes|true|1)$/i.test(col.Inactive ?? ''),
      source: col.Source,
    };
    return Object.fromEntries(Object.entries(out).filter(([, v]) => v !== undefined));
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [csvPath, existingPath = 'src/data/companies.json'] = process.argv.slice(2);
  if (!csvPath) { console.error('usage: node scripts/companies-from-csv.mjs <export.csv> [existing.json]'); process.exit(1); }
  const existing = fs.existsSync(existingPath) ? JSON.parse(fs.readFileSync(existingPath, 'utf8')) : [];
  const rows = toCompanies(fs.readFileSync(csvPath, 'utf8'), existing);
  fs.writeFileSync('src/data/companies.json', JSON.stringify(rows, null, 2) + '\n');
  console.log(`wrote ${rows.length} companies to src/data/companies.json`);
}
