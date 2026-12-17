# Chapter Anchor Handoff

**Snapshot:** December 17, 2026.

**Verified main commits:** Econ `e335e671109b56628993dc98e0afae349be63f5e`; Learning `77f250ea9f4f89069acaccce748852d3b505e033`.

This is enough context to resume in a new chat. Recheck current branches, chapter text, and PR status when resuming; this snapshot is not a permanent statement of repository state.

## Read in this order

1. Each repository's `AGENTS.md` and coordination/build instructions.
2. [Shared chapter-anchor workflow](CHAPTER-ANCHOR-WORKFLOW.md), mirrored in both books.
3. [Cross-book ledger and decision log](CHAPTER-MENTAL-ANCHOR-TRACKER.md).
4. The actual chapters and approved image references linked below.

**Project:** one memorable mental anchor per chapter, with an occasional purposeful pair such as a departure/return or puzzle/solution. Econ uses sparse utilitarian charcoal. Learning uses bright, lively painterly realistic cartoons. Read stories and findings first; get specific about the scene before generating.

## Current publication state

**Optional follow-up (December 17):** the Econ 3 and Econ 7 PNGs are about 3.2 MB each, and the Econ 3, 7, and 8 captions predate the bold-label caption standard (#340). Compress and relabel when convenient.

**Econ Chapter 3:** The approved Department of Food opening image is live ([#281](https://github.com/bpacini-alt/Econ-150-textbook/pull/281)), with the caption “Who’s in charge of London’s bread?” The opening story answers it.

**Econ Chapter 7:** Yacht-yard opener is live ([#342](https://github.com/bpacini-alt/Econ-150-textbook/pull/342)). The caption asks who can afford to walk away and the hook develops tax incidence. See the chapter ledger for the placement record.

**Econ Chapter 8:** The seven-frame Iowa car farm GIF is live ([#343](https://github.com/bpacini-alt/Econ-150-textbook/pull/343)). The caption names trade as the machine and the hook explains the reveal.

The [cross-book ledger](CHAPTER-MENTAL-ANCHOR-TRACKER.md) is the chapter-by-chapter inventory, with asset and PR links. This section only summarizes it. The older November inventory table was removed because the ledger now carries the same records.

**Learning (published on main):** the study guide and Chapters 1–7, 11–13, and 16–26. Chapters 4, 5, and 7 were placed on December 17, 2026 ([#336](https://github.com/bpacini-alt/edcor-310-textbook/pull/336), [#333](https://github.com/bpacini-alt/edcor-310-textbook/pull/333), [#335](https://github.com/bpacini-alt/edcor-310-textbook/pull/335)), and Chapter 6 on December 16 ([#331](https://github.com/bpacini-alt/edcor-310-textbook/pull/331)). The per-book index is [`docs/chapter-anchors/anchor-index.md`](https://github.com/bpacini-alt/edcor-310-textbook/blob/main/docs/chapter-anchors/anchor-index.md).

**Econ (published on main):** Chapters 1, 2, 4, 5, 6, and 20–26. Econ 25 now opens with the Capuchin’s Cucumber Wind-Up; the earlier free-trial image is kept as history.

**Ledger gaps to reconcile:** Econ 4 (drug-war cycle GIF and poster) and Learning 16 (learned helplessness and math-drill images) are on main, but their ledger rows still say “Not started.” Read their source notes and placement PRs before updating those rows; don’t guess the approval history.

### Open PRs

- Econ [#281](https://github.com/bpacini-alt/Econ-150-textbook/pull/281): Seabright’s Department of Food anchor for Econ 3. Open since December 7. It also edits this handoff file, so rebase it before merging.
- Econ [#282](https://github.com/bpacini-alt/Econ-150-textbook/pull/282): draft tracker for the Learning “Read the Research” format. Not an image placement.
- Econ [#210](https://github.com/bpacini-alt/Econ-150-textbook/pull/210): a November 23 handoff update for Learning 18. Superseded: Learning #168 merged that day, and this file and the ledger already record it. Benjamin decides whether to close it.

Econ #200 and Learning #153 are closed; Learning #175 (the opening-placement standard) is merged.

## Decisions the next chat must preserve

- **Baseball belongs in Learning 11, Constructivism.** It already illustrates the prior-knowledge study. Keep it there; Learning 24 uses the curb-cut story. The baseball result is not evidence for a kinesthetic learning style.
- **Econ 1:** Benjamin selected Bastiat's broken window and forgone suit over the giant-nail parable. The unbought suit is essential to the opportunity-cost mapping.
- **Econ 2:** the diamond–water storefront scene won over hot-dog and kidney-exchange drafts. Preserve the approved smaller foreground bottle and the illustrative $1 / $5,000 price cards.
- **Learning study guide:** the almost blank retrieval attempt must remain visible. Highlighting alone can create familiarity; the caption points toward explanation and retrieval, without implying the student cannot learn.
- **Learning 2:** use the approved fable version, not the earlier contemporary tourist outfit. The rider points left while the calm elephant walks right. Preserve both direction and scale; intuition is not an enemy to suppress.
- **Learning 20:** keep the unsolved candle problem in the opening so readers can try it before seeing the solution. The solution image stays with the answer.
- **Learning 24:** the wheelchair user has a relaxed smile and thumbs-up. An earlier expression appeared angry at the fellow activist and was revised.
- **Econ 23:** the cafés are differentiated through typography, muted color, and atmosphere while selling the same broad product. **Learning 23:** first-person desk view in aligned exam rows, a proctor with desk/chalkboard/clock, quieter windows, and varied recruits.
- **Econ intro:** the reader version is live ([#338](https://github.com/bpacini-alt/Econ-150-textbook/pull/338), merged December 17, 2026). Benjamin approved replacing the old Wikimedia satellite view with NASA's 2024 astronaut photograph ISS070-E-80670 (public domain), stored in the book, with HTML labels for North Korea, Pyongyang, the border, Seoul, and South Korea. In the reader the photo holds still in the middle of the screen while it, the labels, a white border, and the caption appear; `data-lead="0.85"` keeps the room dark long enough to read the caption. It is still a real photograph, not a generated image. The Big Picture uses the Chapter Statement format. Source and rights: [`docs/chapter-anchors/econ-intro-korea-at-night.md`](chapter-anchors/econ-intro-korea-at-night.md).
- **Learning 4:** the frog diptych contrasts a three-cueing prompt (pointing at the picture) with a phonics prompt (pointing at the word). The two-paragraph caption is Benjamin’s approved wording, though the reader flags it as long.
- **Learning 5:** the chalkboard shows one-sided p-values for a heads streak (50% down to 0.098%), with the 5% line between four and five heads. The animation must not reveal the two-headed coin before the final frame. The column label reads “Odds if fair” even though the values are probabilities; Benjamin may want it changed.
- **Learning 7:** the playground diptych is an original illustration inspired by Lenore Skenazy’s *Reason* report (November 1, 2021) on German accident insurers and risk competence. Chapter 7 also has a callback paragraph before “Preserve the Goal and Redesign the Path.”
- **Reader openings:** the reader crops opening images to 16:9 (4:3 on phones). Check that the key detail survives the crop, or add a chapter-specific override as Learning 5 does.
- Exact-image approval, chapter-concept selection, and PR merge/publication are distinct states. Keep prompts, revisions, source citations, and actual dimensions in GitHub.

Recent source/prompt notes are linked from each ledger row.

## Agreed next work

- **Learning 8:** options only (the Weeded Garden, Above Zero, the Barn Raising). Benjamin wanted more ideas before choosing.
- **Learning 9, 10, 14, and 15:** not started.
- **Econ 3:** review and merge [#281](https://github.com/bpacini-alt/Econ-150-textbook/pull/281). **Econ 17 and 18:** concepts proposed. Most other Econ chapters (7–16 and 19) are not started.
- Reconcile the Econ 4 and Learning 16 ledger rows (see above).
- Optional: compress the 2.2 MB Learning 6 PNG.

## Suggested new-chat prompt

> Continue Chapter Anchor Studio work for Joy of Economics and Joy of Learning. Read the current GitHub chapter-anchor workflow, this handoff, the cross-book ledger, both repositories’ AGENTS.md files, current main commits, and open PRs. Learning’s study guide and Chapters 1–7, 11–13, and 16–26 have published anchors; Econ’s Chapters 1, 2, 4, 5, 6, and 20–26 do. Econ 3 is waiting in #281. Next: more ideas for Learning 8, then concepts for Learning 9, 10, 14, and 15. Keep Econ’s sparse charcoal style and Learning’s bright painterly realistic-cartoon style, keep exact-image approval separate from publication, and propose specific scenes before generating anything.

## Keep this handoff useful

After each batch, update the current ledger and source notes, record the exact approved assets and merge routes, and refresh the next-work/pending-work sections. Keep older research candidates as history rather than presenting them as current approvals. A future chat should not need this original conversation.
