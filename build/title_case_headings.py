"""Put every chapter heading (h2, h3, h4) in Title Case.

The rule (Benjamin, December 5, 2026): titles and headings are capitalized. Eyebrows are
not headings and are left alone.

Title Case here means: capitalize every word except articles, coordinating conjunctions,
and short prepositions (four letters or fewer) in the middle of a heading. The first and
last words, and the first word after a colon or question mark, are always capitalized. The tool only adds
capitals; it never lowercases a word the author capitalized. Words that already carry a capital inside them (IQ, ACEs, McDonald's) are
left as they are, and so are single lowercase letters used as symbols (Cohen's d).

Only capitalization changes: the words, tags, and attributes stay exactly as they were.

Usage, from the repository root:
    python3 build/title_case_headings.py --check   # list headings to fix
    python3 build/title_case_headings.py           # fix them in place
With no file names it works on the pages listed in etb-live/manifest.json (the book's own
pages, never the generated ones). File names can also be given.

Both textbook repositories carry identical copies of this file.
"""
import re
import sys

SMALL = {
    "a", "an", "the",
    "and", "but", "or", "nor", "for",
    "as", "at", "by", "from", "in", "into", "of", "off", "on", "onto", "over",
    "per", "to", "via", "vs", "vs.", "with", "than",
}
HEADING = re.compile(r"(<(h[234])\b[^>]*>)(.*?)(</\2>)", re.S)
WORD = re.compile(r"[A-Za-z][A-Za-z'’]*\.?")
BREAK_AFTER = re.compile(r"[:?!]\s*$")


def cap(word):
    return word[0].upper() + word[1:]


def fix_word(word, force):
    """Return the word in title case. force: first/last word or after a break."""
    core = word.rstrip(".")
    lower = core.lower()
    if any(c.isupper() for c in core[1:]):
        return word  # IQ, ACEs, McDonald's, eBay-style words keep their own capitals
    if len(core) == 1 and core.islower() and core not in ("a",):
        return word  # a symbol such as Cohen's d or Pearson's r
    if not force and lower in SMALL:
        return word  # small words stay as written; this tool only ever adds capitals
    return cap(word)


def title_case(inner):
    """Title-case the text of a heading's inner HTML without touching its tags."""
    parts = re.split(r"(<[^>]+>|&#?\w+;)", inner)
    spots = []  # (part index, word match), in reading order
    for i, part in enumerate(parts):
        if part.startswith(("<", "&")):
            continue
        for m in WORD.finditer(part):
            spots.append((i, m))
    if not spots:
        return inner
    new_parts = list(parts)
    edits = {}
    for k, (i, m) in enumerate(spots):
        before = "".join(p for p in parts[:i] if not p.startswith(("<", "&"))) + parts[i][: m.start()]
        if before.endswith(("#", "@")):
            continue  # hashtags and handles stay as written
        force = k == 0 or k == len(spots) - 1 or bool(BREAK_AFTER.search(before))
        edits.setdefault(i, []).append((m.start(), m.end(), fix_word(m.group(0), force)))
    for i, changes in edits.items():
        s = parts[i]
        for a, b, new in reversed(changes):
            s = s[:a] + new + s[b:]
        new_parts[i] = s
    return "".join(new_parts)


def hyphen_pieces(inner):
    """Capitalize the piece after a hyphen when it is not a small word (Self-Belief, Two-Sigma).
    Works on the text only; tags, attributes and HTML codes are left alone."""
    def rep(m):
        piece = m.group(2)
        if piece.lower() in SMALL or any(c.isupper() for c in piece[1:]) or len(piece) == 1:
            return m.group(0)
        return m.group(1) + cap(piece)
    parts = re.split(r"(<[^>]+>|&#?\w+;)", inner)
    return "".join(p if p.startswith(("<", "&")) else re.sub(r"([A-Za-z][-–])([a-z][A-Za-z'’]*)", rep, p) for p in parts)


def fix_page(text):
    changes = []

    def rep(m):
        open_tag, _, inner, close = m.groups()
        new = hyphen_pieces(title_case(inner))
        if new != inner:
            changes.append((re.sub(r"<[^>]+>", "", inner).strip(), re.sub(r"<[^>]+>", "", new).strip()))
        return open_tag + new + close

    # leave styles and scripts alone
    pieces = re.split(r"(<style\b.*?</style>|<script\b.*?</script>)", text, flags=re.S)
    out = [p if p.startswith(("<style", "<script")) else HEADING.sub(rep, p) for p in pieces]
    return "".join(out), changes


def main(args):
    check = "--check" in args
    files = [a for a in args if a != "--check"]
    if not files:
        import json
        m = json.load(open("etb-live/manifest.json", encoding="utf-8"))
        files = ["etb-live/" + c["file"] for c in (m["chapters"] if isinstance(m, dict) else m)]
    total = 0
    for path in files:
        text = open(path, encoding="utf-8").read()
        new, changes = fix_page(text)
        for old, fixed in changes:
            print(f"{path}: {old!r} -> {fixed!r}")
        total += len(changes)
        if changes and not check:
            open(path, "w", encoding="utf-8").write(new)
    print(f"  headings {'to fix' if check else 'fixed'}: {total}")
    return 1 if (check and total) else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
