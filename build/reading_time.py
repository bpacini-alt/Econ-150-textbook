"""Reading times for chapter title cards ("~ 45 min read"). Shared by both textbooks.

Keep this file identical in edcor-310-textbook and Econ-150-textbook; change both in matching pull requests.

The rule (Benjamin, December 2026):
  - Count the words a student reads: the same text the Listen button reads aloud. That means prose,
    retrieval practice, worked examples, and recaps. It leaves out exam practice, free-response
    questions, video blurbs, "Learn more" toggles, and anything marked data-narrate="skip".
  - Divide by 180 words a minute. That is the rate the Rice/Wake Forest course workload estimator
    uses for reading to understand a text with some new concepts.
  - Round to the nearest 5 minutes, with 5 as the smallest. Small edits then leave the number alone.

Nobody types these numbers by hand. Each book's build calls update_pages(), which rewrites any
title card that is out of date, and the contents page reads the cards.

After editing a chapter, check whether its time changed:
    python3 build/reading_time.py --check            (lists out-of-date cards; changes nothing)
    python3 build/reading_time.py                    (updates them)
    python3 build/reading_time.py etb-live/chapter7.html   (one page)
"""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

WORDS_PER_MINUTE = 180
ROUND_TO = 5

# Matches the Listen button (audio/player/etb-audio.js: SKIP and SKIP_TAG). Keep the two in step.
SKIP_CLASSES = {
    "etb-flipgrid", "etb-alsoknow", "etb-yt", "etb-yt-hr", "etb-learnmore", "etb-title-watermark",
    "etb-title-meta", "etb-title-unit", "etb-exam", "etb-frq", "etb-ap", "etb-title-listen",
    "etb-listen-here", "etb-rv",
}
SKIP_TAGS = {"script", "style", "img", "picture", "iframe", "video", "audio", "canvas", "svg", "input",
             "button", "select", "textarea", "hr", "noscript", "template"}
VOID_TAGS = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source",
             "track", "wbr", "param"}
# Text styling never splits a word ("econ<sup>2</sup>" is one word); every other tag is a word break.
INLINE_TAGS = {"strong", "em", "b", "i", "a", "cite", "sup", "sub", "code", "abbr", "mark", "u", "small", "q",
               "time", "dfn", "s", "span", "kbd", "var", "data"}

CARD = re.compile(r'(<div class="etb-title-meta"[^>]*>)(.*?)(</div>)', re.S)
TIME = re.compile(r"~\s*(\d+)\s*min read")


class _Reader(HTMLParser):
    """Collects the readable text inside the page's first .etb element."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []        # (tag, skipping) for each open element inside .etb
        self.inside = False
        self.done = False
        self.parts = []

    def handle_starttag(self, tag, attrs):
        if self.done:
            return
        a = dict(attrs)
        classes = set((a.get("class") or "").split())
        if not self.inside:
            if "etb" in classes and tag not in VOID_TAGS:
                self.inside = True
                self.stack = [(tag, False)]
            return
        skipping = (self.stack[-1][1] if self.stack else False) or tag in SKIP_TAGS or bool(classes & SKIP_CLASSES) \
            or a.get("data-narrate") == "skip" or a.get("aria-hidden") == "true"
        if tag not in INLINE_TAGS:
            self.parts.append(" ")
        if tag not in VOID_TAGS:
            self.stack.append((tag, skipping))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if self.inside and tag not in VOID_TAGS and self.stack and self.stack[-1][0] == tag:
            self.stack.pop()

    def handle_endtag(self, tag):
        if not self.inside or self.done:
            return
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break
        if tag not in INLINE_TAGS:
            self.parts.append(" ")
        if not self.stack:
            self.done = True

    def handle_data(self, data):
        if self.inside and not self.done and not (self.stack and self.stack[-1][1]):
            self.parts.append(data)


def words(page_html):
    """How many words a student reads on this page."""
    r = _Reader()
    r.feed(page_html)
    r.close()
    # A word is any run of non-space characters with at least one letter or digit in it,
    # so a lone dash or bullet doesn't count.
    return sum(1 for w in "".join(r.parts).split() if re.search(r"[^\W_]", w))


def minutes(page_html):
    """The reading time the rule gives for this page, in minutes."""
    raw = words(page_html) / WORDS_PER_MINUTE
    return max(ROUND_TO, ROUND_TO * round(raw / ROUND_TO))


def stated(page_html):
    """The time the title card shows now, or None if the page has no "~ N min read"."""
    card = CARD.search(page_html)
    m = TIME.search(card.group(2)) if card else None
    return int(m.group(1)) if m else None


def with_minutes(page_html, n):
    """The page with its title card set to "~ n min read". Pages without a card time come back unchanged."""
    card = CARD.search(page_html)
    if not card or not TIME.search(card.group(2)):
        return page_html
    inner = TIME.sub(f"~ {n} min read", card.group(2), count=1)
    return page_html[:card.start(2)] + inner + page_html[card.end(2):]


def pages(src):
    """The book's pages in manifest order (src is the etb-live folder)."""
    manifest = json.loads((src / "manifest.json").read_text(encoding="utf-8"))["chapters"]
    return [src / e["file"] for e in manifest if (src / e["file"]).exists()]


def update_pages(paths, write=True):
    """Bring each page's title card up to date. Returns [(path, old, new)] for the cards that changed."""
    changed = []
    for path in paths:
        with open(path, encoding="utf-8", newline="") as f:  # keep the file's own line endings
            page = f.read()
        old = stated(page)
        if old is None:
            continue
        new = minutes(page)
        if new != old:
            changed.append((path, old, new))
            if write:
                with open(path, "w", encoding="utf-8", newline="") as f:
                    f.write(with_minutes(page, new))
    return changed


def report(changed, root, write):
    verb = "updated" if write else "out of date"
    for path, old, new in changed:
        print(f"  reading time {verb}: {Path(path).relative_to(root)}  {old} -> {new} min")
    if not changed:
        print("  reading times: all title cards are current")


def main(argv):
    root = Path(__file__).resolve().parent.parent
    check = "--check" in argv
    files = [Path(a).resolve() for a in argv if not a.startswith("--")]
    changed = update_pages(files or pages(root / "etb-live"), write=not check)
    report(changed, root, write=not check)
    return 1 if (check and changed) else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
