"""Front pages shared by both textbooks: the cover, the table of contents, and About this book.

This file is identical in edcor-310-textbook and Econ-150-textbook. Change it in both, in
matching pull requests, the same way as the audio player. Each book keeps its own data
(titles, chapters, colors) in its own build script and passes it to render().

render(book) returns {path: html} for:
  index.html            the cover
  contents/index.html   the table of contents
  about.html            About this book (only when the book has about text)
  tracker/index.html    the Mastery Tracker (only when the book has a "key")
  assets/book.css       the shared styles

Links are root-relative ("/contents/index.html"), so the pages work at any depth.

The `book` dict:
  title, subtitle, course, school, byline           strings
  footer_html                                       list of footer lines, as HTML (so a license can be a link)
  site                                              "https://learning.benjaminpacini.com"
  cover        {"src", "width", "height", "alt"}
  theme        {"accent", "accent_hover", "numeral", "badge_bg", "badge_fg", "kicker", "tint", "tint_line", "watermark"}
  (the cover's chapter picker is built from front + units; no extra data needed)
  stats        "26 chapters in 4 units · about 21 hours of reading · free and open"
  contents_sub "26 chapters in 4 units, about 21 hours of reading"
  count        "26"                                 the faint number on the contents card
  front        [{"n", "t", "s", "m", "href"}]       The Opening Pages
  units        [{"roman", "kicker", "title", "hook", "outcomes": [(text, [clo, ...])], "chapters": [{"n", "t", "s", "m", "href"}]}]
               a chapter may also carry "divider": "The Closing Reckoning" to start a small subheading inside its unit
  back_title   "Readings and quick references"
  back         [{"n", "t", "s", "href"}]
  about        {"paras": [...], "thanks": [...]} or None
  key          "learning" or "econ": the book's name in the reader's saved progress (data-book on reader.js).
               With it, render() also makes the Mastery Tracker, which reads what each chapter saved in
               the student's browser (etb:summary:<key>:<chapter> and etb:chapter-read:<key>:<chapter>).
"""
import json
import re
import html

AUTHOR_NAME = "Benjamin Pacini"
AUTHOR_SITE = "https://benjaminpacini.com/"


def esc(s):
    return html.escape(str(s or ""), quote=True)


def _theme_style(t):
    return ("<style>:root{"
            f"--accent:{t['accent']};--accent-hover:{t['accent_hover']};--numeral:{t['numeral']};"
            f"--badge-bg:{t['badge_bg']};--badge-fg:{t['badge_fg']};--kicker:{t['kicker']};"
            f"--tint:{t['tint']};--tint-line:{t['tint_line']};--watermark:{t['watermark']};"
            "}</style>")


def _page(book, title, description, body, current=""):
    contents_attr = ' aria-current="page"' if current == "contents" else ""
    tracker_attr = ' aria-current="page"' if current == "tracker" else ""
    tracker_link = f'<a class="fm-contents-link" href="/tracker/"{tracker_attr}>Mastery Tracker</a>' if book.get("key") else ""
    footer = "\n".join(f"    <p>{p}</p>" for p in book["footer_html"])
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(description)}">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(description)}">
<meta property="og:image" content="{esc(book['site'])}{esc(book['cover']['src'])}">
<link rel="stylesheet" href="/assets/book.css">
{_theme_style(book['theme'])}
</head>
<body>
<header class="fm-top">
  <div class="fm-top-in">
    <div class="fm-crumbs">
      <a class="fm-author" href="{AUTHOR_SITE}">{AUTHOR_NAME}</a>
      <span class="fm-slash" aria-hidden="true">/</span>
      <a class="fm-book" href="/">{esc(book['title'])}</a>
    </div>
    <nav aria-label="Book" class="fm-nav"><a class="fm-contents-link" href="/contents/index.html"{contents_attr}>Contents</a>{tracker_link}</nav>
  </div>
</header>
<main class="fm-main">
{body}
</main>
<footer class="fm-foot">
  <div class="fm-foot-in">
{footer}
  </div>
</footer>
</body>
</html>
"""


def _picker(book):
    """A compact chapter picker: one native dropdown and a Go button. Phones open their own list."""
    groups = []
    if book["front"]:
        groups.append(("The Opening Pages", book["front"]))
    for i, u in enumerate(book["units"], 1):
        groups.append((f"Unit {i} · {u['title']}", u["chapters"]))
    if book.get("back"):
        groups.append(("Back matter", book["back"]))
    opts = []
    for label, items in groups:
        rows = "".join(f'<option value="{esc(c["href"])}">{esc(c["n"])}. {esc(c["t"])}</option>' for c in items)
        opts.append(f'<optgroup label="{esc(label)}">{rows}</optgroup>')
    return f"""      <form class="fm-jump" onsubmit="if(this.c.value)location.href=this.c.value;return false;">
        <label class="fm-jump-label" for="fm-jump">Jump to a chapter</label>
        <select id="fm-jump" name="c" required><option value="">Choose a chapter…</option>{''.join(opts)}</select>
        <button class="fm-jump-go" type="submit">Go</button>
      </form>"""


def _cover(book):
    c = book["cover"]
    body = f"""  <section class="fm-cover" aria-labelledby="fm-title">
    <img class="fm-cover-img" src="{esc(c['src'])}" width="{c['width']}" height="{c['height']}" alt="{esc(c['alt'])}">
    <div class="fm-cover-text">
      <p class="fm-kicker">{esc(book['course'])} · {esc(book['school'])}</p>
      <h1 class="fm-cover-title" id="fm-title">{esc(book['title'])}</h1>
      <p class="fm-cover-sub">{esc(book['subtitle'])}</p>
      <p class="fm-byline">{esc(book['byline'])}</p>
    </div>
    <div class="fm-actions">
      <a class="fm-btn" href="/contents/index.html">Table of contents</a>
{_picker(book)}
    </div>
    <p class="fm-stats">{esc(book['stats'])}</p>
  </section>"""
    return _page(book, book["title"], book["subtitle"], body)


def _rows(items, numeral_class="fm-num", with_time=True):
    out = []
    for c in items:
        if c.get("divider"):
            out.append(f'      <li class="fm-divider"><span>{esc(c["divider"])}</span></li>')
        time = f'\n        <span class="fm-time">{esc(c["m"])}</span>' if with_time and c.get("m") else ""
        sub = f'<span class="fm-row-sub">{esc(c["s"])}</span>' if c.get("s") else ""
        out.append(f"""      <li><a class="fm-row" href="{esc(c['href'])}">
        <span class="{numeral_class}">{esc(c['n'])}</span>
        <span class="fm-row-body"><span class="fm-row-title">{esc(c['t'])}</span>{sub}</span>{time}
      </a></li>""")
    return "\n".join(out)


def _contents(book):
    c = book["cover"]
    sections = []
    if book["front"]:
        sections.append(f"""  <section class="fm-panel" id="start" aria-labelledby="start-h">
    <p class="fm-label">Begin here</p>
    <h2 class="fm-panel-title" id="start-h">The Opening Pages</h2>
    <ol class="fm-rows">
{_rows(book['front'], 'fm-num fm-num-small')}
    </ol>
  </section>""")
    for i, u in enumerate(book["units"], 1):
        hook = f'\n    <p class="fm-hook">{esc(u["hook"])}</p>' if u.get("hook") else ""
        outcomes = ""
        if u.get("outcomes"):
            def clo_tags(clos):
                return "".join(' <span class="fm-clo">' + esc(clo) + "</span>" for clo in clos)
            items = "\n".join(f"        <li>{esc(text)}{clo_tags(clos)}</li>" for text, clos in u["outcomes"])
            outcomes = f"""
    <details class="fm-outcomes">
      <summary>Unit outcomes <span>({len(u['outcomes'])})</span></summary>
      <ol>
{items}
      </ol>
    </details>"""
        sections.append(f"""  <section class="fm-panel" id="unit-{i}" aria-labelledby="unit-{i}-h">
    <div class="fm-unit-head">
      <span class="fm-badge" aria-hidden="true">{esc(u['roman'])}</span>
      <div>
        <p class="fm-label">{esc(u['kicker'])}</p>
        <h2 class="fm-panel-title" id="unit-{i}-h">{esc(u['title'])}</h2>
      </div>
    </div>{hook}{outcomes}
    <ol class="fm-rows">
{_rows(u['chapters'])}
    </ol>
  </section>""")
    if (book.get("back")):
        sections.append(f"""  <section class="fm-panel" id="back" aria-labelledby="back-h">
    <p class="fm-label">Back matter</p>
    <h2 class="fm-panel-title" id="back-h">{esc(book.get("back_title") or "Back matter")}</h2>
    <ol class="fm-rows">
{_rows(book['back'], 'fm-num fm-num-small')}
    </ol>
  </section>""")
    body = f"""  <section class="fm-card fm-contents-card" aria-labelledby="fm-title">
    <div class="fm-watermark" aria-hidden="true">{esc(book['count'])}</div>
    <img class="fm-thumb" src="{esc(c['src'])}" width="{c['width']}" height="{c['height']}" alt="">
    <div>
      <p class="fm-kicker">Table of contents</p>
      <h1 class="fm-card-title" id="fm-title">{esc(book['title'])}</h1>
      <p class="fm-card-sub">{esc(book['contents_sub'])}</p>
    </div>
  </section>

{chr(10).join(sections)}"""
    return _page(book, f"Contents · {book['title']}", f"Table of contents for {book['title']}", body, "contents")


def _about(book):
    a = book["about"]
    paras = "\n".join(f"    <p>{esc(p)}</p>" for p in a["paras"])
    thanks = ""
    if a.get("thanks"):
        thanks = "\n    <h2 class=\"fm-about-h\">Acknowledgments</h2>\n" + "\n".join(f"    <p>{esc(p)}</p>" for p in a["thanks"])
    body = f"""  <article class="fm-card fm-about" aria-labelledby="fm-title">
    <p class="fm-kicker">Front matter</p>
    <h1 class="fm-card-title" id="fm-title">About this book</h1>
{paras}{thanks}
    <p class="fm-about-next"><a href="/contents/index.html">Back to the contents</a></p>
  </article>"""
    return _page(book, f"About this book · {book['title']}", f"About {book['title']}: how it was made, and acknowledgments", body)


def _tracker(book):
    """The Mastery Tracker: every chapter's reading and practice, from what this browser saved.

    The chapter pages in the reader save a short summary of each chapter (reader/reader.js, saveSummary).
    Chapters not yet in the reader have nothing saved, so a student can mark them read here, on the honor
    system. Nothing leaves the browser."""
    units = []
    groups = list(enumerate(book["units"], 1))
    # A front-matter page that is a numbered reader chapter (Econ 150's Chapter 0) gets its own panel first.
    early = []
    for f in book.get("front", []):
        m = re.search(r"/[Cc]hapter(\d+)\.html$", f["href"])
        if m:
            early.append({"n": m.group(1), "t": f["t"], "href": f["href"]})
    if early:
        groups.insert(0, ("0", {"roman": "0", "kicker": "Before Chapter 1", "title": "Getting Started", "chapters": early}))
    for i, u in groups:
        rows = "\n".join(f"""        <tr data-ch="{esc(c['n'])}" data-href="{esc(c['href'])}" data-title="{esc(c['t'])}">
          <th scope="row"><a href="{esc(c['href'])}"><span class="tk-n">{esc(c['n'])}</span> {esc(c['t'])}</a></th>
          <td class="tk-read"><span class="tk-none">Not started</span></td>
          <td class="tk-prac"><span class="tk-none">Not started</span></td>
        </tr>""" for c in u["chapters"])
        units.append(f"""  <section class="fm-panel tk-unit" aria-labelledby="tk-unit-{i}">
    <div class="fm-unit-head">
      <span class="fm-badge" aria-hidden="true">{esc(u['roman'])}</span>
      <div><p class="fm-label">{esc(u['kicker'])}</p><h2 class="fm-panel-title" id="tk-unit-{i}">{esc(u['title'])}</h2></div>
    </div>
    <div class="tk-scroll">
      <table class="tk-table">
        <thead><tr><th scope="col" style="width: 46%">Chapter</th><th scope="col" style="width: 31%">Reading</th><th scope="col" style="width: 23%">Practice</th></tr></thead>
        <tbody>
{rows}
        </tbody>
      </table>
    </div>
  </section>""")
    body = f"""  <section class="fm-card tk-head" aria-labelledby="fm-title">
    <p class="fm-kicker">Your progress</p>
    <h1 class="fm-card-title" id="fm-title">Mastery Tracker</h1>
    <p class="fm-card-sub">{esc(book['title'])} · saved on this browser</p>
  </section>

  <section class="tk-resume" hidden aria-labelledby="tk-resume-h">
    <div>
      <p class="tk-resume-kicker">Pick up where you left off</p>
      <h2 class="tk-resume-title" id="tk-resume-h"></h2>
      <p class="tk-resume-sub"></p>
    </div>
    <div class="tk-resume-actions"><a class="tk-resume-read" href="#">Continue reading →</a><a class="tk-resume-practice" href="#">Practice</a></div>
  </section>

  <section class="tk-tiles" aria-label="The whole book">
    <div class="tk-tile" data-tile="practice"><span class="tk-big"></span><div><p class="tk-k">Practice</p><p class="tk-v"></p><p class="tk-s"></p></div></div>
    <div class="tk-tile" data-tile="reading"><span class="tk-big"></span><div><p class="tk-k">Reading</p><p class="tk-v"></p><p class="tk-s"></p></div></div>
    <div class="tk-tile" data-tile="time"><div><p class="tk-k">Active reading time</p><p class="tk-v tk-time">0 min</p><p class="tk-s">Across all chapters</p></div></div>
  </section>

  <section class="fm-panel" aria-labelledby="deli-h">
    <h2 class="fm-panel-title" id="deli-h">Pacini’s Deli</h2>
    <p class="fm-hook">Everything you’ve earned in the whole book. Panini are for fun. They don’t change your progress or your grade.</p>
    <link rel="stylesheet" href="/assets/etb-panini.css">
    <div data-panini-case="{esc(book['key'])}"></div>
    <script src="/assets/etb-panini.js" defer></script>
    <script src="/assets/etb-purple.js" defer data-book="{esc(book['key'])}" data-page="tracker"></script>
  </section>

{chr(10).join(units)}

  <p class="tk-note">Chapters in the new reader fill in on their own as you read and practice. You can mark any chapter read yourself; a dashed check means you marked it. Everything here stays on this browser and runs on your honor. The book doesn’t send any of it to Canvas. To keep a copy, move your progress to another device, or turn it in, use My Data below.</p>

  <section class="fm-panel" id="my-data" aria-labelledby="md-title"></section>
<script src="/assets/my-data.js" data-book="{esc(book['key'])}" data-title="{esc(book['title'])}" defer></script>
<script>
{TRACKER_JS.replace("__KEY__", json.dumps(book["key"]))}
</script>"""
    return _page(book, f"Mastery Tracker · {book['title']}", f"Your reading and practice across {book['title']}", body, "tracker")


def render(book):
    pages = {
        "index.html": _cover(book),
        "contents/index.html": _contents(book),
        "assets/book.css": CSS,
    }
    if book.get("about"):
        pages["about.html"] = _about(book)
    if book.get("key"):
        pages["tracker/index.html"] = _tracker(book)
    return pages


# The Mastery Tracker's script. Reads what the chapter pages saved in this browser (see _tracker).
TRACKER_JS = r"""(() => {
  const key = __KEY__;
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const tones = {none: 'transparent', started: '#c09a55', familiar: '#5fa97c', proficient: '#2a7a4f', mastered: '#2c6188', legendary: '#b8860b', reading: '#3d4f60'};
  function ring(size, stroke, share, tone, done) {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r, h = size / 2, s = size / 40;
    if (done) return `<svg class="tk-ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${h}" cy="${h}" r="${h - 1}" fill="${tones[tone]}"/><path d="M${13.5 * s} ${20.5 * s}l${4.2 * s} ${4 * s}L${26.5 * s} ${15.5 * s}" fill="none" stroke="#fff" stroke-width="${Math.max(2, 2.6 * s)}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    return `<svg class="tk-ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="#e3e0d8" stroke-width="${stroke}"/><circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="${tones[tone] || tones.none}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${(c * (1 - Math.min(1, share || 0))).toFixed(2)}" transform="rotate(-90 ${h} ${h})"/></svg>`;
  }
  // A Legendary chapter: a gold circle with a trophy (medals come from the unit review pages).
  const trophy = `<svg class="tk-ring" width="28" height="28" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="${tones.legendary}"/><g transform="translate(8 8)" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 5.5H4.2c0 3 1.2 4.6 3.4 5M17 5.5h2.8c0 3-1.2 4.6-3.4 5M12 14v3M8.5 20h7"/></g></svg>`;
  const rows = [...document.querySelectorAll('.tk-table tbody tr')];
  function paint() {
    let practiceSum = 0, readSum = 0, complete = 0, started = 0, readCount = 0, marked = 0, active = 0, latest = null;
    for (const row of rows) {
      const n = row.dataset.ch;
      const sum = read(`etb:summary:${key}:${n}`);
      const markedRead = read(`etb:chapter-read:${key}:${n}`) === true;
      const r = sum?.reading;
      const isRead = markedRead || (r && r.total > 0 && r.done >= r.total);
      const share = isRead ? 1 : (r?.share || 0);
      readSum += share;
      if (isRead) readCount++;
      if (markedRead) marked++;
      active += sum?.active || 0;
      if (sum?.updated && (!latest || sum.updated > latest.sum.updated)) latest = {row, sum};
      const readCell = row.querySelector('.tk-read');
      readCell.replaceChildren();
      const label = document.createElement('span');
      label.className = 'tk-chip ' + (isRead ? (markedRead ? 'tk-marked' : 'tk-done') : share > 0 ? 'tk-part' : 'tk-none');
      label.textContent = isRead ? (markedRead ? '✓ Marked read' : '✓ Read') : share > 0 ? (r.done ? `${r.done} of ${r.total} sections` : 'Started') : 'Not started';
      readCell.append(label);
      if (!isRead || markedRead) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'tk-mark';
        button.textContent = markedRead ? 'Undo' : 'Mark read';
        button.setAttribute('aria-label', `${markedRead ? 'Undo marking' : 'Mark'} Chapter ${n} ${markedRead ? 'as read' : 'read'}`);
        button.addEventListener('click', () => { write(`etb:chapter-read:${key}:${n}`, !markedRead); paint(); });
        readCell.append(button);
      }
      const p = sum?.practice;
      const pracCell = row.querySelector('.tk-prac');
      const pShare = p?.share || 0;
      practiceSum += pShare;
      if (p?.done) complete++;
      else if (pShare > 0) started++;
      if (read(`etb:legendary:${key}:${n}`)?.earned) {
        pracCell.innerHTML = `<span class="tk-p">${trophy}<span>Legendary</span></span>`;
      } else if (!p || p.mode === 'none' || p.mode === 'loading') {
        pracCell.innerHTML = `<span class="tk-none">${p?.mode === 'none' ? 'No practice yet' : 'Not started'}</span>`;
      } else {
        const text = p.mastered ? 'Chapter mastered' : p.done ? (p.mode === 'mastery' ? 'Homework complete' : 'Readiness check passed') : `${Math.floor(100 * pShare)}%`;
        pracCell.innerHTML = `<span class="tk-p">${ring(28, 4, pShare, p.tone)}<span></span></span>`;
        pracCell.querySelector('.tk-p > span').textContent = text;
      }
    }
    const total = rows.length || 1;
    const tile = (name, share, tone, value, sub) => {
      const t = document.querySelector(`[data-tile="${name}"]`);
      t.querySelector('.tk-big').innerHTML = ring(84, 9, share, tone) + `<b>${Math.round(100 * share)}%</b>`;
      t.querySelector('.tk-v').textContent = value;
      t.querySelector('.tk-s').textContent = sub;
    };
    tile('practice', practiceSum / total, 'proficient', `${complete} of ${rows.length} chapters complete`, started ? `${started} more in progress` : '');
    tile('reading', readSum / total, 'reading', `${readCount} of ${rows.length} chapters read`, marked ? `${marked} you marked yourself` : '');
    const minutes = Math.floor(active / 60);
    document.querySelector('.tk-time').textContent = minutes >= 60 ? `${Math.floor(minutes / 60)} h ${minutes % 60} min` : `${minutes} min`;
    const resume = document.querySelector('.tk-resume');
    resume.hidden = !latest;
    if (latest) {
      const {row, sum} = latest;
      resume.querySelector('.tk-resume-title').textContent = `Chapter ${row.dataset.ch} · ${row.dataset.title}`;
      const r = sum.reading || {};
      resume.querySelector('.tk-resume-sub').textContent = `Reading ${r.done || 0} of ${r.total || 0} sections · Practice ${sum.practice?.label || 'not started'}`;
      resume.querySelector('.tk-resume-read').href = row.dataset.href;
      resume.querySelector('.tk-resume-practice').href = row.dataset.href.replace(/#.*$/, '') + '#practice';
    }
  }
  paint();
  addEventListener('storage', paint);
  addEventListener('pageshow', paint);
})();"""


CSS = """/* Front pages shared by both textbooks (frontmatter/frontmatter.py). Each page sets the
   book's colors (--accent, --numeral, ...) in its <head>; everything else is the same. */
:root {
  --ink: #1a1a1a;
  --text: #333333;
  --muted: #5f6570;
  --soft: #6b7079;
  --line: #e8ebef;
  --paper: #ffffff;
  --ground: #f6f7f9;
  --serif: Georgia, 'Times New Roman', serif;
  --sans: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  color-scheme: light;
}
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body { margin: 0; min-height: 100vh; display: flex; flex-direction: column; background: var(--ground); color: var(--ink); font-family: var(--serif); }
a { color: var(--accent); }
a:hover { color: var(--accent-hover); }
a:focus-visible, summary:focus-visible { outline: 3px solid var(--tint-line); outline-offset: 3px; border-radius: 4px; }

/* Top bar: Benjamin Pacini / Book / Contents, the same on every front page */
.fm-top { background: var(--paper); border-bottom: 1px solid var(--line); }
.fm-top-in, .fm-foot-in { max-width: 880px; margin: 0 auto; padding: 12px max(16px, env(safe-area-inset-left, 0px)); }
.fm-top-in { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.fm-crumbs { display: flex; align-items: center; gap: 4px 10px; flex-wrap: wrap; min-width: 0; flex: 1; }
.fm-top nav { flex-shrink: 0; }
.fm-author { font-family: var(--sans); font-size: 13px; font-weight: 600; color: var(--muted); text-decoration: none; }
.fm-slash { color: #c3c8cf; }
.fm-book { font-size: 16px; font-weight: 700; color: var(--ink); text-decoration: none; }
.fm-contents-link { font-family: var(--sans); font-size: 14px; font-weight: 600; text-decoration: none; }
.fm-top a:hover { text-decoration: underline; }

.fm-main { flex: 1; width: 100%; max-width: 792px; margin: 0 auto; padding: 32px 16px 64px; display: flex; flex-direction: column; gap: 22px; }

/* Cover */
.fm-cover { max-width: 560px; margin: 24px auto 0; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 30px; }
.fm-cover-img { width: 290px; max-width: 72%; height: auto; border-radius: 3px 7px 7px 3px; box-shadow: 0 1px 2px rgba(0, 0, 0, .15), 0 20px 44px color-mix(in srgb, var(--accent) 32%, transparent); }
.fm-cover-text { display: flex; flex-direction: column; gap: 10px; align-items: center; }
.fm-kicker { margin: 0; font-family: var(--sans); font-size: 11px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: var(--kicker); }
.fm-cover-title { margin: 0; font-size: clamp(32px, 7vw, 40px); font-weight: 700; line-height: 1.12; text-wrap: balance; }
.fm-cover-sub { margin: 0; font-size: 19px; font-style: italic; color: var(--muted); text-wrap: balance; }
.fm-byline { margin: 6px 0 0; font-family: var(--sans); font-size: 14.5px; color: #3d434c; }
.fm-actions { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.fm-btn { display: inline-flex; align-items: center; min-height: 46px; padding: 0 22px; border-radius: 8px; background: var(--accent); border: 1px solid var(--accent); color: #ffffff; font-family: var(--sans); font-size: 15px; font-weight: 600; text-decoration: none; }
.fm-btn:hover { background: var(--accent-hover); border-color: var(--accent-hover); color: #ffffff; }
.fm-btn-quiet { background: var(--paper); color: var(--accent); }
.fm-btn-quiet:hover { background: var(--tint); color: var(--accent); }
.fm-jump { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px 8px; font-family: var(--sans); }
.fm-jump-label { font-size: 13px; color: var(--muted); }
.fm-jump select { min-height: 36px; max-width: min(300px, 70vw); padding: 0 8px; border: 1px solid #d5dbe2; border-radius: 6px; background: var(--paper); color: var(--ink); font: 14px var(--sans); }
.fm-jump-go { min-height: 36px; padding: 0 12px; border: 1px solid var(--accent); border-radius: 6px; background: var(--paper); color: var(--accent); font: 600 14px var(--sans); cursor: pointer; }
.fm-jump-go:hover { background: var(--tint); }
.fm-jump select:focus-visible, .fm-jump-go:focus-visible { outline: 3px solid var(--tint-line); outline-offset: 2px; }
.fm-stats { margin: 0; padding-top: 16px; border-top: 1px solid #e3e7ec; font-family: var(--sans); font-size: 13px; line-height: 1.6; color: var(--muted); }

/* Contents title card, after the chapters' title cards */
.fm-card { position: relative; overflow: hidden; background: var(--paper); border-top: 4px solid var(--accent); border-radius: 0 0 10px 10px; box-shadow: 0 1px 6px rgba(0, 0, 0, .06); padding: 30px 28px; }
.fm-contents-card { display: flex; align-items: center; gap: 22px; flex-wrap: wrap; }
.fm-card > *:not(.fm-watermark) { position: relative; }
.fm-watermark { position: absolute; right: -6px; top: -26px; font-size: 170px; font-weight: 700; line-height: 1; color: var(--watermark); user-select: none; pointer-events: none; }
.fm-thumb { width: 72px; height: auto; border-radius: 2px 4px 4px 2px; box-shadow: 0 1px 2px rgba(0, 0, 0, .15), 0 6px 14px color-mix(in srgb, var(--accent) 30%, transparent); }
.fm-contents-card .fm-kicker { margin-bottom: 6px; }
.fm-card-title { margin: 0 0 6px; font-size: clamp(26px, 5vw, 32px); font-weight: 700; line-height: 1.15; }
.fm-card-sub { margin: 0; font-size: 16px; font-style: italic; color: var(--muted); }

/* Contents panels */
.fm-panel { background: var(--paper); border-radius: 10px; box-shadow: 0 1px 6px rgba(0, 0, 0, .06); padding: 24px 28px 8px; scroll-margin-top: 16px; }
.fm-label { margin: 0 0 4px; font-family: var(--sans); font-size: 11px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: var(--soft); }
.fm-panel-title { margin: 0 0 12px; font-size: 23px; font-weight: 700; line-height: 1.2; }
.fm-unit-head { display: flex; gap: 14px; align-items: center; margin-bottom: 12px; }
.fm-unit-head .fm-panel-title { margin: 0; }
.fm-badge { flex-shrink: 0; width: 38px; height: 38px; border-radius: 50%; background: var(--badge-bg); color: var(--badge-fg); font-size: 14px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; }
.fm-hook { margin: 0 0 14px; font-size: 15.5px; line-height: 1.7; color: var(--text); max-width: 62ch; }
.fm-outcomes { margin: 0 0 14px; border: 1px solid var(--line); border-radius: 8px; background: var(--ground); }
.fm-outcomes summary { cursor: pointer; padding: 10px 14px; font-family: var(--sans); font-size: 13.5px; font-weight: 600; color: var(--accent); }
.fm-outcomes summary span { color: var(--soft); font-weight: 500; }
.fm-outcomes ol { margin: 0; padding: 0 16px 12px 34px; }
.fm-outcomes li { font-size: 14.5px; line-height: 1.65; padding: 4px 0; }
.fm-clo { display: inline-block; font-family: var(--sans); font-size: 10px; font-weight: 700; letter-spacing: .05em; color: var(--accent); background: var(--tint); border: 1px solid var(--tint-line); border-radius: 4px; padding: 1px 7px; white-space: nowrap; }

.fm-rows { list-style: none; margin: 0 -12px; padding: 0; }
.fm-rows li { border-top: 1px solid var(--line); }
.fm-rows li.fm-divider { padding: 16px 12px 6px; }
.fm-divider span { font-family: var(--sans); font-size: 11px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: var(--kicker); }
.fm-row { display: grid; grid-template-columns: 44px minmax(0, 1fr) auto; gap: 14px; align-items: baseline; padding: 14px 12px; text-decoration: none; color: var(--ink); border-radius: 8px; }
.fm-row:hover { background: var(--tint); color: var(--ink); }
.fm-num { font-size: 22px; font-weight: 700; line-height: 1; color: var(--numeral); text-align: right; font-variant-numeric: tabular-nums; }
.fm-num-small { font-size: 18px; font-weight: 400; font-style: italic; }
.fm-row-body { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.fm-row-title { font-size: 17px; font-weight: 700; line-height: 1.3; }
.fm-row-sub { font-size: 14.5px; font-style: italic; color: var(--muted); line-height: 1.45; }
.fm-time { font-family: var(--sans); font-size: 12.5px; color: var(--soft); white-space: nowrap; font-variant-numeric: tabular-nums; }

/* About this book */
.fm-about p { font-size: 16px; line-height: 1.8; color: var(--text); margin: 0 0 1rem; max-width: 65ch; }
.fm-about .fm-kicker { margin-bottom: 8px; }
.fm-about .fm-card-title { margin-bottom: 18px; }
.fm-about-h { margin: 28px 0 10px; padding-bottom: 6px; border-bottom: 1px solid var(--line); font-family: var(--sans); font-size: 11px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: var(--soft); }
.fm-about .fm-about-next { margin: 24px 0 0; font-family: var(--sans); font-size: 14px; font-weight: 600; }

.fm-foot { background: var(--paper); border-top: 1px solid var(--line); }
.fm-foot-in { padding-block: 18px 22px; font-family: var(--sans); font-size: 12.5px; line-height: 1.6; color: var(--muted); }
.fm-foot-in p { margin: 0 0 4px; }

/* Mastery Tracker */
.fm-nav { display: flex; gap: 16px; }
.tk-head .fm-kicker { margin-bottom: 6px; }
.tk-resume { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding: 20px 24px; border-radius: 12px; background: #1a3a5c; color: #ffffff; font-family: var(--sans); }
.tk-resume[hidden] { display: none; }
.tk-resume-kicker { margin: 0; font-size: 11px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #c9dbea; }
.tk-resume-title { margin: 6px 0 4px; font-family: var(--serif); font-size: 21px; line-height: 1.25; }
.tk-resume-sub { margin: 0; font-size: 14px; color: #dbe6ef; }
.tk-resume-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.tk-resume-actions a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 18px; border-radius: 10px; font-weight: 700; font-size: 14.5px; text-decoration: none; }
.tk-resume-read { background: #ffffff; color: #1a3a5c; }
.tk-resume-read:hover { background: #e6eff6; color: #1a3a5c; }
.tk-resume-practice { border: 1px solid #8fb0cb; color: #ffffff; }
.tk-resume-practice:hover { background: #244d76; color: #ffffff; }
.tk-tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; font-family: var(--sans); }
.tk-tile { display: flex; align-items: center; gap: 16px; padding: 18px 20px; background: var(--paper); border-radius: 10px; box-shadow: 0 1px 6px rgba(0, 0, 0, .06); }
.tk-big { position: relative; flex: none; width: 84px; height: 84px; }
.tk-big b { position: absolute; inset: 0; display: grid; place-items: center; font-size: 18px; }
.tk-k { margin: 0; font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--soft); }
.tk-v { margin: 6px 0 3px; font-size: 15px; font-weight: 700; color: var(--ink); }
.tk-time { font-family: var(--serif); font-size: 26px; }
.tk-s { margin: 0; font-size: 13px; color: var(--muted); }
.tk-scroll { overflow-x: auto; margin: 0 -12px 16px; }
.tk-table { width: 100%; min-width: 560px; table-layout: fixed; border-collapse: separate; border-spacing: 0; font-family: var(--sans); font-size: 14.5px; }
.tk-table th, .tk-table td { padding: 11px 12px; border-top: 1px solid var(--line); text-align: left; vertical-align: middle; }
.tk-table thead th { border-top: 0; font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--soft); }
.tk-table tbody th { font-weight: 400; }
.tk-table tbody th a { color: var(--ink); font-family: var(--serif); font-size: 16px; font-weight: 700; text-decoration: none; }
.tk-table tbody th a:hover { color: var(--accent); text-decoration: underline; }
.tk-n { display: inline-block; min-width: 1.6em; color: var(--numeral); font-variant-numeric: tabular-nums; }
.tk-read .tk-mark { margin: 4px 0 4px 8px; }
.tk-chip { display: inline-flex; align-items: center; padding: 4px 10px; border-radius: 99px; font-size: 13px; font-weight: 700; white-space: nowrap; }
.tk-done { background: #e4f2ea; color: #1f6b44; }
.tk-marked { border: 1px dashed #6fae8b; color: #1f6b44; padding: 3px 9px; }
.tk-part { background: var(--tint); color: var(--accent); }
.tk-none { color: #66727b; font-size: 13.5px; }
span.tk-chip.tk-none { padding-left: 0; font-weight: 400; }
.tk-mark { margin-left: 8px; min-height: 32px; padding: 0 10px; border: 1px solid #d5dbe2; border-radius: 6px; background: var(--paper); color: var(--accent); font: 600 12.5px var(--sans); cursor: pointer; }
.tk-mark:hover { background: var(--tint); }
.tk-p { display: inline-flex; align-items: center; gap: 10px; font-weight: 700; font-size: 13.5px; }
.tk-ring { display: block; flex: none; }
.tk-note { margin: 0; font-family: var(--sans); font-size: 13px; line-height: 1.6; color: var(--muted); }

@media (max-width: 600px) {
  .fm-main { padding-top: 24px; }
  .fm-cover { margin-top: 8px; gap: 24px; }
  .fm-cover-img { width: 220px; }
  .fm-card { padding: 24px 20px; }
  .fm-watermark { font-size: 130px; top: -18px; }
  .fm-panel { padding: 20px 18px 6px; }
  .fm-rows { margin: 0 -8px; }
  .fm-row { grid-template-columns: 30px minmax(0, 1fr); gap: 10px; padding: 12px 8px; }
  .fm-time { grid-column: 2; margin-top: -2px; }
}
"""
