/* Companies directory filter: category AND town AND "has contact" AND search
   text. Uses its own data-companies-* attributes. Without this script every
   company shows and the filter bar stays hidden. */
(function () {
  var bar = document.querySelector('[data-companies-bar]');
  var rows = document.querySelectorAll('[data-companies-row]');
  var count = document.querySelector('[data-companies-count]');
  var empty = document.querySelector('[data-companies-empty]');
  var table = document.querySelector('.kd-companies');
  if (!bar || !rows.length) return;
  var buttons = bar.querySelectorAll('[data-companies-cat]');
  var contactBtn = bar.querySelector('[data-companies-contact]');
  var town = bar.querySelector('[data-companies-town]');
  var search = bar.querySelector('[data-companies-q]');
  var clears = document.querySelectorAll('[data-companies-clear]');
  var cat = 'all';
  var onlyContact = false;
  bar.hidden = false;

  /* Same folding as searchKey() in src/lib/companies.ts. */
  function fold(s) {
    return s.trim().toLocaleLowerCase('hr').replace(/đ/g, 'd').normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function apply() {
    var q = fold(search.value);
    var shown = 0;
    rows.forEach(function (row) {
      var match = (cat === 'all' || row.getAttribute('data-cat') === cat)
        && (town.value === 'all' || row.getAttribute('data-town') === town.value)
        && (!onlyContact || row.getAttribute('data-contact') === 'yes')
        && (!q || row.getAttribute('data-text').indexOf(q) !== -1);
      row.hidden = !match;
      if (match) shown++;
    });
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-companies-cat') === cat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    contactBtn.classList.toggle('is-active', onlyContact);
    contactBtn.setAttribute('aria-pressed', onlyContact ? 'true' : 'false');
    var filtered = cat !== 'all' || town.value !== 'all' || onlyContact || q !== '';
    clears.forEach(function (c) { c.hidden = !filtered; });
    if (empty) empty.hidden = shown !== 0;
    if (table) table.hidden = shown === 0;
    count.textContent = shown === 1
      ? count.getAttribute('data-count-one')
      : count.getAttribute('data-count-many').replace('{n}', String(shown));
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { cat = b.getAttribute('data-companies-cat'); apply(); });
  });
  contactBtn.addEventListener('click', function () { onlyContact = !onlyContact; apply(); });
  town.addEventListener('change', apply);
  search.addEventListener('input', apply);
  clears.forEach(function (c) {
    c.addEventListener('click', function () {
      cat = 'all'; onlyContact = false; town.value = 'all'; search.value = '';
      apply(); search.focus();
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName)) {
      e.preventDefault(); search.focus();
    }
  });
})();
