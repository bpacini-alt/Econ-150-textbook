# Chapter-to-Chapter Navigation Standard

**Decision:** Approved by Benjamin on December 24, 2026. A compact **bottom pill** (Previous / current chapter / Next) is the standard for both books. He chose it over a persistent top strip, then approved three changes the same day after a test on real chapters: the pill hides while the reader scrolls down, the older chapters keep their current bar until they are converted, and the end-of-chapter card gets a next-chapter link.

This file is the same in both textbook repositories. Change it in matching pull requests.

## How it works

- **Hidden while reading.** An always-visible pill covered text at 45 of 60 scroll positions tested on phone and desktop. So it hides on the way down, and returns when the reader scrolls up or reaches the bottom of the page.
- **Stays out of the way.** It does not appear over the title card, the dark opening, the Practice and Resources tabs, or while a practice sheet, progress drawer, dialog, or phone outline is open. When the audio player is open, the pill sits just above it.
- **Real links.** Previous and Next are ordinary links with clear names, keyboard focus, and 44-pixel touch targets. At the first or last chapter, the missing direction is left out.
- **End of chapter.** The "End of Chapter" card has a "Next chapter" link beside "Go to practice."
- **The outline keeps its links.** Book contents, Previous chapter, and Next chapter stay in the outline.
- **No title-card links.** Econ PR #374 proposed them. They were declined as a third set of links on a card meant to stay simple.

## Where it applies

- **Reader chapters:** the pill lives in `reader/reader.js` and `reader/reader.css`, which are identical in both books. Since the night of December 24, 2026, that covers every chapter in both books (Econ #396, Learning #438). A chapter gets the pill when it moves to the reader, with no extra work beyond its previous and next addresses in `READER_PILOT`.
- **Older chapters:** leave their full-width bottom bar alone. It also holds Contents, Rate, and Report, which the pill does not replace. The bar goes away when each chapter is converted.

## Checking a change

Look at a first, middle, and last reader chapter on phone and desktop widths. Check the links, scrolling down and up, the bottom of the page, keyboard focus, audio playing, open sheets, and the dark opening.
