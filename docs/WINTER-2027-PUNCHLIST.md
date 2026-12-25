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

## Build the finish line in the readers (both books; recorded December 20, 2026)

The design is decided, and was revised December 24: see "The ladder and Legendary: revised" and "End-of-chapter quizzing and the finish line" in either book's `PROJECT-PRIORITIES.md`. Partly built December 24 (checked items below). Finish it before Week 1 in every chapter on the new reader (Learning 1–8 and Econ 0–1 as of December 19, 2026).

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

- [ ] **Before Week 1:** once the sharpening project (TA Project 7 in `practice-engines`) is done for Chapters 1–5, rebuild the Unit 1 review, embed all five chapters, and open one textbook pull request for Benjamin. If sharpening isn't finished a few days before Week 1, embed what's merged anyway, because it's already much better than what's live.

## Quick wins

- [ ] **Update the privacy policy** (benjaminpacini.com/privacy/, in the `benjaminpacini-site` repository) for My Data: students keep their own progress in their browser, export it as a file, and turn it in through Canvas; Benjamin and the TAs check uploaded files at benjaminpacini.com/check/, in the browser, without storing them. Keep or trim the sign-in sections depending on whether sign-in stays parked.

## Known limits to keep in mind

- Only chapters on the new reader record answers in the practice log (Learning 1–8 and Econ 0–1 as of December 19, 2026). Other chapters' progress still exports, but without the log, so week-to-week checks see less of it. Each chapter joins as it's converted.
- Student sign-in on benjaminpacini.com is built but unused: BYU-Idaho IT declined it over FERPA. The Google project is kept in case IT approves later.
