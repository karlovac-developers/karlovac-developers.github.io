# Companies directory and open-to-talk speakers

* **Author:** Marko Filipović
* **Date:** 2026-11-27
* **Status:** ready for review; prototype approved (`src/pages/tvrtke-prototip.astro`, throwaway)

## Why

Marko keeps a list of IT companies within 40 km of Karlovac (exported from a Google Sheet as `Karlovac IT scene – companies & people (40 km) - Companies.csv`, 36 rows). The list serves two audiences:

1. **Local developers** who want to know who in the region employs people like them.
2. **The organizers**, who look for sponsors, venues and speakers.

The public page serves the first audience directly and the second one indirectly: a company that sees itself listed is easier to approach. Organizer-only data (people, personal emails, outreach notes) lives in a private Google Sheet that Marko sets up later, never in the repo.

## Goals

* A bilingual page (`/companies/` and `/en/companies/`) that lists companies and associations, filterable by category and town, searchable by name or activity, sorted by distance.
* A "add or correct your company" path through a short form, the same pattern as the job wall.
* On the existing speakers page, a section of people who signed up as open to giving a talk.

## Non-goals

* No organizer data on the site: no people other than self sign-up speakers, no personal emails, no internal notes.
* No live sync from the Google Sheet (approach C below); may come later without changing the page.
* No LinkedIn integration. LinkedIn offers no people or company search to ordinary apps, and scraping breaks its terms.

## Anti-goals

* Publishing anything that identifies a private person without consent. Many sole traders (obrt, s.p.) are one person; for those, only a business address the trader published themselves may appear, never one found elsewhere.
* A page that looks like a scraped lead list. Every row must read as a public, sourced fact about a business.

## Constraints

* All CLAUDE.md rules: twin entry files, `t()`/`pick()` for all text, both dictionaries, `FEATURES` flag, a `THEME.md` row for any theme-file change, site styles in `site.css`.
* Without JavaScript every row shows and the filter bar stays hidden (as with `jobs-filter.js`).
* The CSV and the future Google Sheet stay out of git (add the CSV pattern to `.gitignore`).

## Publication

All rows go live on import; removal on request. The data comes from public business registers and the companies' own sites, and the page says any company can ask to be added, corrected or removed through the form. For sole traders (obrt, s.p.) only a website or email the business published itself appears; otherwise the field stays empty. Removal requests are handled by deleting the row.

## Approaches

| | How | Trade-off |
|---|---|---|
| **A. Data file + view (chosen)** | `src/data/companies.json` with a zod schema, a `Companies` view, client-side filter | Bilingual, on-brand, link-checked; nothing private can leak by accident. Updates need a commit, which is fine for a list that changes a few times a year. |
| B. Embed the Google Sheet | iframe of a published sheet | Fastest, but one language, off-brand, not indexed, and one wrong tab publishes private data. |
| C. Fetch a "Public" tab at build time | loader reads a published CSV | One master copy, but the build depends on a sheet that does not exist yet and needs `build-state` tracking like the Meetup feed. A possible later step. |

Marko picked A.

## Design

### Data: `src/data/companies.json` → `companies` collection

A `file()` loader collection registered in `src/content.config.ts`, same as `jobs`. Fields:

| Field | Type | Notes |
|---|---|---|
| `id` | string | slug of the name |
| `name` | string | as registered, e.g. "Open IT d.o.o." |
| `category` | enum | `software`, `infrastructure`, `web`, `games`, `hardware`, `association`, `education` |
| `description` | `{ hr, en }` | what they do, one line each |
| `town` | string | |
| `country` | `HR` \| `SI` | SI rows show "(SLO)" |
| `km` | number | road distance from Karlovac, as in the CSV |
| `employees` | number? | |
| `founded` | number? | |
| `website` | string? | `https:` URL |
| `email` | string? | only a company address published on the company's own site or register entry |
| `inactive` | boolean, default false | shows a "possibly inactive" badge |
| `source` | string | e.g. "CompanyWall; openit.hr" |
| `mock` | boolean, default false | |

CSV categories map as: Software development → `software`, IT infrastructure & sysadmin → `infrastructure`, Web & digital agency → `web`, Game development → `games`, Hardware → `hardware`. `association` and `education` stay empty until reviewed research rows arrive; the filter hides empty categories (builder's call, recorded here).

The CSV's `Notes` column is internal and is not carried over. The CSV's single `Website / contact` field is split into `website` and `email`.

The conversion is a one-off; a small `scripts/companies-from-csv.mjs` keeps it repeatable once the Google Sheet is the master copy. The sheet then needs two description columns (HR, EN) and an `inactive` column. The script maps only the public columns.

### Page: `src/views/Companies.astro`

Follows the prototype and `Jobs.astro`:

* `PageHero` with eyebrow, title and lead from a new `SECTIONS.companies` entry.
* `Callout` explaining the sources, that only public company data is shown, and a button to the add, correct or remove form (`COMPANIES_FORM_URL` in `config.ts`, a `REPLACE-ME` placeholder with `MockBadge` until Marko creates the form, as `JOBS_FORM_URL` does).
* Filter bar: one `g-filter` button per category that has at least one row, plus "All"; a town `<select>`; a search input. A live count below.
* A table: company (name + category badge + inactive badge), what they do, town, km, employees, contact. Below 760 px each row becomes a card (CSS only).
* Sorted by `km`, then name.
* A source line with the date of the last data update (a constant next to the data, not the build date).
* Filter script `public/scripts/companies-filter.js` with its own `data-companies-*` attributes.

Entry files: `src/pages/companies/index.astro` and `src/pages/en/companies/index.astro`. Flag: `FEATURES.companies`, plus header-nav and footer links next to Jobs.

### Speakers open to talks

* `speakers` schema (frontmatter of the `.md` files) gains `openToTalks: boolean` (default false) and `topics: string[]` (default `[]`).
* `SpeakersIndex.astro` gets a section "Want to give a talk? These people do" listing speakers with `openToTalks`, showing name, role, topics and their own links, then a button to a sign-up form (`SPEAKERS_FORM_URL`, placeholder like the others). The existing `SpeakerInvite` component may already cover the button part.
* Entries are added by an organizer from form responses. The form must ask for explicit consent to publish.

### Research (outside the repo)

Runs alongside, writes only to the scratchpad:

* more companies (court register open data by NKD 62.xx, CompanyWall, Bizi.si), associations, coworking, schools;
* public company emails for every row, with the page where each was found;
* a private list of possible speakers (public profile links only, no hunted personal emails);
* a short guide to finding speakers without the LinkedIn API.

Marko reviews the results before any row goes into `companies.json`.

## Left to the builder

* Exact dictionary keys and wording; Croatian and English descriptions for each row (translate from the CSV).
* Whether the table, filter and card styles reuse more theme classes than the prototype did.
* Tests: a schema test for `companies.json` (valid `https:`/`mailto:` values, unique ids) and the i18n keys; the existing checks cover the rest.
* JSON-LD: an `ItemList` of `Organization` is optional.
