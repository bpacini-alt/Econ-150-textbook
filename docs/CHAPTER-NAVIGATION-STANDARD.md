# Chapter-to-Chapter Navigation Standard

**Decision:** Approved by Benjamin on December 24, 2026, after comparing a persistent top strip with a compact bottom pill on Chapter 1. The **bottom pill** is the standard for both books because it keeps Previous and Next one click away while taking less screen space.

**Implementation status:** Design approved; book-wide rollout remains to be built. The Econ title-card links in [PR #374](https://github.com/bpacini-alt/Econ-150-textbook/pull/374) are a useful opening affordance, but they do not solve navigation after a reader scrolls. That PR is still open and should be reviewed on its own merits.

## Intended behavior

- Show a small, persistent Previous / current chapter / Next pill near the bottom edge of the reading view after the title card leaves the viewport. The reader should be able to move chapters without opening the outline or returning to the top.
- Use actual links to the adjacent chapters, with clear accessible names, keyboard focus, and comfortable touch targets. At the first or last chapter, omit or disable the unavailable direction deliberately.
- Keep the pill clear of the chapter's running text and the phone's safe area. When audio is playing, move it above the player or otherwise prevent overlap. Do not leave it over a practice sheet, progress sheet, dialog, or the dark opening sequence.
- Preserve the existing table-of-contents route. Do not stack a new pill over an old full-width Previous / Contents / Next bar.
- The title-card links can remain as a complementary opening control; the pill is the persistent solution.

The exact spacing, reveal timing, and behavior with open sheets should be finalized by inspecting real chapter previews on desktop and phones. This note records the approved placement and the conditions the rollout must satisfy, not a claim that the full implementation is complete.

## Rollout across the two books

There are **53 numbered chapters**: Econ 0–26 (27) and Learning 1–26 (26). The implementation should be shared by page family rather than pasted into 53 chapter files.

1. **Reader chapters:** Both books carry the same `reader/reader.js` and `reader/reader.css`. Add the pill there in matching PRs. As of this decision, the reader covers Econ 0–1 and Learning 1–8; new reader chapters inherit the component.
2. **Older chapters:** Econ's `etb-live/navigation.js` supplies a fixed full-width bar. Learning's `build/build_site.py` generates a fixed bar through `nav_bar()`. Replace these with the compact pill for numbered chapters while preserving their correct book-order links. Introductory, unit, draft, and supplemental pages need a separate boundary check before extending the pattern to them.
3. **Generated output:** Run each book's documented build and commit its generated published files in the corresponding PR. Do not hand-edit generated assets as the source of the change.

Before merging, inspect first, middle, and last chapters in each page family on desktop and phone widths. Check adjacent destinations, keyboard and touch use, audio playback, open sheets, dark opening, and absence of duplicate navigation.
