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

The design is decided: see "End-of-chapter quizzing and the finish line" in either book's `PROJECT-PRIORITIES.md`. Not started. Build it before Week 1 in every chapter on the new reader (Learning 1–8 and Econ 0–1 as of December 19, 2026).

**Set these rules first:**

- [x] **Test-out bar:** decided December 20. Testing out happens in Canvas: 10 of 10 on the first attempt of the weekly quiz finishes that week's book homework. Nothing to build in the book.
- [ ] **Paninis per attempt:** how many an attempt earns. They're energy points for attempting only.

**Then build:**

- [ ] **Level-up sets:** four fresh questions on one concept, mixing tiers. 4 of 4 makes the concept Proficient; 3 of 4 makes it Familiar. Free practice stays open but doesn't move the circle.
- [ ] **Check bank depth:** each concept needs enough items for several fresh sets. Chapter 1 has plenty; list the chapters that are thin.
- [ ] **End-of-chapter quiz:** the route to Mastered only (getting a concept's questions right moves it from Proficient to Mastered). Include some spiral review. Tell students plainly that the practice can be gamed.
- [ ] **Canvas test-out, with the TAs:** decide how a first-attempt 10 of 10 on the weekly quiz is recorded (for example, the TA marks that week's progress-file assignment complete or excused), check that the quiz opens before the homework is due, and say it in the student directions and the syllabus.
- [ ] **Last quiz question:** a version of "Do you actually get this?" It earns credit either way, and "Not yet" sends the student back to practice.
- [ ] **Lock finished:** a missed quiz question can lower a circle, but finished and its check mark stay.
- [ ] **Legendary look:** gold fill and a small trophy. The requirement is still undecided, so this can wait or go in as a placeholder.
- [ ] **Paninis:** switch from per-tier rewards for correct answers to rewards for attempting.
- [ ] **Rewrite How the Homework Works** in `reader/reader.js` to match, and check that My Data's export still reads the new levels.

## Quick wins

- [ ] **Update the privacy policy** (benjaminpacini.com/privacy/, in the `benjaminpacini-site` repository) for My Data: students keep their own progress in their browser, export it as a file, and turn it in through Canvas; Benjamin and the TAs check uploaded files at benjaminpacini.com/check/, in the browser, without storing them. Keep or trim the sign-in sections depending on whether sign-in stays parked.

## Known limits to keep in mind

- Only chapters on the new reader record answers in the practice log (Learning 1–8 and Econ 0–1 as of December 19, 2026). Other chapters' progress still exports, but without the log, so week-to-week checks see less of it. Each chapter joins as it's converted.
- Student sign-in on benjaminpacini.com is built but unused: BYU-Idaho IT declined it over FERPA. The Google project is kept in case IT approves later.
