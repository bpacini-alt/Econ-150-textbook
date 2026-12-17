"""Full-book search index. Shared by both textbooks.

Keep this file identical in edcor-310-textbook and Econ-150-textbook; change both in matching pull requests.

Each book's build calls write_index(), which reads every page in manifest.json and writes one small
JSON file listing the book's sections: the chapter opening, the Big Picture, each concept, and the end
of the chapter. search/book-search.js loads that file the first time a student searches.

The section anchors match the ones the reader gives the outline: "chapter-opening", "big-picture",
and "concept-N", where N counts every .etb-concept in the page, in order. A page outside the reader
doesn't have those ids yet, so book-search.js finds the same section by position when a student lands.

Pages whose manifest title says "(DRAFT)" are left out.

The text is the same text the reading time counts (build/reading_time.py), so exam practice,
free-response prompts, video blurbs, and "Learn more" toggles are not searched.

    python3 build/search_index.py --check     (says whether the index is out of date; changes nothing)
    python3 build/search_index.py             (rewrites it)
"""
import html
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import reading_time  # noqa: E402  (shared; its skip list keeps search in step with the Listen button)

FORMAT = 1


class _Sections(HTMLParser):
    """Splits the page's first .etb element into searchable sections."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []           # (tag, skipping, role) for each open element inside .etb
        self.inside = False
        self.done = False
        self.concepts = 0
        self.sections = [{"a": "chapter-opening", "h": "Chapter Opening", "x": []}]
        self.current = self.sections[0]
        self.heading = None       # collects a concept's first h2 or h3
        self.title = None         # collects the title card's heading
        self.title_parts = []

    def _new(self, anchor, heading):
        self.current = {"a": anchor, "h": heading, "x": []}
        self.sections.append(self.current)

    def handle_starttag(self, tag, attrs):
        if self.done:
            return
        a = dict(attrs)
        classes = set((a.get("class") or "").split())
        if not self.inside:
            if "etb" in classes and tag not in reading_time.VOID_TAGS:
                self.inside = True
                self.stack = [(tag, False, None)]
            return
        parent_skip = self.stack[-1][1] if self.stack else False
        skipping = parent_skip or tag in reading_time.SKIP_TAGS or bool(classes & reading_time.SKIP_CLASSES) \
            or a.get("data-narrate") == "skip" or a.get("aria-hidden") == "true"
        role = None
        if "etb-concept" in classes:
            self.concepts += 1
            self._new(f"concept-{self.concepts}", f"Section {self.concepts}")
            role = "concept"
        elif "etb-bigidea" in classes and self.current["a"] == "chapter-opening":
            self._new("big-picture", "The Big Picture")
            role = "big"
        elif tag in ("h2", "h3") and self.current["a"].startswith("concept-") and self.heading is None \
                and not self.current.get("named"):
            self.heading = []
            role = "heading"
        elif "etb-title-card" in classes:
            role = "card"
        elif tag in ("h1", "h2") and self.title is None and any(r == "card" for _, _, r in self.stack):
            self.title = True
            role = "title"
        if tag not in reading_time.INLINE_TAGS:
            self._text(" ")
        if tag not in reading_time.VOID_TAGS:
            self.stack.append((tag, skipping, role))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if self.inside and tag not in reading_time.VOID_TAGS and self.stack and self.stack[-1][0] == tag:
            self.stack.pop()

    def handle_endtag(self, tag):
        if not self.inside or self.done:
            return
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                closed = self.stack[i:]
                del self.stack[i:]
                for _, _, role in closed:
                    if role == "heading" and self.heading is not None:
                        name = " ".join("".join(self.heading).split())
                        if name:
                            self.current["h"] = name
                        self.current["named"] = True
                        self.heading = None
                    elif role in ("concept", "big"):
                        # Text after a concept, before the next one, belongs to the end of the chapter.
                        if role == "concept":
                            self._new("tail", "End of the Chapter")
                            self.current["after"] = self.concepts
                        else:
                            self._new("chapter-opening", "Chapter Opening")
                    elif role == "title":
                        self.title = " ".join("".join(self.title_parts).split())
                break
        if tag not in reading_time.INLINE_TAGS:
            self._text(" ")
        if not self.stack:
            self.done = True

    def _text(self, data):
        self.current["x"].append(data)
        if self.heading is not None:
            self.heading.append(data)
        if self.title is True:
            self.title_parts.append(data)

    def handle_data(self, data):
        if not self.inside or self.done:
            return
        # The chapter title is read even though the title card's other lines are skipped.
        if self.title is True:
            self.title_parts.append(data)
        if self.stack and self.stack[-1][1]:
            return
        self.current["x"].append(data)
        if self.heading is not None:
            self.heading.append(data)


def sections(page_html):
    """[{a: anchor, h: heading, x: text}] for one page, in reading order, without empty sections."""
    p = _Sections()
    p.feed(page_html)
    p.close()
    merged = []
    for s in p.sections:
        text = " ".join("".join(s["x"]).split())
        if not re.search(r"[^\W_]", text):
            continue
        if s["a"] == "tail":
            # Between two concepts, the text (practice notes, aphorisms) goes with the concept before it.
            # After the last concept, it is the end of the chapter.
            s = dict(s, a="end" if s["after"] == p.concepts else f"concept-{s['after']}")
            owner = next((m for m in merged if m["a"] == s["a"]), None)
            if owner:
                owner["x"] += " " + text
                continue
        # The opening can be split by the Big Picture; keep one entry per anchor.
        same = next((m for m in merged if m["a"] == s["a"] and s["a"] in ("chapter-opening", "end")), None)
        if same:
            same["x"] += " " + text
        else:
            merged.append({"a": s["a"], "h": s["h"], "x": text})
    return merged, (p.title if isinstance(p.title, str) else "")


def build(src):
    """The index for the book whose etb-live folder is src."""
    manifest = json.loads((src / "manifest.json").read_text(encoding="utf-8"))["chapters"]
    pages = []
    for entry in manifest:
        path = src / entry["file"]
        # Drafts listed in the manifest ("Chapter 9 Homework (DRAFT)") stay out of search.
        if not path.exists() or re.search(r"\(draft\)", entry["title"], re.I):
            continue
        found, title = sections(path.read_text(encoding="utf-8"))
        if not found:
            continue
        pages.append({
            "t": html.unescape(entry["title"]),
            "c": title,
            "u": "/" + entry["file"].rsplit(".", 1)[0],
            "s": found,
        })
    return {"format": FORMAT, "pages": pages}


def text_of(index):
    return json.dumps(index, ensure_ascii=False, separators=(",", ":")) + "\n"


def write_index(src, out, write=True):
    """Write the index to out. Returns True if it changed (or, with write=False, would change)."""
    new = text_of(build(src))
    old = out.read_text(encoding="utf-8") if out.exists() else ""
    if new != old and write:
        out.write_text(new, encoding="utf-8")
    return new != old


def report(changed, out, root, write):
    rel = Path(out).relative_to(root)
    if not changed:
        print(f"  search index: {rel} is current")
    else:
        print(f"  search index {'updated' if write else 'out of date'}: {rel}")


def main(argv, out):
    root = Path(__file__).resolve().parent.parent
    check = "--check" in argv
    changed = write_index(root / "etb-live", out, write=not check)
    report(changed, out, root, write=not check)
    return 1 if (check and changed) else 0


if __name__ == "__main__":
    _root = Path(__file__).resolve().parent.parent
    # Econ 150 publishes etb-live/ directly; EDCOR 310 publishes the generated site/ folder.
    _out = (_root / "site" if (_root / "site" / "index.html").exists() and (_root / "build" / "build_site.py").exists()
            else _root / "etb-live") / "search-index.json"
    sys.exit(main(sys.argv[1:], _out))
