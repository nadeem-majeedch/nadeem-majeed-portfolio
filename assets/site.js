/* ==========================================================================
   multipage-portfolio — shared page behaviour
   Static HTML is authored at build time; this file only adds interaction.
   No dependencies, no cookies, no third-party requests.
   ========================================================================== */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------------------------------------------------- mobile navigation */
  var toggle = $('navToggle');
  var nav = $('siteNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      nav.classList.toggle('is-open', !open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------- project filter */
  var projectFilters = $('projectFilters');
  if (projectFilters) {
    var cards = $all('.project-card');
    var projectCount = $('projectCount');

    function countLabel(n, filter) {
      return n + (n === 1 ? ' project' : ' projects') + (filter === 'all' ? ' across six domains' : ' in this domain');
    }

    function applyProjectFilter(filter) {
      var visible = 0;
      cards.forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-cat') === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });
      $all('button', projectFilters).forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === filter));
      });
      if (projectCount) projectCount.textContent = countLabel(visible, filter);
      var url = new URL(window.location.href);
      if (filter === 'all') url.searchParams.delete('cat');
      else url.searchParams.set('cat', filter);
      window.history.replaceState({}, '', url);
    }

    projectFilters.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-filter]');
      if (b) applyProjectFilter(b.getAttribute('data-filter'));
    });

    var wanted = new URLSearchParams(window.location.search).get('cat');
    if (wanted && projectFilters.querySelector('[data-filter="' + wanted + '"]')) {
      applyProjectFilter(wanted);
    } else {
      applyProjectFilter('all');
    }
  }

  /* --------------------------------------------------- publication engine */
  var pubList = $('pubList');
  if (pubList) {
    var items = $all('.pub-item');
    var state = { query: '', year: 'all', type: 'all', shown: 10, pageSize: 10 };
    var search = $('pubSearch');
    var yearSel = $('pubYear');
    var typeSel = $('pubType');
    var reset = $('pubReset');
    var more = $('pubMore');
    var count = $('pubCount');
    var empty = $('pubEmpty');
    var timer = null;

    function apply() {
      var q = state.query.toLowerCase().trim();
      var matched = items.filter(function (li) {
        var okYear = state.year === 'all' || li.getAttribute('data-year') === String(state.year);
        var okType = state.type === 'all' || li.getAttribute('data-type') === state.type;
        var okQuery = !q || (li.getAttribute('data-search') || '').indexOf(q) > -1;
        return okYear && okType && okQuery;
      });
      items.forEach(function (li) { li.hidden = true; });
      matched.forEach(function (li, i) { li.hidden = i >= state.shown; });
      if (count) {
        count.textContent = matched.length + ' of ' + items.length + ' publications shown'
          + (matched.length > state.shown ? ' · showing first ' + state.shown : '');
      }
      if (empty) empty.hidden = matched.length !== 0;
      if (more) more.hidden = matched.length <= state.shown;

      var url = new URL(window.location.href);
      if (state.type === 'all') url.searchParams.delete('type'); else url.searchParams.set('type', state.type);
      window.history.replaceState({}, '', url);
    }

    function fromURL() {
      var params = new URLSearchParams(window.location.search);
      var t = params.get('type');
      if (t && typeSel && typeSel.querySelector('option[value="' + t + '"]')) {
        state.type = t;
        typeSel.value = t;
      }
    }

    if (search) {
      search.addEventListener('input', function () {
        clearTimeout(timer);
        var v = search.value;
        timer = setTimeout(function () { state.query = v; state.shown = state.pageSize; apply(); }, 140);
      });
    }
    if (yearSel) yearSel.addEventListener('change', function () { state.year = yearSel.value; state.shown = state.pageSize; apply(); });
    if (typeSel) typeSel.addEventListener('change', function () { state.type = typeSel.value; state.shown = state.pageSize; apply(); });
    if (reset) {
      reset.addEventListener('click', function () {
        if (search) search.value = '';
        if (yearSel) yearSel.value = 'all';
        if (typeSel) typeSel.value = 'all';
        state = { query: '', year: 'all', type: 'all', shown: 10, pageSize: 10 };
        apply();
        if (search) search.focus();
      });
    }
    if (more) more.addEventListener('click', function () { state.shown += state.pageSize; apply(); });

    fromURL();
    apply();
  }

  /* ------------------------------------------------------------ back to top */
  var toTop = $('toTop');
  if (toTop) {
    var onScroll = function () { toTop.hidden = window.scrollY < 700; };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop.addEventListener('click', function () {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }
})();
