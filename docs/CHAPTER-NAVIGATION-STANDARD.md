# Chapter-to-Chapter Navigation Standard

**Decision:** Approved by Benjamin on December 29, 2026. Previous and next chapter arrows sit in the middle of the header, on either side of the chapter number: **‹ Chapter 13 ›**. They replaced the Textbook, Practice, and Resources tabs, which were rarely used, and the bottom pill from December 24, which hid while readers scrolled down and was easy to miss.

This file is the same in both textbook repositories. Change it in matching pull requests.

## How it works

- **Header arrows.** Real links named "Previous chapter" and "Next chapter," with keyboard focus and 44-pixel touch targets. At the first or last chapter, the missing arrow leaves an empty space so the chapter number stays put.
- **Phones.** The header slides away on the way down and comes back on the way up, and the arrows go with it.
- **End of chapter.** A "Next chapter" link follows the "Finish Chapter" steps.
- **The outline keeps its links.** Book contents, Previous chapter, and Next chapter stay in the outline.
- **No title-card links.** Econ PR #374 proposed them. They were declined as a third set of links on a card meant to stay simple.

## Where the old tabs' contents went

- **Practice:** the Progress drawer lists every concept and opens its practice beside the chapter. Links to `#practice`, such as the Mastery Tracker's, open that drawer.
- **Resources:** videos and worked examples are in the chapter where they belong. The separate list is gone.
- **Report and Rate:** one **Feedback** button opens a small window with both choices. They stay separate underneath: reports are filed for fixing, and ratings are counted.

## Where it applies

Every chapter in both books uses the shared reader (`reader/reader.js` and `reader/reader.css`, identical in both). A chapter gets the arrows from its previous and next addresses in `READER_PILOT`.

## Checking a change

Look at a first, middle, and last chapter on phone, tablet, and desktop widths. Check the arrows, the Feedback window and both forms, keyboard focus, open sheets, a `#practice` link, and the dark opening.
