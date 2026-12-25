# My Data

Students keep their own progress. It is saved only in their browser, and the **My Data** panel on the Mastery Tracker page (`/tracker/#my-data`) lets them:

- **Export** one file (`Learning progress - Name 2026-12-19.json`) with a readable summary, the practice log, the saved progress, and a seal. They upload it to Canvas when an assignment asks for it.
- **Combine progress from a file**: one file or several (phone, laptop, a backup, or the last file they turned in). For each chapter, whichever has the most recent activity wins that chapter whole; the practice logs are combined. Students see the list of changes and select **Apply** before anything is saved.
- **Delete** this book's progress from the browser (reader settings stay).

Nothing is sent anywhere. The progress drawer in each chapter links here too.

## Files

`my-data.js` and `my-data.css` are identical in both textbook repositories and change in matching pull requests. Each book's build copies them into the published assets folder; never edit those copies. `frontmatter/frontmatter.py` puts the panel on the Mastery Tracker page.

## What counts as progress

Saved items whose names start with `etb:`, `textbook-reader-progress:`, `pp:` (except `pp:session`), or `joy-of-`. Reader settings, audio positions, and open or closed panels stay on each device. Each item belongs to a chapter by its name (`etb:…:<book>:<chapter>`, `textbook-reader-progress:<book>:<chapter>`, or a practice bank named `…ch<chapter>`); anything else is book-wide.

The practice log (`etb:log:<book>:v1`, written by `reader/chapter-mastery.js`) records each answer: time, chapter, concept, tier, question, right, first try, and kind (`p` practice, `r` Chapter Review, `q` Mastery Challenge, `b` the no-credit pre-quiz, `l` a Legendary run, `f` written self-check; `s`, spiral review, was used until December 24, 2026). Combining adds one line per file (kind `i`, chapter `-1`, question `combined file exported <time> from device <id>`), so the instructor check page can tell older-dated answers that came from another device apart from backdated ones. Those lines don't count as answers or activity.

## Weekly submissions

Students upload their file to Canvas weekly (or per unit). Canvas fixes when each file arrived, so the check page can compare a student's files in order: every answer dated before the previous file's export should already be in that file (unless a combine line explains it), and no answer can be dated after its own file's export. Faking a semester at the end becomes impractical, each submission doubles as a backup, and the weekly rhythm encourages spaced practice.

## Device IDs

Each browser gets a random ID (`etb-mydata-device`) the first time My Data opens; it stays through Delete. Exports carry `device` (this browser) and `devices` (this browser plus every device whose file was combined in), and each combine line in the log names the device it came from. The check page uses them, together with the answers' millisecond timestamps, to flag a student whose file includes work from another student's device or answers that also appear in another student's file (a friend's file turned in, or combined in).

## The seal

The file's `seal` is a SHA-256 of everything else in the file (keys sorted) with a fixed salt. A file edited by hand shows as edited. Someone who reads the code could rebuild a seal; it only has to cost more than doing the practice. Exams are the real check.

Combining a file whose seal is broken (or that already says it includes an edited import) marks the browser's progress with `etb:edited-import:<book>`. Every later export carries `includesEditedImport`, so editing, combining, and re-exporting can't wash a file clean. **Delete** clears the mark along with everything else.

If the file format changes, raise `VERSION` and keep reading older versions.
