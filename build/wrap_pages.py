#!/usr/bin/env python3
"""
wrap_pages.py — turn each chapter file in etb-live/ into a complete web page
and add the audio player.

The site serves etb-live/ directly (see wrangler.jsonc). The chapter files came
from EdTechBooks as bare fragments with no page header, so phones showed them as
zoomed-out desktop pages. This script gives every page:

  - a page header: doctype, character set, the phone-width (viewport) setting,
    and a page title from etb-live/manifest.json
  - the audio player (Listen button, docked player, text-only view), loaded
    from etb-live/assets/
  - a one-line fix that keeps chapters from being wider than a phone screen

It also copies the player from audio/player/ into etb-live/assets/, so
audio/player/ stays the one place to edit the player, and builds the Joy of
Econ reading menu (etb-live/joy-of-econ.html) from menus/joy-of-econ.json.

Run it from the repo root after adding a chapter or changing the player:

    python3 build/wrap_pages.py

It is safe to run again. The added lines sit between marker comments, and a
second run replaces them instead of adding a second copy. The chapter's own
HTML between the markers is never changed.
"""

import html
import json
import re
import shutil
import sys
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "etb-live"
PLAYER = ROOT / "audio" / "player"
ASSETS = SITE / "assets"
BOOK = "Econ 150"
SKIP = {"index.html"}  # already a complete page
# Reader chapters on the mastery model, with their practice banks. Keep in step with `chapters` in
# reader/chapter-mastery.js (shared with EDCOR 310).
MASTERY_BANKS = {n: f"econ-150-ch{n:02d}" for n in range(27)}
LAST_READER_CHAPTER = 26
READER_PILOT = {
    "introduction.html": ("intro", "", "/Chapter0.html"),
    "Chapter0.html": (0, "", "/Chapter1.html"),
    **{f"Chapter{n}.html": (n, f"/Chapter{n - 1}.html", f"/Chapter{n + 1}.html" if n < LAST_READER_CHAPTER else "")
       for n in range(1, LAST_READER_CHAPTER + 1)},
}
# Reader pages that open on black for the hook. A chapter joins only after Benjamin has reviewed the whole
# chapter; the others get the same reader with the dark opening left off (same rule as EDCOR 310).
DARK_OPENING = {"intro", 0, 1}

# Unit review pages: mixed practice across a unit, with its Legendary runs at the bottom. The practice frame is
# placed by practice-engines/tools/embed_review_page.py. They aren't in manifest.json, so they stay out of the
# Previous / Next sequence. build/build_front.py lists them on the contents page.
# name: (title, unit number, line under the title on the contents page)
REVIEW_PAGES = {
    "unit-1-review.html": ("Unit 1 Review", 1, "Mixed practice across Chapters 0–8"),
}
LEGENDARY_BANKS = {("econ", "1"): "econ-150-unit1-legendary"}


def legendary_bank(book, unit):
    """The unit's Legendary bank. Runs open when every concept it lists is Mastered, so stop the build if its
    chapters don't match the practice banks the book publishes. EDCOR 310's build/build_site.py does the same."""
    def bank(name):
        text = (SITE / "practice" / "banks" / f"{name}.js").read_text(encoding="utf-8")
        return json.JSONDecoder().raw_decode(text, text.index("]=") + 2)[0]
    name = LEGENDARY_BANKS[book, unit]
    for chapter in bank(name)["chapters"]:
        concepts = [int(c["number"]) for c in bank(chapter["bank"])["concepts"]]
        if concepts != chapter["concepts"]:
            sys.exit(f"Chapter {chapter['n']}'s practice has concepts {concepts}, but {name}.js lists "
                     f"{chapter['concepts']}. Run practice-engines/tools/build_legendary.py, then build again.")
    return name


HEAD_END = "<!-- /ETB PAGE HEADER -->"
FOOT_START = "<!-- ETB PAGE FOOTER -->"

HEADER = """<!doctype html>
<html lang="en">
<head>
<!-- ETB PAGE HEADER: added by build/wrap_pages.py. Edit the chapter below the marker, not this header. -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="stylesheet" href="assets/etb-audio.css">
<link rel="stylesheet" href="assets/page-rating.css">
<link rel="stylesheet" href="assets/etb-aphorism.css">
<link rel="stylesheet" href="assets/etb-boxes.css">
<style>
/* Keeps hidden hover definitions from making the page wider than a phone screen. */
.etb{{overflow-x:clip}}
/* Pop-up definitions: open on tap and on keyboard focus too (see TIP_JS below). */
[data-tip].tip-open::after,[data-tip]:focus-visible:not(.tip-hide)::after{{opacity:1}}
[data-tip].tip-hide::after{{opacity:0 !important}}
[data-tip]:focus-visible,.etb-ak-item:focus-visible{{outline:2px solid #2a7a4f;outline-offset:2px;border-radius:2px}}
</style>
</head>
<body>
""" + HEAD_END + "\n"

# Pop-up definitions ([data-tip]) and "Also know" terms (.etb-ak-item): tap a term to
# open or close it, Tab to a term to open it, Escape to close it, and Enter or Space
# to open an Also-know term. The click listener runs first (capture phase) and stops
# the click there, so each chapter's older tap script doesn't toggle a second time.
# EDCOR 310's build/build_site.py carries the same script.
TIP_JS = """<script>
(function () {
  function closeAll(keep) {
    document.querySelectorAll('[data-tip].tip-open').forEach(function (t) { if (t !== keep) t.classList.remove('tip-open'); });
  }
  document.querySelectorAll('[data-tip], .etb-ak-item').forEach(function (t) {
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '0');
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-tip]') : null;
    if (!t) { closeAll(); return; }
    e.stopPropagation();
    var open = t.classList.contains('tip-open');
    closeAll(t);
    t.classList.toggle('tip-open', !open);
    t.classList.toggle('tip-hide', open);
  }, true);
  document.addEventListener('keydown', function (e) {
    var t = document.activeElement;
    if (!t || !t.matches) return;
    if (e.key === 'Escape' && t.matches('[data-tip]')) { t.classList.remove('tip-open'); t.classList.add('tip-hide'); }
    if ((e.key === 'Enter' || e.key === ' ') && t.matches('.etb-ak-item')) { e.preventDefault(); t.click(); }
  });
  document.addEventListener('focusout', function (e) {
    if (e.target.matches && e.target.matches('[data-tip]')) e.target.classList.remove('tip-hide', 'tip-open');
  });
})();
</script>"""

FOOTER = "\n" + FOOT_START + "\n" + TIP_JS + """
<script src="assets/report.js" data-book="Econ 150" defer></script>
<script src="/assets/book-search.js" defer></script>
<script src="assets/page-rating.js?v=20261031-2"></script>
<script src="assets/etb-audio.js"></script>
</body>
</html>
"""


def unwrap(text):
    """Return the chapter's own HTML, removing a header and footer from an earlier run."""
    if HEAD_END in text:
        text = text.split(HEAD_END + "\n", 1)[1]
    if FOOT_START in text:
        text = text.rsplit("\n" + FOOT_START, 1)[0]
    # The page-rating block is added after the chapter on every run; drop the old one so it isn't doubled.
    text = re.sub(r"<!-- PAGE RATING START -->.*?<!-- /PAGE RATING -->\s*$", "", text, flags=re.S)
    return text


def tags(text, name):
    return len(re.findall(r"<" + name + r"[\s>]", text, flags=re.I))


def panini_tags(book, page):
    return ('<link rel="stylesheet" href="/assets/etb-panini.css">\n'
            f'<script src="/assets/etb-purple.js" defer data-book="{book}" data-page="{page}"></script>\n')


def add_panini(path, book, page):
    """Load the purple panini (panini/) on a page that isn't a chapter. EDCOR 310's build/build_site.py has the same."""
    html = path.read_text(encoding="utf-8")
    if "etb-purple.js" not in html:
        path.write_text(html.replace("</head>", panini_tags(book, page) + "</head>", 1), encoding="utf-8")


def main():
    ASSETS.mkdir(exist_ok=True)
    for name in ("etb-audio.js", "etb-audio.css"):
        shutil.copyfile(PLAYER / name, ASSETS / name)
    # The Report a problem button; feedback/report.js is the one place to edit it.
    shutil.copyfile(ROOT / "feedback" / "report.js", ASSETS / "report.js")
    shutil.copyfile(ROOT / "feedback" / "page-rating.js", ASSETS / "page-rating.js")
    shutil.copyfile(ROOT / "feedback" / "page-rating.css", ASSETS / "page-rating.css")
    # Key aphorism boxes; aphorism/etb-aphorism.css is the one place to style them (shared with EDCOR 310).
    shutil.copyfile(ROOT / "aphorism" / "etb-aphorism.css", ASSETS / "etb-aphorism.css")
    # The box family; boxes/etb-boxes.css is the one place to style it (shared with EDCOR 310).
    shutil.copyfile(ROOT / "boxes" / "etb-boxes.css", ASSETS / "etb-boxes.css")

    for name in ("reader.js", "reader.css", "chapter-statement.css", "chapter-mastery.js", "chapter-mastery.css"):
        shutil.copyfile(ROOT / "reader" / name, ASSETS / name)
    # Legendary runs and Pacini's Deli; edit them in legendary/ and panini/ (shared with EDCOR 310).
    for name in ("etb-legendary.js", "etb-legendary.css"):
        shutil.copyfile(ROOT / "legendary" / name, ASSETS / name)
    for name in ("etb-panini.js", "etb-panini.css", "etb-purple.js"):  # etb-purple.js is built by practice-engines/tools/build_purple.py
        shutil.copyfile(ROOT / "panini" / name, ASSETS / name)
    # My Data (export, combine, delete); mydata/ is the one place to edit it (shared with EDCOR 310).
    for name in ("my-data.js", "my-data.css"):
        shutil.copyfile(ROOT / "mydata" / name, ASSETS / name)
    # Full-book search; search/ is the one place to edit it (shared with EDCOR 310).
    for name in ("book-search.js", "book-search.css"):
        shutil.copyfile(ROOT / "search" / name, ASSETS / name)

    titles = {c["file"]: c["title"] for c in json.loads((SITE / "manifest.json").read_text(encoding="utf-8"))["chapters"]}
    wrapped, skipped = 0, []
    thinker_portraits = set()
    for page in sorted(SITE.glob("*.html")):
        if page.name in SKIP:
            continue
        with open(page, encoding="utf-8", newline="") as f:  # keep the file's own line endings
            text = f.read()
        if not text.strip():
            skipped.append(page.name + " (empty)")
            continue
        body = unwrap(text)
        if body.lstrip()[:15].lower().startswith("<!doctype"):
            skipped.append(page.name + " (already a full page)")
            continue
        title = REVIEW_PAGES[page.name][0] if page.name in REVIEW_PAGES else titles.get(page.name, page.stem)
        rating = ""
        if title.startswith("Chapter "):
            page_id = page.stem.lower()
            rating = f'<!-- PAGE RATING START -->\n<div class="etb-page-rating-config" data-page-rating data-book="econ-150" data-page="{page_id}" hidden></div>\n<!-- /PAGE RATING -->'
        rendered = HEADER.format(title=html.escape(f"{title} · {BOOK}")) + body + rating + FOOTER
        if 'class="etb-thinker' in body:
            thinker_portraits.update(re.findall(r'<img\b[^>]*\bsrc="/assets/thinkers/([^"]+)"', body))
            rendered = rendered.replace("</head>", '<link rel="stylesheet" href="assets/etb-thinker.css">\n</head>', 1)
            rendered = rendered.replace("</body>", '<script src="assets/etb-thinker.js" defer></script>\n</body>', 1)
        if page.name in READER_PILOT:
            number, previous, next_page = READER_PILOT[page.name]
            short_title = html.escape(title.split(": ", 1)[-1], quote=True)
            reader = (f'<script src="/assets/reader.js" defer data-book="econ" '
                      f'data-book-title="The Science of Human Flourishing" data-chapter="{number}" '
                      f'data-chapter-title="{short_title}" data-previous="{previous}" data-next="{next_page}"'
                      + ('' if number in DARK_OPENING else ' data-dark-opening="off"') + '></script>')
            style = '<link rel="stylesheet" href="/assets/reader.css">\n'
            if number in MASTERY_BANKS:
                style += '<link rel="stylesheet" href="/assets/chapter-mastery.css">\n'
                reader = (f'<script src="/practice/banks/{MASTERY_BANKS[number]}.js" defer></script>\n'
                          '<script src="/assets/chapter-mastery.js" defer></script>\n' + reader)
            # Pacini's Deli
            style += '<link rel="stylesheet" href="/assets/etb-panini.css">\n'
            reader += ('\n<script src="/assets/etb-panini.js" defer></script>'
                       '\n<script src="/assets/etb-purple.js" defer></script>')
            rendered = rendered.replace("</head>", style + reader + "\n</head>", 1)
        if page.name == "how-to-get-the-most-out-of-this-book.html":
            rendered = rendered.replace("</head>", panini_tags("econ", "howto") + "</head>", 1)
        match = re.search(r'<section id="legendary" data-book="([a-z]+)" data-unit="(\d+)"', body)
        if match:
            runs = ('<link rel="stylesheet" href="/assets/etb-panini.css">\n'
                    '<link rel="stylesheet" href="/assets/etb-legendary.css">\n'
                    f'<script src="/practice/banks/{legendary_bank(*match.groups())}.js" defer></script>\n'
                    '<script src="/assets/etb-panini.js" defer></script>\n'
                    '<script src="/assets/etb-legendary.js" defer></script>\n')
            rendered = rendered.replace("</head>", runs + "</head>", 1)
        if page.name in titles and body.strip():
            edit_path = urllib.parse.quote("etb-live/" + page.name, safe="/")
            edit_link = f'<a class="etb-author-edit" href="/editor/?book=econ-150&amp;path={edit_path}">Edit</a>'
            edit_style = '<style>.etb-author-edit{position:fixed;right:14px;top:14px;z-index:2000;background:#1b2430;color:#fff;padding:7px 11px;border-radius:6px;font:600 12px Arial,sans-serif;text-decoration:none;opacity:.78}.etb-author-edit:hover{opacity:1}</style>\n'
            rendered = rendered.replace("<body>\n", "<body>\n" + edit_style + edit_link + "\n", 1)
        # The header and footer are rebuilt from scratch, so anything added inside them by hand would be lost.
        # Stop rather than drop a style or script; move it into the chapter, between the markers.
        for name in ("style", "script", "link"):
            if tags(rendered, name) < tags(text, name):
                sys.exit(f"{page.name}: rebuilding would drop a <{name}> from outside the chapter's own HTML. "
                         f"Move it between the ETB PAGE HEADER and ETB PAGE FOOTER markers, then rerun.")
        with open(page, "w", encoding="utf-8", newline="") as f:
            f.write(rendered)
        wrapped += 1

    # Key Thinker cards; thinker/ is the source for the shared card files and portraits.
    if thinker_portraits:
        for name in ("etb-thinker.css", "etb-thinker.js"):
            shutil.copyfile(ROOT / "thinker" / name, ASSETS / name)
        portrait_dir = ASSETS / "thinkers"
        portrait_dir.mkdir(exist_ok=True)
        for name in sorted(thinker_portraits):
            source = ROOT / "thinker" / "portraits" / name
            if not source.is_file():
                sys.exit(f"Key Thinker portrait is missing: {source.relative_to(ROOT)}")
            shutil.copyfile(source, portrait_dir / name)
    # Private prose editor; Access protects /editor/* and the Worker checks its JWT.
    (SITE / "editor").mkdir(exist_ok=True)
    shutil.copyfile(ROOT / "editor" / "index.html", SITE / "editor" / "index.html")
    print(f"Wrapped {wrapped} pages; player copied to {ASSETS.relative_to(ROOT)}/")
    for s in skipped:
        print("  skipped", s)

    # The Joy of Econ reading menu: a complete page built from menus/joy-of-econ.json,
    # so the loop above skips it as "already a full page".
    import subprocess
    subprocess.run(
        [sys.executable, str(ROOT / "menus" / "build_menu.py"),
         str(ROOT / "menus" / "joy-of-econ.json"), str(SITE / "joy-of-econ.html")],
        check=True,
    )
    add_panini(SITE / "joy-of-econ.html", "econ", "joy")
    # Warnings only: aphorism labels, recaps that don't match their cards, and leftover per-chapter aphorism styles.
    subprocess.run([sys.executable, str(ROOT / "aphorism" / "check_aphorisms.py"), str(SITE)], check=False)


if __name__ == "__main__":
    main()
