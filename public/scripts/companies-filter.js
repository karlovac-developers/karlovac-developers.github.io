/* Companies directory filter: category AND town AND search text. Uses its
   own data-companies-* attributes. Without this script every company shows
   and the filter bar stays hidden. */
(function () {
  var bar = document.querySelector('[data-companies-bar]');
  var rows = document.querySelectorAll('[data-companies-row]');
  var count = document.querySelector('[data-companies-count]');
  var empty = document.querySelector('[data-companies-empty]');
  if (!bar || !rows.length) return;
  var buttons = bar.querySelectorAll('[data-companies-cat]');
  var town = bar.querySelector('[data-companies-town]');
  var search = bar.querySelector('[data-companies-q]');
  var cat = 'all';
  bar.hidden = false;

  function apply() {
    /* Same folding as searchKey() in src/lib/companies.ts. */
    var q = search.value.trim().toLocaleLowerCase('hr').replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    var shown = 0;
    rows.forEach(function (row) {
      var match = (cat === 'all' || row.getAttribute('data-cat') === cat)
        && (town.value === 'all' || row.getAttribute('data-town') === town.value)
        && (!q || row.getAttribute('data-text').indexOf(q) !== -1);
      row.hidden = !match;
      if (match) shown++;
    });
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-companies-cat') === cat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (empty) empty.hidden = shown !== 0;
    if (count) {
      count.textContent = shown === 1
        ? count.getAttribute('data-count-one')
        : count.getAttribute('data-count-many').replace('{n}', String(shown));
    }
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { cat = b.getAttribute('data-companies-cat'); apply(); });
  });
  town.addEventListener('change', apply);
  search.addEventListener('input', apply);
})();
