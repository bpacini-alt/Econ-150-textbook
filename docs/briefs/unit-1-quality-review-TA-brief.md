# Unit 1 Quality Review: TA Brief

**For:** Mackenzie (*The Science of Learning*, Chapters 1–7) and Tayleigh (*Principles of Microeconomics*, Chapters 1–8)
**From:** Benjamin
**Updated:** December 19, 2026

> **Update, December 24, 2026.** A lot changed this week, so read the live chapter before using any finding in this brief.
>
> - **Mackenzie:** Chapter 2 was revised and re-scored on December 22 (83.75, up from 71.25). Chapter 3 was rewritten on December 24 with five concepts, so its score and findings below are out of date. Chapters 1 and 4 are the best places to start. The Week 2 Canvas job is finished, so please don't run that brief.
> - **Tayleigh:** every Econ chapter moved to the new reader on December 24. The words didn't change, only the layout. The Week 5–7 Canvas work is finished too.
> - **Practice questions have their own project,** on the [TA board](https://github.com/bpacini-alt/practice-engines/blob/main/docs/ta-projects/README.md) in `practice-engines`. Don't rewrite them as part of this review.

---

## What you're doing

You're helping to get the first unit of each book to the best score it can reasonably reach. Each chapter gets scored on the book's 90-point chapter rubric. Your job is to find the fixes that would raise that score in ways students will actually notice, and to decide which of those fixes are worth making.

The work is split three ways:

1. **AI suggests.** Use Claude or ChatGPT to read a chapter against the rubric and propose fixes.
2. **You decide.** For each suggestion, accept it, change it, or reject it, and say why. You're the editor here. The AI is just a fast first reader.
3. **You build draft pull requests.** For the fixes you accept, you and the AI make the changes and open draft pull requests. Benjamin and Claude review them, adjust them, and merge them. **You never merge anything yourself.**

| TA | Book | Chapters | Repository |
|---|---|---|---|
| Mackenzie | *The Science of Learning* (EDCOR 310) | 1–7 (Chapter 8 if you have time) | `bpacini-alt/edcor-310-textbook` |
| Tayleigh | *Principles of Microeconomics* (Econ 150) | 1–8 | `bpacini-alt/Econ-150-textbook` |

Work one chapter at a time. Finish a chapter's recommendation list before you start its pull request, and before you move on to the next chapter.

---

## What "highest reasonable score" means

The aim is to get chapters to **4 (the top rating) on each dimension where a bounded fix can get them there**. It is not to chase every point.

A fix earns its place only when you can name what a student gains from it:

- they won't learn something false;
- a claim stops sounding more certain than the evidence allows;
- a confusing passage becomes clear;
- a section stops dragging or repeating itself.

Skip fixes that only polish a sentence you happen to prefer, or that move a number without helping a reader.

**Stopping rule.** Each chapter gets at most **five "fix now" items**. Everything else goes into "Next revision" or "Parking lot." When the only items left are style preferences, the chapter is done.

---

## The rubric

The full manual is [`docs/CHAPTER-QUALITY-PASS.md`](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/CHAPTER-QUALITY-PASS.md) in the Econ repository. Both books use it. Read it once before you start; it's short.

Rate each dimension from 1 to 4. Points for a dimension = rating ÷ 4 × that dimension's points.

| Dimension | Points | 1 | 2 | 3 | 4 |
|---|---:|---|---|---|---|
| Conceptual accuracy and nuance | 20 | Serious concern | Some concerns | Generally sound | Strong and well-calibrated |
| Evidence quality and calibration | 20 | Serious concern | Some concerns | Generally sound | Strong and well-calibrated |
| Student clarity and reading level | 15 | Frequently confusing | Uneven | Usually clear | Consistently clear |
| Structure and pacing | 15 | Needs reconstruction | Significant drag or gaps | Works with some roughness | Strong |
| Compelling human writing | 10 | Generic or difficult | Uneven | Mostly engaging | Distinctive and compelling |
| Chapter purpose and coherence | 5 | | | | |
| Accessibility and presentation | 5 | Serious barriers | Several problems | Mostly usable | Clean and reliable |

A chapter scoring **77–90** is ready for now. **63–76** is publishable with targeted fixes. **Below 63** needs substantial revision.

**Leave Accessibility alone.** Every chapter is stuck at 3 there because the "Also know" terms can't be opened with a keyboard. Benjamin and Claude are fixing that for the whole book at once. Score it, but don't propose that fix.

Scores already recorded live in the [shared quality tracker](https://github.com/bpacini-alt/Econ-150-textbook/blob/main/docs/TEXTBOOK-CHAPTER-QUALITY-TRACKER.md).

---

## What's in scope and what isn't

**In scope** (chapter prose and figures):

- factual errors, overstated or under-supported claims, and wrong or missing citations;
- confusing sentences, undefined terms, abstract claims with no example;
- repetition, drag, and sections that don't serve the chapter's main idea;
- AI-sounding cadence: reveal pairs ("Here's the thing:"), drumroll setups, strings of fragments, piled-up "It isn't X. It's Y." lines, and too many three-part lists;
- figures and captions that are wrong or don't match the prose (in Econ, especially graphs and numbers).

**Out of scope.** Note these if you spot a problem, but don't change them:

- **Practice questions.** They live in a separate repository (`practice-engines`). Put problems you find in the "Practice notes" section of your record.
- **Decisions Benjamin has already made:** which Key aphorisms, Key Thinker cards, Teaching Strategy boxes, and opening images a chapter gets, plus the reader format and dark opening.
- **Book-wide projects already planned:** in Econ, converting the old Retrieval Practice and misconception boxes. In both books, the keyboard fix above.
- **Shared files:** the audio player, search, reading times, front pages, anything in `feedback/`, and anything in `site/` (Learning) or `etb-live/assets/` (Econ).
- **Big moves.** New box types, cutting or rewriting a whole section, or moving content between chapters. You can *recommend* these, but mark them **"Needs Benjamin's call"** and don't build them.

---

## Step by step, for each chapter

### 1. Read it as a student first (about 30–45 minutes)

Read the live chapter before you open any AI tool, so your own judgment comes first.

- **Learning:** `https://learning.benjaminpacini.com/chapterN.html`
- **Econ:** `https://econ.benjaminpacini.com/ChapterN.html`

Jot down anything that confused you, bored you, or seemed too good to be true. Your gut reactions count. You read like the students do.

### 2. Run the AI pass

Paste the prompt below into Claude or ChatGPT along with the chapter text. Either attach the chapter's HTML file from the repository, or copy the page text. Ask for suggestions only; don't have it edit anything yet.

### 3. Check what the AI says

AI tools are good at spotting unclear sentences. They're bad at citations: they invent sources and misstate what studies found.

- **Any factual claim or citation the AI raises, open the actual source** (the DOI link, the publisher page, or the paper) and check it yourself. If you can't find it, mark the item "Not verified" and don't build it.
- If the AI says something in the chapter is wrong, confirm that before you believe it. The chapter is sometimes right and the AI wrong.
- Watch for suggestions that flatten Benjamin's voice. A distinctive line is not a problem just because it's distinctive.

### 4. Decide

For every suggestion, mark it **Accept**, **Modify**, or **Reject**, with one line explaining why. Then pick the five (or fewer) that matter most as "Fix now."

### 5. Record it

Add the chapter to your recommendation file (format below). Predict each dimension's rating after the fixes, and the new total.

### 6. Build the draft pull request

Make only the "Fix now" changes in one draft pull request per chapter, following the build steps for your book. Anything you write that students will read should be clear and simple. Flag every piece of brand-new wording in the PR description, so Benjamin can check it.

### 7. Hand it off

Post the PR link, your recommendation file link, and the Cloudflare preview link (the bot comments it on your PR a few minutes after you push). Then go on to the next chapter.

---

## The AI prompt

Copy this, fill in the chapter, and attach or paste the chapter text.

> You are helping a teaching assistant review a chapter of an open college textbook. Read the repository's `AGENTS.md` and the Chapter Quality Manual (`docs/CHAPTER-QUALITY-PASS.md` in the Econ-150-textbook repository) if you can access them.
>
> **Chapter:** [book] Chapter [N], "[title]".
>
> Do a publication pass using the manual's 90-point rubric:
>
> 1. Rate each of the seven dimensions from 1 to 4, with one or two sentences of evidence from the chapter for each rating.
> 2. List every problem you find that would raise a rating if fixed. For each one, give: where it is (section and the first few words of the passage); what's wrong; a proposed fix (exact new wording if it's a wording fix); which dimension it affects; how much effort it takes (quick / medium / big); and what a student gains.
> 3. For any claim you say is wrong or overstated, name the specific source that shows it, with a link or DOI. If you're not sure, say so plainly. Do not invent citations.
> 4. Mark anything that cuts or moves a whole section, or adds a new kind of box, as "Needs Benjamin's call."
> 5. Do not propose changes to practice questions, aphorism cards, Key Thinker cards, Teaching Strategy boxes, or opening images. Note practice problems separately.
> 6. Keep the author's voice. Flag AI-sounding cadence (reveal pairs, drumroll setups, fragment strings, repeated "It isn't X. It's Y." lines) only where it piles up.
>
> Don't edit the chapter yet. Give me the list, sorted from biggest student payoff to smallest.

[Learning only] Add: *"Pay extra attention to the difference between a theory and a guaranteed prescription, research design and the limits of inference, overstated famous findings, and the line between scientific evidence and personal or religious judgment."*

[Econ only] Add: *"Pay extra attention to assumptions and boundary conditions, whether graphs match the prose, calculations and units, positive versus normative claims, and current laws, prices, and institutional facts."*

---

## Recommendation file format

Keep one file per book, with a section per chapter:

- **Mackenzie:** `docs/quality-reviews/learning-unit-1.md` in `edcor-310-textbook`
- **Tayleigh:** `docs/quality-reviews/econ-unit-1.md` in `Econ-150-textbook`

Open it as its own pull request (records only) and update it as you finish each chapter.

```markdown
## Chapter N: Title

**Reviewed by:** [name], with [Claude / ChatGPT], [date]
**Starting score:** [from the tracker, or your own if none] → **Predicted after fixes:** [total]

| Dimension | Now | After |
|---|---|---|
| Accuracy (20) | 3 | 4 |
| Evidence (20) | … | … |
| Clarity (15) | … | … |
| Structure (15) | … | … |
| Writing (10) | … | … |
| Purpose (5) | … | … |
| Accessibility (5) | 3 | 3 |

### Fix now (5 max)

| # | Where | Problem | Fix | Dimension | Effort | Student gain | Source checked? | Decision |
|---|---|---|---|---|---|---|---|---|
| 1 | Concept 2, "Freud's psychodynamic…" | … | … | Accuracy | Quick | … | Yes: [link] | Accept |

### Next revision
- …

### Needs Benjamin's call
- …

### Rejected AI suggestions (and why)
- …

### Practice notes (for the practice-engines repo)
- …

**Draft PR:** [link] · **Preview:** [link]
```

---

## Building the pull requests

The full rules are in each repository's `AGENTS.md`. Here's the short version.

**Both books**

1. Start from the newest `main`. Check open pull requests so you don't duplicate someone else's work.
2. Make a branch named like `quality/learning-ch03` or `quality/econ-ch05`.
3. Open a **draft** pull request titled `Quality fixes: Learning Ch 3 (TA review)` and link it to your recommendation file.
4. Before you ask for review, open the PR's **Files changed** tab and make sure it touches only the files you meant to change.
5. **Never merge, close, or delete anything.** Ask Benjamin before deleting files or branches.

**Learning (Mackenzie)**

- Edit only `etb-live/chapterN.html`. Never edit `site/` by hand.
- Then run, from the repository folder:
  - `python3 build/build_site.py`
  - `python3 build/reading_time.py --check`
  - `python3 build/search_index.py --check`
  - `python3 build/title_case_headings.py --check`
- Commit the regenerated `site/` files in the same pull request.

**Econ (Tayleigh)**

- Edit only the chapter's own HTML in `etb-live/ChapterN.html`, **between** the `ETB PAGE HEADER` and `ETB PAGE FOOTER` markers.
- Then run:
  - `python3 build/build_front.py`
  - `python3 build/reading_time.py --check`
  - `python3 build/search_index.py --check`
  - `python3 build/title_case_headings.py --check`

**HTML tip:** put spaces *inside* formatting tags (`word<i> italic </i>word`, not `word <i>italic</i> word`). Online editors sometimes strip spaces outside tags.

If any of this is unfamiliar, let the AI walk you through it step by step. It's fine to ask Claude or ChatGPT, "I'm editing this repository; what do I run next?"

---

## Part A: Mackenzie, *The Science of Learning*, Chapters 1–7

Chapters 1–4 already have Claude's scores, so start there. Check whether these findings hold up, accept or reject them, and look for anything they missed. Benjamin and Claude may knock out some of the quick ones before you reach them, so check the live chapter first. If a fix is already live, mark it "Done."

**Chapter 1, The Purpose of Education: 88.75, ready for now.**
- Remaining: one 38-word sentence ("The telos of education is that transformation…").
- Later items: the muscle micro-tear simplification; check the Pygmalion video's "23,000+ students" note; review the Gospel Lens box.
- Mostly a confirm-and-polish chapter. Don't spend long here.

**Chapter 2, Cognitive Biases: 71.25, the biggest opportunity in your set.**
- The "Before the Week 1 Quiz" preview is meant to stay in the chapter (the practice points to it), but it reads like quiz notes:
  - it says "System I and II" where the rest of the chapter says System 1 and 2;
  - it switches to "pupils";
  - it has a tangled sentence about scaffolding and Bloom's taxonomy.
- Recommend a plain-language rewrite of the preview, set off as a clearly labeled box.
- Check the "about 70 percent" Beucler & De Neys figure against the published paper. Right now it comes through a Substack summary.
- About five sentences run 35+ words. "The solution isn't a weaker elephant. It's a better-trained one." is said twice.

**Chapter 3, An Introduction to Empiricism: 80.**
- Two history sentences in Concept 2 are off. Behaviorism's revolt (Watson, 1913) was mainly against introspection, not Freud. Neuroscience didn't "grow out of" cognitive psychology.
- Two new sentences (in the Fair Test box and the blind-grading note) run over 40 words and should be split.
- Structure: recommend trimming either the "For teachers" rows in the three-experiments tabs or the six-approaches table that repeats the prose. That's a "Needs Benjamin's call" item.

**Chapter 4, Evidence-Based Practice: 76.25.**
- The synthesis ends with "The bomb works. The question is whether you're willing to use it." That flips Chapter 3's point that whether to use the bomb was a question evidence can't settle.
- The balanced-literacy claim cites one review; it should be narrowed or better supported.
- The neuromyth box has an unexplained "Additional common myths beyond the brain" list with its own sources, plus a stray line under it.
- One 51-word sentence.

**Chapters 5–7: not yet scored.** These are full fresh passes.
- **Chapter 5, Statistical Significance.** The new Leader's Call is practice, so it's out of scope.
- **Chapter 6, Practical Significance.** It has several interactive pieces. Check that each one matches the prose and works on a phone.
- **Chapter 7, Mental Health.** It had an evidence audit earlier this fall, so focus on clarity and structure. Handle the topic carefully: changes to how the chapter talks about mental health conditions should be marked "Needs Benjamin's call."

**Chapter 8 (if you have time):** Positive Psychology. Unit 1 runs through Chapter 8, so it completes the unit.

---

## Part B: Tayleigh, *Principles of Microeconomics*, Chapters 1–8

None of these chapters has been scored yet, so each one is a fresh pass. Chapter 0 (Algebra Review) isn't included.

**Things to know before you start**

- **Already settled, so leave them alone:**
  - the new Key aphorism cards in Chapter 1 (Sowell) and Chapter 8 (three cards), added December 19;
  - Chapter 2's aphorism, which Benjamin is still choosing;
  - the opening images, which are approved in every chapter.
- **Planned separately:** every chapter still has the old Retrieval Practice boxes and old misconception boxes. Converting them is a separate project, so don't rate a chapter down for them or propose that fix.
- **Your extra checks for Econ:**
  - Do the graphs match the prose? Check labels, curves, and which way they shift.
  - Do the numbers in examples and tables add up?
  - Is a value judgment ("should") presented as an economic finding?
  - Are laws, prices, and programs current?
  - Benjamin's labels are deliberate: "MR = D = AR = P" for a competitive firm's price line, and "flare" for profit that draws in new firms. Don't "correct" them.
- **Graph or calculation problems are worth a lot.** A wrong graph is a publication blocker, so list those first.
- **Interactive widgets:** try each one on your phone as well as a laptop.

**Suggested order:** Chapters 1–4 first, since they're the foundation students build on, then 5–8. After Chapter 2, stop and check in with Benjamin about how the first two went, before you do the other six.

---

## When a chapter is done

- [ ] Read it as a student before running AI.
- [ ] Ran the AI pass and checked every factual claim and citation it raised.
- [ ] Marked every suggestion Accept, Modify, or Reject, with a reason.
- [ ] Five or fewer "Fix now" items, each with a student benefit named.
- [ ] Recommendation file updated, with predicted scores.
- [ ] Draft PR opened. Build and checks ran. Files changed checked. New wording flagged.
- [ ] Preview link posted.

## Questions

If you're stuck on a judgment call, mark it "Needs Benjamin's call" and keep going. Don't let one decision hold up the rest of the chapter. For repository trouble, ask the AI first, then Benjamin.
