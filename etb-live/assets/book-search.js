/* Full-book search. Shared by both textbooks.
 *
 * Keep this file and book-search.css identical in edcor-310-textbook and Econ-150-textbook;
 * change both in matching pull requests. The builds copy them into the published assets folder
 * and add this script to every chapter page. Never edit those copies.
 *
 * Two jobs:
 *   1. ETBSearch.find(query): searches /search-index.json, which each book's build writes with
 *      build/search_index.py. The reader's Search dialog calls it. Results are sections, ranked:
 *      a match in a section title counts most, then a match in the chapter title, then the text.
 *   2. Landing: a page opened as /chapterN?search=words#concept-3 marks every match in the chapter,
 *      scrolls to the first one in that section, and shows a small bar to step through the rest.
 *      (Tayleigh's prototype did this first, December 2026.)
 */
(() => {
  if (window.ETBSearch) return;
  const INDEX_URL = '/search-index.json';
  const CSS_URL = '/assets/book-search.css';
  const STOP = new Set(['a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'do', 'does', 'for', 'from', 'how', 'in',
    'is', 'it', 'of', 'on', 'or', 'the', 'to', 'what', 'when', 'where', 'which', 'who', 'why', 'with']);
  // Word endings a search term may carry and still count as the same word: "elastic" finds "elasticity",
  // "cost" finds "costs" but not "costume".
  const ENDINGS = '(?:s|es|ed|d|ing|er|ers|ies|y|ity|ities|ly|al|ally|ic|ics|ness|ment|ments|ion|ions|tion|tions|ation|ations)?';
  const L = '[\\p{L}\\p{N}]';

  const fold = text => text.toLowerCase().replace(/[’‘]/g, "'");
  const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  /* The words of a query. A trailing word still being typed may match the start of a longer word. */
  function parse(query) {
    const raw = fold(query).match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || [];
    const words = raw.map(w => w.replace(/['-]+$/, ''));
    const kept = words.filter(w => !STOP.has(w));
    const list = kept.length ? kept : words;
    const typing = !/\s$/.test(query) && list.length > 0;
    const terms = list.map((word, i) => ({
      word,
      whole: new RegExp(`(?<!${L})${escape(word)}${ENDINGS}(?!${L})`, 'gu'),
      start: typing && i === list.length - 1 && word.length >= 2 ? new RegExp(`(?<!${L})${escape(word)}`, 'gu') : null,
    }));
    // The words together, in order, allowing small words between them ("tragedy commons" finds
    // "tragedy of the commons"). When a page has the phrase, only the phrase is marked.
    if (terms.length > 1) {
      const gap = `(?:[^\\p{L}\\p{N}]+(?:${[...STOP].join('|')})){0,2}[^\\p{L}\\p{N}]+`;
      terms.phrase = new RegExp(`(?<!${L})${terms.map(t => escape(t.word) + ENDINGS).join(gap)}(?!${L})`, 'gu');
    }
    return terms;
  }

  function count(re, text, cap) {
    if (!re) return 0;
    re.lastIndex = 0;
    let n = 0;
    while (re.exec(text) && n < cap) n++;
    return n;
  }

  let index = null;
  let loading = null;
  function load() {
    if (index) return Promise.resolve(index);
    loading ||= fetch(INDEX_URL).then(r => {
      if (!r.ok) throw new Error('index ' + r.status);
      return r.json();
    }).then(data => {
      index = data.pages.map(page => ({
        ...page,
        tf: fold(page.t + ' ' + (page.c || '')),
        s: page.s.map(s => ({...s, hf: fold(s.h), xf: fold(s.x)})),
      }));
      return index;
    }).catch(error => { loading = null; throw error; });
    return loading;
  }

  const here = () => decodeURIComponent(location.pathname).replace(/\.html$/i, '').replace(/\/$/, '').toLowerCase();

  /* Ranked section results for a query: {thisChapter: [...], elsewhere: [...]}. */
  async function find(query, {perChapter = 3, limit = 30} = {}) {
    const terms = parse(query);
    if (!terms.length || terms.every(t => t.word.length < 2)) return {terms, thisChapter: [], elsewhere: []};
    const pages = await load();
    const current = here();
    const thisChapter = [];
    const elsewhere = [];
    for (const page of pages) {
      const hits = [];
      for (const [order, s] of page.s.entries()) {
        let score = 0;
        let ok = true;
        for (const t of terms) {
          const inHead = count(t.whole, s.hf, 3);
          const inText = count(t.whole, s.xf, 8);
          const inTitle = count(t.whole, page.tf, 1);
          const partial = inHead + inText ? 0 : count(t.start, s.hf + ' ' + s.xf, 8);
          if (!inHead && !inText && !partial) { ok = false; break; }
          score += inHead * 12 + inTitle * 4 + inText + partial * 0.3;
        }
        if (!ok) continue;
        if (terms.phrase) score += count(terms.phrase, s.hf, 1) * 20 + count(terms.phrase, s.xf, 8) * 4;
        hits.push({page, section: s, order, score});
      }
      hits.sort((a, b) => b.score - a.score);
      if (page.u.toLowerCase() === current) thisChapter.push(...hits);
      else elsewhere.push(...hits.slice(0, perChapter));
    }
    elsewhere.sort((a, b) => b.score - a.score);
    return {terms, thisChapter: thisChapter.slice(0, limit), elsewhere: elsewhere.slice(0, limit)};
  }

  /* A short piece of the section around the first match, as DOM nodes with the matches marked. */
  function snippet(result, terms, size = 190) {
    const text = result.section.x;
    const lower = result.section.xf;
    let at = -1;
    const phrased = has(terms.phrase, lower);
    if (phrased) { terms.phrase.lastIndex = 0; at = terms.phrase.exec(lower).index; }
    for (const t of phrased ? [] : terms) {
      for (const re of [t.whole, t.start]) {
        if (!re) continue;
        re.lastIndex = 0;
        const m = re.exec(lower);
        if (m && (at < 0 || m.index < at)) at = m.index;
        if (m) break;
      }
    }
    let start = Math.max(0, at - 60);
    if (start > 0) start = text.indexOf(' ', start) + 1 || start;
    let end = Math.min(text.length, start + size);
    if (end < text.length) end = text.lastIndexOf(' ', end) > start ? text.lastIndexOf(' ', end) : end;
    const piece = text.slice(start, end);
    const fragment = document.createDocumentFragment();
    if (start > 0) fragment.append('…');
    const ranges = matches(fold(piece), terms, phrased);
    let last = 0;
    for (const [a, b] of ranges) {
      fragment.append(piece.slice(last, a));
      const mark = document.createElement('mark');
      mark.textContent = piece.slice(a, b);
      fragment.append(mark);
      last = b;
    }
    fragment.append(piece.slice(last));
    if (end < text.length) fragment.append('…');
    return fragment;
  }

  /* [start, end] pairs for every match in text, merged and in order. Whole words first; if a word being
     typed has no whole-word match, its partial matches count instead. */
  function has(re, text) {
    if (!re) return false;
    re.lastIndex = 0;
    return re.test(text);
  }

  function matches(text, terms, phrased = false) {
    const found = [];
    if (phrased) {
      terms.phrase.lastIndex = 0;
      let m;
      while ((m = terms.phrase.exec(text))) found.push([m.index, m.index + m[0].length]);
      return found;
    }
    for (const t of terms) {
      let any = false;
      for (const re of [t.whole, t.start]) {
        if (!re || any) continue;
        re.lastIndex = 0;
        let m;
        while ((m = re.exec(text))) {
          if (!m[0].length) { re.lastIndex++; continue; }
          found.push([m.index, m.index + m[0].length]);
          any = true;
        }
      }
    }
    found.sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const r of found) {
      const prev = merged[merged.length - 1];
      if (prev && r[0] <= prev[1]) prev[1] = Math.max(prev[1], r[1]);
      else merged.push(r.slice());
    }
    return merged;
  }

  function href(result, query) {
    return `${result.page.u}?search=${encodeURIComponent(query.trim())}#${result.section.a}`;
  }

  /* Go to a result. On the same page this marks and scrolls without reloading. */
  function go(result, query) {
    const url = href(result, query);
    if (result.page.u.toLowerCase() === here()) {
      history.replaceState(history.state, '', url);
      land();
    } else {
      location.href = url;
    }
  }

  /* ── Landing: mark the matches on this page ─────────────────────────── */
  const SKIP = 'script,style,svg,noscript,textarea,select,button,iframe,.etb-title-watermark,.etb-search-bar,[aria-hidden="true"]';
  let marks = [];
  let at = 0;
  let bar = null;

  function clear() {
    for (const mark of marks) {
      const parent = mark.parentNode;
      if (!parent) continue;
      mark.replaceWith(...mark.childNodes);
      parent.normalize();
    }
    marks = [];
    bar?.remove();
    bar = null;
  }

  function sectionOf(anchor, chapter) {
    if (!anchor) return null;
    const byId = document.getElementById(anchor);
    if (byId && chapter.contains(byId)) return byId;
    const concept = /^concept-(\d+)$/.exec(anchor);
    if (concept) return chapter.querySelectorAll('.etb-concept')[Number(concept[1]) - 1] || null;
    if (anchor === 'big-picture') return chapter.querySelector('.etb-bigidea');
    if (anchor === 'chapter-opening') return chapter;
    return null;
  }

  function show(i, smooth = true) {
    if (!marks.length) return;
    at = (i + marks.length) % marks.length;
    marks.forEach((m, n) => m.classList.toggle('current', n === at));
    const mark = marks[at];
    for (let d = mark.closest('details:not([open])'); d; d = d.parentElement?.closest('details:not([open])')) d.open = true;
    const calm = !smooth || matchMedia('(prefers-reduced-motion: reduce)').matches;
    mark.scrollIntoView({block: 'center', behavior: calm ? 'auto' : 'smooth'});
    if (bar) bar.querySelector('.etb-search-count').textContent = `${at + 1} of ${marks.length}`;
    // Images that load on the way can push the text down; check again until the match stays put.
    let tries = 4;
    const settle = () => setTimeout(() => {
      if (marks[at] !== mark || !mark.isConnected) return;
      const box = mark.getBoundingClientRect();
      if (Math.abs(box.top + box.height / 2 - innerHeight / 2) > innerHeight * 0.3) mark.scrollIntoView({block: 'center'});
      if (--tries > 0) settle();
    }, calm ? 250 : 600);
    settle();
  }

  function close() {
    clear();
    const url = new URL(location.href);
    url.searchParams.delete('search');
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
  }

  function land() {
    const query = new URLSearchParams(location.search).get('search');
    clear();
    if (!query) return;
    const chapter = document.querySelector('.etb');
    if (!chapter) return;
    if (!document.querySelector(`link[href="${CSS_URL}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = CSS_URL;
      document.head.append(link);
    }
    const terms = parse(query + ' ');
    const walker = document.createTreeWalker(chapter, NodeFilter.SHOW_TEXT, {
      acceptNode: node => node.nodeValue.trim() && !node.parentElement.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    // A phrase split across styling (<em>, a link) isn't found inside one text node; if no single node has
    // the whole phrase, mark the separate words instead.
    const phrased = nodes.some(node => has(terms.phrase, fold(node.nodeValue)));
    for (const node of nodes) {
      const ranges = matches(fold(node.nodeValue), terms, phrased);
      for (let r = ranges.length - 1; r >= 0; r--) {
        const [a, b] = ranges[r];
        const hit = node.splitText(a);
        hit.splitText(b - a);
        const mark = document.createElement('mark');
        mark.className = 'etb-search-hit';
        hit.replaceWith(mark);
        mark.append(hit);
      }
    }
    marks = [...chapter.querySelectorAll('mark.etb-search-hit')];

    bar = document.createElement('div');
    bar.className = 'etb-search-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Search matches');
    bar.innerHTML = '<span class="etb-search-term"></span><span class="etb-search-count" aria-live="polite"></span>' +
      '<button type="button" data-step="-1" aria-label="Previous match">‹</button>' +
      '<button type="button" data-step="1" aria-label="Next match">›</button>' +
      '<button type="button" class="etb-search-close" aria-label="Clear search highlights">×</button>';
    bar.querySelector('.etb-search-term').textContent = `“${query.trim()}”`;
    bar.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.classList.contains('etb-search-close')) close();
      else show(at + Number(button.dataset.step));
    });
    document.body.append(bar);
    if (!marks.length) {
      bar.querySelector('.etb-search-count').textContent = 'No matches on this page';
      bar.querySelectorAll('[data-step]').forEach(b => { b.disabled = true; });
      return;
    }

    // Start at the first match in the section the result named.
    const anchor = decodeURIComponent(location.hash.slice(1));
    const target = sectionOf(anchor, chapter);
    let first = 0;
    if (anchor === 'end') {
      const concepts = chapter.querySelectorAll('.etb-concept');
      const lastConcept = concepts[concepts.length - 1];
      const i = lastConcept ? marks.findIndex(m => lastConcept.compareDocumentPosition(m) & Node.DOCUMENT_POSITION_FOLLOWING && !lastConcept.contains(m)) : -1;
      if (i >= 0) first = i;
    } else if (target) {
      const i = marks.findIndex(m => target.contains(m));
      if (i >= 0) first = i;
    }
    // Let the page (and the reader, when it is on) finish its own scrolling first.
    setTimeout(() => show(first, false), 80);
  }

  document.addEventListener('keydown', event => {
    if (!bar || event.defaultPrevented) return;
    if (event.key === 'Escape' && !document.querySelector('dialog[open]')) close();
  });

  window.ETBSearch = {find, snippet, go, href, land, load};
  if (document.readyState === 'complete') land();
  else addEventListener('load', land, {once: true});
})();
