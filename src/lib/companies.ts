/** Companies directory rules: categories, order, which filters show.
 *
 *  Loaded by Node for tests: only `.ts` imports. */

export const COMPANY_CATEGORIES = ['software', 'infrastructure', 'web', 'games', 'hardware', 'association', 'education'] as const;
export type CompanyCategory = (typeof COMPANY_CATEGORIES)[number];

/** Date of the last update of src/data/companies.json, shown on the page. */
export const COMPANIES_UPDATED = '2026-11-28';

/** Search key: lower case without diacritics, so "cernic" finds "Černič".
 *  public/scripts/companies-filter.js folds the query the same way. */
export function searchKey(text: string): string {
  return text.toLocaleLowerCase('hr').replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/** What the directory's search box matches against: name, town and both descriptions. */
export function searchText(c: { name: string; town: string; description: { hr: string; en: string } }): string {
  return searchKey(`${c.name} ${c.town} ${c.description.hr} ${c.description.en}`);
}
type Sortable = { data: { km: number; name: string; website?: string; email?: string } };

/** True when the company published a website or an email. */
export function hasContact(c: Sortable): boolean {
  return Boolean(c.data.website || c.data.email);
}

/** Nearest first; at the same distance, companies you can contact first,
 *  then by name in Croatian order. */
export function sortCompanies<T extends Sortable>(list: T[]): T[] {
  return [...list].sort((a, b) =>
    a.data.km - b.data.km
    || Number(hasContact(b)) - Number(hasContact(a))
    || a.data.name.localeCompare(b.data.name, 'hr'));
}

/** Categories with at least one company, in COMPANY_CATEGORIES order. */
export function categoriesInUse(list: { data: { category: CompanyCategory } }[]): CompanyCategory[] {
  const used = new Set(list.map((c) => c.data.category));
  return COMPANY_CATEGORIES.filter((c) => used.has(c));
}
