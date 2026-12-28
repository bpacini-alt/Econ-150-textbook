# Winter 2027 Punchlist

Things to finish before or early in Winter 2027, for both courses (ECON 150 and EDCOR 310). This list is time-bound; the long-term plans stay in each book's `PROJECT-PRIORITIES.md`. Check items off here as they're done, and add new ones as they come up.

## High priority: do with the TAs

### Weekly "Upload your progress file" assignment in Canvas (both courses)

My Data is live in both books (December 19, 2026): students export a sealed progress file from the Mastery Tracker and upload it to Canvas. Benjamin and the TAs check a class's files at benjaminpacini.com/check/. See `mydata/README.md` in either textbook repository.

- [ ] **Student directions** (Claude can draft): where My Data is (Mastery Tracker → My Data, or the drawer link in any chapter); export and upload the file; combine files from a phone and laptop before exporting; the seal (an edited file shows as edited); Delete can't be undone, so export first; progress lives in the browser, so clearing it or switching browsers without combining loses work.
- [ ] **Decide with the TAs:** weekly or per unit; due day; points; late policy; whether the assignment counts completion or progress.
- [ ] **Decide what happens when the check page flags a file** (edited file, unexplained backdating, shared answers, device shared with another student, work from before the semester). Suggested: a flag starts a conversation with the student, not an automatic penalty.
- [ ] **TA checking routine:** in Canvas, Download Submissions; drop the zip on the check page; set **Semester started**; read the flags; download the CSV for grading. Drop all sections' zips in together so shared work across sections is caught.
- [ ] **Create the assignment** in both Canvas courses (file upload, `.json`).

### Test on real phones before Week 1

- [ ] Export on an iPhone and on an Android phone; upload the file to Canvas from the phone.
- [ ] Combine a phone's file into a laptop, and the other way around.
- [ ] Note anything confusing for the student directions.
- [ ] **Read one newly converted chapter in each book on a phone** (for example Econ 5 and Learning 20). They all moved to the reader on December 24 and were checked only in an automated browser.

## Build the finish line in the readers (both books; recorded December 20, 2026)

The design is decided, and was revised December 24: see "The ladder and Legendary: revised" and "End-of-chapter quizzing and the finish line" in either book's `PROJECT-PRIORITIES.md`. Partly built December 24 (checked items below). Finish it before Week 1 in every chapter. (Since December 24, 2026, every chapter in both books is on the new reader.)

**Set these rules first:**

- [x] **Test-out bar:** decided December 20. Testing out happens in Canvas: 10 of 10 on the first attempt of the weekly quiz finishes that week's book homework. Nothing to build in the book.
- [x] **Proficient rule:** built December 24 as four in a row on new questions (at least one Tier 2 and one Tier 3). Easy to change if Benjamin prefers something else.
- [ ] **Paninis per attempt:** how many an attempt earns. They're energy points for attempting only.

**Then build:**

- [x] **Practiced:** rename Familiar, and require at least one right answer.
- [x] **Proficient:** build whichever rule Benjamin picks above. Free practice stays open.
- [ ] **Check bank depth:** each concept needs enough unseen Tier 2 and Tier 3 questions for several tries. List the chapters that are thin.
- [x] **End-of-chapter quiz:** the only route to Mastered. Ten Tier 3 questions; 9 or 10 right masters every Proficient concept except one the student missed. Take the spiral questions out (they move to the unit reviews). Tell students plainly that the practice can be gamed.
- [ ] **Canvas test-out, with the TAs:** decide how a first-attempt 10 of 10 on the weekly quiz is recorded (for example, the TA marks that week's progress-file assignment complete or excused), check that the quiz opens before the homework is due, and say it in the student directions and the syllabus.
- [ ] **Last quiz question:** a version of "Do you actually get this?" It earns credit either way, and "Not yet" sends the student back to practice.
- [x] **Nothing drops:** finished, Mastered, and Legendary stay once earned.
- [x] **Unlocks:** reading opens practice, Proficient opens the Mastery Challenge, a fully Mastered unit opens Legendary. Built December 24 in both books.
- [ ] **Legendary pilot (Learning Unit 1):** before students reach the Chapter 8 review. Unlocks when the whole unit is Mastered; earned by chapter with a perfect run that includes a Tier 4 case. Built December 24 with one case per chapter. Left: Benjamin tries it, someone reviews the eight cases, and two more cases per chapter.
- [ ] **Paninis:** switch from per-tier rewards for correct answers to rewards for attempting.
- [ ] **Rewrite How the Homework Works** in `reader/reader.js` to match, and check that My Data's export still reads the new levels.

## Put the improved practice in Learning Chapters 1–5 (EDCOR 310; recorded December 24, 2026)

From the close-out of the chat that checked Mayleigh's practice work. The new questions are merged in `practice-engines`, and students still see the old ones.

- [ ] **Before Week 1:** once the sharpening project (TA Project 7 in `practice-engines`; Chapters 1–3 are finished and waiting for Benjamin, 4–5 are open) is done for Chapters 1–5, rebuild the Unit 1 review, embed all five chapters, and open one textbook pull request for Benjamin. If sharpening isn't finished a few days before Week 1, embed what's merged anyway, because it's already much better than what's live.

## Match the Learning practice to the revised chapters (EDCOR 310; recorded December 24, 2026)

The rewritten questions are done and waiting for Benjamin. Merge practice-engines first each time.

- [ ] **Chapter 10, before Week 5:** practice-engines [#301](https://github.com/bpacini-alt/practice-engines/pull/301), then Learning [#428](https://github.com/bpacini-alt/edcor-310-textbook/pull/428). About 30 questions on the live page contradict the chapter until this is in.
- [ ] **Chapter 9, before Week 5:** practice-engines [#308](https://github.com/bpacini-alt/practice-engines/pull/308), then Learning [#435](https://github.com/bpacini-alt/edcor-310-textbook/pull/435). The live questions already match the chapter; these are better ones.
- [ ] **Chapter 13, before Week 7:** settle the chapter's second pass (Learning [#424](https://github.com/bpacini-alt/edcor-310-textbook/pull/424)), then practice-engines [#298](https://github.com/bpacini-alt/practice-engines/pull/298) and [#309](https://github.com/bpacini-alt/practice-engines/pull/309), then Learning [#436](https://github.com/bpacini-alt/edcor-310-textbook/pull/436).

## Decide before Week 1 (recorded December 24, 2026)

- [ ] **EDCOR 310 weekly quizzes:** keep them as they are, or add a one-shot quiz in Proctorio with the current quizzes as practice? The trade-offs are in practice-engines, `docs/PRIORITIES.md`, under "Where December 24, 2026 left things."
- [ ] **Course changes from the fall evaluations:** Benjamin's notes are in his private priorities list (`stewardship-system`, `projects/active.md`).
- [ ] **EDCOR 310 Canvas banks:** Weeks 1–7 are done. Look over the finished banks, then decide who does Weeks 8–13.
- [ ] **Slides, Top Hat quizzes and workbook pages** for Learning 9–13, checked against the revised chapters. The per-chapter lists are in the Learning book's `PROJECT-PRIORITIES.md`.

## Quick wins

- [ ] **Update the privacy policy** (benjaminpacini.com/privacy/, in the `benjaminpacini-site` repository) for My Data: students keep their own progress in their browser, export it as a file, and turn it in through Canvas; Benjamin and the TAs check uploaded files at benjaminpacini.com/check/, in the browser, without storing them. Keep or trim the sign-in sections depending on whether sign-in stays parked.

## Known limits to keep in mind

- Every chapter in both books now records answers in the practice log (December 24, 2026). Practice a student did in a chapter before it moved to the reader isn't in the log.
- Student sign-in on benjaminpacini.com is built but unused: BYU-Idaho IT declined it over FERPA. The Google project is kept in case IT approves later.
