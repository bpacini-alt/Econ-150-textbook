# Working in this repository

This file is for every collaborator, human or AI (Claude, ChatGPT/Codex). Read it before changing anything, then read:

- `REPOSITORY-HOUSEKEEPING.md`: how collaborators coordinate, and the cleanup rules
- `PROJECT-PRIORITIES.md`: what matters most right now and what is deliberately deferred

`REPOSITORY-HOUSEKEEPING.md` is the same in both textbook repositories (`edcor-310-textbook` and `Econ-150-textbook`); change it in both, in matching pull requests.

`PROJECT-PRIORITIES.md` is each book's own list of what it needs. The goal is that each book's file lists everything that book needs, not that the two files match. When an item applies to both books (the shared design and tools, decisions about the series, work planned for both), put it in both files, in matching pull requests. When it applies to only one book, put it only in that book's file. Expect the two files to differ more over time.


## Chapter mental-anchor images

For chapter-anchor work, read [the shared workflow](docs/CHAPTER-ANCHOR-WORKFLOW.md), the [current cross-book handoff](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/CHAPTER-ANCHOR-HANDOFF.md), and the [chapter ledger](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/CHAPTER-MENTAL-ANCHOR-TRACKER.md). They record Benjamin's approved visual styles, image-version decisions, GitHub filing direction, build/PR requirements, and the next work. Keep the shared workflow identical in both repositories.

For this workflow, when the available tools cannot promote a draft and Benjamin has requested a mergeable PR, prepare and verify the branch before opening one ready-for-review PR. This is the chapter-anchor exception to early draft-claim timing here and in `REPOSITORY-HOUSEKEEPING.md`; avoid duplicate draft/final PRs.

## The short version

1. Start from the current `main`. Check open pull requests and the last few merges for the same task.
2. Claim the work: open a draft pull request titled with the task as soon as you start.
3. Every collaborator change goes through a branch and a pull request. The private prose editor is the documented exception: Benjamin's Save and publish action commits chapter prose directly to `main`.
4. Before you ask for review, open the pull request's **Files changed** tab and confirm it touches only the files you meant to change.
5. Merging is Benjamin's approval. Don't merge, close, or overwrite someone else's pull request.
6. Ask Benjamin before deleting files or branches.

## How this book is built (Econ 150)

The website is econ.benjaminpacini.com, served by Cloudflare directly from the `etb-live/` folder (see `wrangler.jsonc`). Requests to `/api/*` go to `feedback/worker.js` instead.

| Folder or file | What it is | Edit it? |
|---|---|---|
| `etb-live/` | The chapter pages as published. `build/wrap_pages.py` adds a page header and the audio player to each chapter, between marker comments | Yes, but only the chapter's own HTML, **between** the `ETB PAGE HEADER` and `ETB PAGE FOOTER` markers. The private editor changes the page prose and commits it directly. |
| `etb-live/images/` | Chapter images, copied from EdTechBooks and kept at the same paths the pages use (`/images/content_images/…`) | Yes |
| `etb-live/navigation.js` | The Previous / Home / Next bar | Yes |
| `etb-live/index.html`, `etb-live/contents/index.html` | The cover and the table of contents, **generated** by `build/build_front.py` | **Never by hand.** Edit the units and chapter titles in `build/build_front.py`; each chapter's subtitle comes from its own title card. |
| `build/build_front.py` | Sets each chapter's reading time (see "Reading times" below), then builds the cover, the contents page, `etb-live/assets/book.css`, `etb-live/assets/cover.jpg`, and the semester review page `etb-live/review.html` | Yes |
| `etb-live/review.html` | This semester's exam reviews, at `/review`. **Generated** by `build/build_front.py` from its `SEMESTER` and `REVIEWS` settings, which also put a "This semester" box on the contents page. At the end of a term, set `SEMESTER = None` and rerun: the box disappears and `/review` says nothing is posted. The review pages (`unit-2-review*.html`, built with `practice-engines/tools/embed_review_page.py`) stay in the repository for next time. | **Never by hand.** Edit `SEMESTER` and `REVIEWS` in `build/build_front.py`. |
| `etb-live/assets/` | Copies of the audio player and report button placed by `wrap_pages.py` | **Never by hand.** Edit `audio/player/` or `feedback/` and rerun the script. |
| `build/wrap_pages.py` | Adds the page header, the audio player, and the Report a problem button to each chapter | Yes |
| `feedback/` | The Report a problem button and the function that receives reports | Yes (see "Shared") |
| `menus/` | The Joy of Econ reading menu: `joy-of-econ.json` holds every reading. `build/wrap_pages.py` turns it into `etb-live/joy-of-econ.html`, which is never edited by hand | Yes, the data file (see `menus/README.md` and "Shared") |
| `etb-live/practice/` | Chapter practice: the Precise Practice engine and each chapter's bank, **generated** by `tools/embed_practice.py` in `bpacini-alt/practice-engines`, which also places the practice panels in the chapter page between `PRECISE PRACTICE` comments | **Never by hand.** Edit items in `practice-engines` and rerun its embed script. |
| `site/` | An old placeholder page. Cloudflare does not serve it. | No. Benjamin decides whether to remove it. |
| `original/` | The October 2026 import from Google Drive, including older chapter versions and drafts | No. Archive only. |

After adding a chapter, changing the player, or editing anything in `menus/`, run `python3 build/wrap_pages.py` from the repository root and commit the result in the same pull request.

After adding or renaming a chapter, changing a chapter's subtitle, or editing a chapter's text, run `python3 build/build_front.py` as well, so the contents page and the reading times match.

## Private prose editor

# Private prose editor

The book pages include an **Edit** link for the content pages listed in `etb-live/manifest.json`. The editor is served at `/editor/`; Cloudflare Access must protect `econ.benjaminpacini.com/editor/*`. The Worker also validates the Access JWT and allows only the three email addresses in `feedback/worker.js`.

For each Worker, set these top-level Worker variables and secrets in Cloudflare:

- Text variable `ACCESS_TEAM_DOMAIN`: the full Access team origin, such as `https://your-team.cloudflareaccess.com`.
- Text variable `ACCESS_AUD`: the Application Audience tag for that book's `/editor/*` Access application.
- Secret `EDITOR_GITHUB_TOKEN`: a fine-grained token with Contents: Read and write for this textbook repository only.

The two repositories use the same `feedback/worker.js` and `editor/index.html`, but each has its own Access application audience and its own Worker secret. The token is never stored in Git or sent to the browser.

The editor writes to `main` when Benjamin selects **Save and publish**. Econ 150's source page is also its published page, so one file is committed. Cloudflare deploys the commit through the repository's existing deployment connection.

The editor changes only page text. It keeps every style, script, and link the page already has, and it refuses to publish if a save would remove any of them. (An earlier version stripped scripts inside the page, which would have broken interactive widgets; see the October 24, 2026 fix.)

## Shared between the two books

- **Audio player:** `audio/player/etb-audio.js` and `audio/player/etb-audio.css` are the one place to edit the player, and both repositories must carry identical copies. Change both in matching pull requests. Never edit the copies the builds place in the published folder.
- **Report a problem button:** `feedback/report.js` (the button and form) and `feedback/worker.js` (receives reports at `/api/report` and files each one as an issue in the private `bpacini-alt/textbook-feedback` repository) are shared the same way as the audio player: identical copies in both repositories, changed in matching pull requests. The builds copy `report.js` into the published folder; never edit that copy. The function needs a `GITHUB_TOKEN` secret, set in each Worker's settings in Cloudflare. It never goes in the repository.
  - **Where it goes:** Worker → **Settings** → the top-level **Variables and Secrets** section → **Add variable**, Type **Secret**, then **Deploy**. Not the "Variables and secrets" box inside the **Build** section: that one is only available while the site builds, and the button can't see it. A plain **Text** variable gets wiped by the next deploy, so it must be a Secret.
  - **The token:** a fine-grained GitHub token limited to `textbook-feedback`, with Issues: Read and write. It expires yearly. To renew, regenerate it on GitHub and click **Rotate** on the secret in both Workers. If the button says "That didn't send," a missing or expired token is the first thing to check (the function answers `not_configured` when it has none).
- **Joy reading menus:** `menus/build_menu.py`, `menus/joy-menu.css`, and `menus/joy-menu.js` are identical in both repositories and change in matching pull requests. Each repository keeps its own menu data (`menus/joy-of-learning.json` in EDCOR 310, `menus/joy-of-econ.json` here in Econ 150). See `menus/README.md`.
- **Key aphorism boxes:** `aphorism/etb-aphorism.css` (the box styles) and `aphorism/check_aphorisms.py` (a warnings-only check each build runs) are identical in both repositories and change in matching pull requests. The builds copy the stylesheet into the published assets folder and link it from every page; chapters don't carry their own copies of the box styles. Each in-text box is labeled **Key aphorism** and appears beside the idea it expresses. Do not add a separate end-of-chapter **Key aphorisms** recap list; the warnings-only check flags any leftover list. Which lines are approved is recorded in the cross-book aphorism program in this repository (`docs/APHORISM-EDITORIAL-PROGRAM.md` and `docs/APHORISM-CANDIDATE-BANK.md`).
- **Boxes and tables:** `boxes/etb-boxes.css` is the one place to style research, gospel lens, note, classroom, case, and worked example boxes, plus chapter tables. It is identical in both repositories and changes in matching pull requests. The builds copy it into the published assets folder and link it from every page; chapters don't carry their own copies. Benjamin approved the design December 22, 2026. Econ 150: the Introduction and Chapter 0 use it; other chapters change over as they are revised. Prefer prose, and use a box only when it earns its place. In a research box, the finding is the title, the citation is the line under it, and the limit goes last after "Keep in mind."
- **Key Thinker cards:** `thinker/etb-thinker.css` and `thinker/etb-thinker.js` are the one place to style and animate the cards, identical in both repositories and changed in matching pull requests. EDCOR 310 uses them now; this book doesn't place cards yet, so its build doesn't copy them. This repository's `thinker/` folder is also where every portrait is made (`sketch_portrait.py`) and credited (`photo-credits.json`) for both books. Which thinkers get a card is decided in `docs/KEY-THINKER-PROGRAM.md`; most chapters have none.
- **Legendary runs and Pacini's Deli:** `legendary/` (the runs at the bottom of each unit review page) and `panini/` (the deli case in the reader and on the Mastery Tracker) are identical in both repositories and change in matching pull requests. The builds copy them into the published assets folder; never edit those copies. The Legendary cases come from `practice-engines` (`tools/build_legendary.py`). This repository is public, so those cases must never be used in Canvas.
- **Front pages:** `frontmatter/frontmatter.py` draws both books' cover, contents, and About pages from one design. Both repositories carry identical copies; change it in matching pull requests. Each book passes its own titles, chapters, and colors from its build script (EDCOR 310: `build/build_site.py`; Econ 150: `build/build_front.py`). Never edit the generated pages by hand.
- **Reading times:** `build/reading_time.py` sets the "~ N min read" on every chapter's title card. Both repositories carry identical copies; change it in matching pull requests. The rule: count the text the Listen button reads, divide by 180 words a minute, and round to the nearest 5 minutes. Never type a reading time by hand. Each book's build (EDCOR 310: `build/build_site.py`; Econ 150: `build/build_front.py`) updates any card that is out of date, then draws the contents page from the cards.
  - **After editing a chapter,** run `python3 build/reading_time.py --check`. If it lists the chapter, run the build and commit the new time with the edit.
  - **Private editor saves** skip the build, so a chapter edited there keeps its old time until the next build. The check catches it.
  - **Keep it in step with the player:** if the Listen button's skip list (`SKIP` in `audio/player/etb-audio.js`) changes, change `SKIP_CLASSES` in `reading_time.py` to match.
- **Full-book search:** `search/book-search.js` and `search/book-search.css` (the search and the highlights a result opens with) and `build/search_index.py` (writes `search-index.json`) are identical in both repositories and change in matching pull requests. Each book's build (EDCOR 310: `build/build_site.py`; Econ 150: `build/build_front.py`) writes the index and copies the search files into the published assets folder; never edit those copies. After editing chapter text, run `python3 build/search_index.py --check`; if it says the index is out of date, run the build and commit the new index with the edit.
- **Covers:** the full-size EdTechBooks cover is archived at `etb-live/cover.png`. The web version, cleaned up for the new site, is `build/cover-web.png`.

## Known Cloudflare behavior

Every pull request gets a Cloudflare preview. A few minutes after you push, Cloudflare's bot comments on the pull request with a preview address (for example `https://<branch-name>-science-of-learning.bpacini.workers.dev` for EDCOR 310, or `…-econ-150-textbook.bpacini.workers.dev` for Econ 150). Use it to check the pages you changed before asking Benjamin to merge, and give him the links. The live site updates after a merge to `main`; after merging, open the live site and check the pages you changed.

## Writing for students

Anything students read should be clear and simple, in a plain human voice. Use AI-cadence constructions sparingly: reveal pairs, drumroll setups, strings of fragments, punchy pairs, "not this, but that."

**Titles and headings use Title Case** (every concept title and every h2, h3 and h4 in a chapter). Eyebrows are exempt, except that an eyebrow in the italic line under a concept title (`etb-deck`) shows as typed and stays in sentence case. After adding or editing headings, run `python3 build/title_case_headings.py --check`; if it lists any, run it without `--check` to fix them. It only adds capitals and never changes wording. Both textbook repositories carry identical copies of the tool.

## Open decision

The two books are built differently (see "How this book is built"). Benjamin has not yet decided whether to make them match. Until he does, follow each repository's own method and don't convert one to the other.

## Closing out a chat

When Benjamin says "close out," or a chat shifts to an unrelated topic, follow the close-out protocol in his `stewardship-system` repo (`CLOSE-OUT.md`). ChatGPT: if you haven't discussed that protocol with Benjamin yet, read the note for ChatGPT in that repo's `AGENTS.md` and ask him before adopting it.
