# Companies Directory Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A bilingual `/companies/` page built from `src/data/companies.json`, plus an "open to talks" section on the speakers page.

**Architecture:** A `file()` collection like `jobs`, with sorting and category rules in a Node-loaded `src/lib/companies.ts`. A `Companies` view rendered by twin entry files, with a progressive-enhancement filter script. The speakers collection gains two optional fields shown in a new section of `SpeakersIndex`.

**Tech Stack:** Astro 7, zod (`astro/zod`), `node --test` with type stripping.

**Spec:** `docs/designs/companies-directory.md`

## Global Constraints

* Every user-facing string via `t()` (both `ui.hr` and `ui.en`) or a `{ hr, en }` pair in `config.ts`; none as a literal in a view or component.
* Twin entry files: `src/pages/companies/index.astro` and `src/pages/en/companies/index.astro`, 3 lines each like `src/pages/jobs/index.astro`.
* `src/lib/companies.ts` is Node-loaded: only `.ts` imports with extensions, `as` assertions, no `astro:*`.
* Site styles go in `src/styles/site.css`; any change to a theme file gets a `THEME.md` row.
* `website` must start with `https://`; `email` is a bare address (rendered as `mailto:`).
* Form URLs are placeholders `https://forms.gle/REPLACE-ME` until Marko creates the forms, shown disabled with `<MockBadge />` like `JOBS_FORM_URL`.
* The CSV and any organizer data never enter git: `.gitignore` gets `*.csv` under the repo root (`/*.csv`).
* Targeted checks only while working: `node --test tests/<file>`, `npx astro check`. One `npm run build && npm run check` at the end.

## Review Focus

1. **Company with no website and no email** → contact cell shows an em dash, no empty link. Pinned by a build-output check in Task 2.
2. **JavaScript off** → all rows visible, filter bar `hidden`. Pinned in Task 2 (bar rendered with `hidden`).
3. **Category with zero rows** (`association`, `education` today) → no filter button for it. Pinned by `categoriesInUse` test in Task 1.
4. **Same distance** → ties sorted by name with Croatian collation (`Č` after `C`). Pinned by `sortCompanies` test in Task 1.
5. **Search with Croatian diacritics or uppercase** ("ČERNIČ", "cernic") → matches case-insensitively; diacritic-insensitive match is a builder nicety, case-insensitive is required. Pinned by data-text being lower-cased in Task 2.

---

### Task 1: Data, schema, rules, CSV import

**Files:**
- Create: `src/lib/companies.ts`, `src/data/companies.json`, `scripts/companies-from-csv.mjs`, `tests/companies.test.ts`, `tests/companies-from-csv.test.mjs`
- Modify: `src/content.config.ts` (new `companies` collection, add to `collections`), `.gitignore`

**Interfaces:**
- Produces (`src/lib/companies.ts`):
  - `export const COMPANY_CATEGORIES = ['software','infrastructure','web','games','hardware','association','education'] as const;`
  - `export type CompanyCategory = typeof COMPANY_CATEGORIES[number];`
  - `export function sortCompanies<T extends { data: { km: number; name: string } }>(list: T[]): T[]` — by `km` ascending, then `name` with `localeCompare(…, 'hr')`; returns a new array.
  - `export function categoriesInUse(list: { data: { category: CompanyCategory } }[]): CompanyCategory[]` — in `COMPANY_CATEGORIES` order, only those with ≥1 row.
  - `export const COMPANIES_UPDATED = '2026-11-27';` (date of the last data update, shown on the page)
- Produces (`scripts/companies-from-csv.mjs`): `export function toCompanies(csvText, existing = [])` → array of JSON rows; CLI `node scripts/companies-from-csv.mjs <file.csv>` writes `src/data/companies.json`.
- Collection schema fields exactly as the spec's table; `description: z.object({ hr: z.string().min(1), en: z.string().min(1) })`, `website: z.string().regex(/^https:\/\//).optional()`, `email: z.email().optional()`, `inactive` and `mock` default false.

- [ ] **Step 1: Write failing tests** in `tests/companies.test.ts`:
  - `sortCompanies` orders `[{km:6,name:'B'},{km:0,name:'Č'},{km:0,name:'C'}]` as `C, Č, B`.
  - `categoriesInUse` on rows `web, software, web` returns `['software','web']`.

  And in `tests/companies-from-csv.test.mjs` (`toCompanies`):
  - Strips a leading BOM; maps `Software development`→`software`, `IT infrastructure & sysadmin`→`infrastructure`, `Web & digital agency`→`web`, `Game development`→`games`, `Hardware`→`hardware`; throws on an unknown category.
  - `Website / contact` `openit.hr` → `website: 'https://openit.hr'`, no email; `info@klik-doo.hr` → `email`, no website; empty → neither.
  - `Notes` containing `dormant` → `inactive: true`; Notes is never copied.
  - `description.en` from `What they do`; `description.hr` from a `What they do (HR)` column if present, else from `existing` row with the same `id`, else throws naming the company.
  - `id` is a slug of `Name` without the legal suffix: `Open IT d.o.o.` → `open-it`, `Rok Černič s.p.` → `rok-cernic`.
  - Empty `Employees`/`Founded` → field absent.
- [ ] **Step 2: Run** `node --test tests/companies.test.ts tests/companies-from-csv.test.mjs` — expected FAIL (modules missing).
- [ ] **Step 3: Implement** `src/lib/companies.ts` and `scripts/companies-from-csv.mjs` (quoted-CSV parser as in the prototype `src/pages/tvrtke-prototip.astro:8-19`).
- [ ] **Step 4: Run** the same tests — expected PASS.
- [ ] **Step 5: Generate data.** Write `src/data/companies.json` for the 36 rows: run the script once with an `existing` file holding hand-written Croatian descriptions (one line each, same meaning as the English), so the result is reproducible. Then register the collection and run `npx astro check` — expected 0 errors.
- [ ] **Step 6:** add `/*.csv` to `.gitignore`; commit `feat: companies data and import script`.

### Task 2: Companies page

**Files:**
- Create: `src/views/Companies.astro`, `src/pages/companies/index.astro`, `src/pages/en/companies/index.astro`, `public/scripts/companies-filter.js`
- Modify: `src/config.ts` (`FEATURES.companies: true`, `SECTIONS.companies`, `COMPANIES_FORM_URL`, nav item after Jobs, footer "Get involved" link after Jobs, widen the `SECTIONS` key union), `src/i18n/ui.ts`, `src/styles/site.css`, `README.md` (feature-flag list: entry files of `companies`)

**Interfaces:**
- Consumes: `sortCompanies`, `categoriesInUse`, `COMPANIES_UPDATED` from Task 1; collection `companies`.
- i18n keys (both languages): `companies.how.title`, `companies.how.p`, `companies.form` (button), `companies.filter.all`, `companies.cat.<each of 7>`, `companies.town`, `companies.town.all`, `companies.search`, `companies.search.ph`, `companies.count.one`, `companies.count.many` (`{n}`), `companies.col.name|what|town|km|employees|contact`, `companies.inactive`, `companies.si` ("SLO"), `companies.sources` (`{date}`), `companies.empty`.
- DOM contract for the script: bar `[data-companies-bar]` (rendered `hidden`), buttons `[data-companies-cat]`, `select[data-companies-town]`, `input[data-companies-q]`, count `[data-companies-count]` with `data-count-one`/`data-count-many`, rows `tr[data-companies-row]` with `data-cat`, `data-town`, `data-text` (lower-cased name + both descriptions).

- [ ] **Step 1:** Implement the view following the prototype (`src/pages/tvrtke-prototip.astro`) and `src/views/Jobs.astro`: `PageHero`, `Callout` with the form button (disabled + `MockBadge` while `REPLACE-ME`), bar, count, table, sources line using `formatDate(COMPANIES_UPDATED…)`. Description in the page's locale. Contact: website link (text without `https://`) and/or `mailto:` link, else `—`. Mock rows show `<MockBadge />`.
- [ ] **Step 2:** Implement `companies-filter.js` (pattern of `public/scripts/jobs-filter.js`, own attributes; unhides the bar; category AND town AND search).
- [ ] **Step 3:** Move the prototype's styles into `site.css` with `kd-companies-` prefixes.
- [ ] **Step 4: Verify** `npx astro check` (0 errors) and `MEETUP_SYNC=off npm run build`, then:
  - `grep -c 'data-companies-row' dist/companies/index.html` → `36`, same for `dist/en/companies/index.html`.
  - `grep -o 'data-companies-bar[^>]*hidden' dist/companies/index.html` → one match.
  - `grep -c 'href=""' dist/companies/index.html` → `0`.
  - `grep -c 'kd-companies__cat' dist/companies/index.html` shows no `association`/`education` buttons (grep those names → 0).
  - In the dev server, click a category, pick a town, type "web": count and rows update; with JS disabled all rows show.
- [ ] **Step 5:** Commit `feat: companies directory page`.

### Task 3: Speakers open to talks

**Files:**
- Modify: `src/content.config.ts` (speakers: `openToTalks: z.boolean().default(false)`, `topics: z.array(z.string()).default([])`), `src/views/SpeakersIndex.astro`, `src/config.ts` (`SPEAKERS_FORM_URL = 'https://forms.gle/REPLACE-ME'`), `src/i18n/ui.ts`, `src/content/speakers/ana-primjer.md` (`openToTalks: true`, `topics: ["Primjer teme"]`, mock only)

**Interfaces:**
- i18n keys: `speakers.open.title`, `speakers.open.p`, `speakers.open.topics`, `speakers.open.signup`, `speakers.open.consent` (one line: entries appear only with the person's consent and are removed on request).

- [ ] **Step 1:** Above the existing list, render a section only when ≥1 speaker has `openToTalks`: title, intro, one card per speaker (`AuthorBox` plus a topics line as `g-badge`s), then the sign-up button (disabled + `MockBadge` while placeholder) and the consent line. The section's topics carry the entry's `lang` when it differs from the page.
- [ ] **Step 2: Verify** `npx astro check`, build, `grep -c 'Primjer teme' dist/speakers/index.html` → ≥1; temporarily set `openToTalks: false` on the mock and confirm the section disappears, then restore.
- [ ] **Step 3:** Commit `feat: open-to-talks speakers section`.

### Task 4: Clean up and full check

- [ ] Delete `src/pages/tvrtke-prototip.astro`; stop the dev server (`npx astro dev stop`).
- [ ] Mark the spec's Status as implemented.
- [ ] `MEETUP_SYNC=off npm run build && npm run check` — expected all pass (only full check of the branch). `npm run mocks` lists the two new form placeholders and the mock speaker.
- [ ] Commit `chore: remove companies prototype`.
