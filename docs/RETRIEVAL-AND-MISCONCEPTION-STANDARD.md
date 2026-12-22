# Retrieval practice and misconception cards: the standard for both books

**Decided by Benjamin on December 5, 2026; misconception callouts revised December 10, 2026.** This standard replaces the November 9 draft ("Standard retrieval practice") in both priorities lists. It applies to Econ 150 and The Science of Learning (EDCOR 310).

**Chapter status:** the [master chapter tracker](TEXTBOOK-CHAPTER-QUALITY-TRACKER.md#retrieval-boxes-and-misconception-cards) records which chapters have been converted.

## How we roll it out

- **Only as chapters are revised.** Don't sweep either book. Convert a chapter when it's next being reviewed and improved, and record it in the master tracker.
- **First chapter: Learning Chapter 1**, inside the Learning Chapter 1–2 work already under way (practice-engines PRs #149 and #171, textbook PR #249).
- **Book-wide later.** Once the approach has worked in a few chapters and Benjamin is happy with it, decide whether to convert the rest of both books.

## Decision 1: fold the Retrieval Practice boxes into the chapter practice

The end-of-concept Retrieval Practice boxes come off the page. Their job moves into each concept's practice panel. This cuts clutter, and Tier 1 practice is already retrieval: students pull an idea from memory and get feedback.

**The condition.** A chapter's boxes come out only when its practice does deliberate retrieval in Tier 1. Matching games and recognition aren't enough on their own. Every concept's Tier 1 should include at least one round where students have to come up with the answer before they see it. The engine doesn't fully do this yet (see "Still to develop" below). Until a chapter's practice meets the condition, its boxes stay.

**When converting a chapter:**

1. Harvest the box prompts worth keeping into the bank, word for word or as parallels.
2. Learning's longer scenario prompts become Tier 2–3 application items. They're good higher-order practice, so they shouldn't be lost.
3. Put the "explain it in your own words" step into Tier 1 in whatever form the engine supports by then.
4. Remove the boxes from the page in the same textbook pull request that embeds the practice. Never leave a chapter with neither.
5. Check that the readiness check's spiral review covers the earlier ideas the chapter depends on. This replaces the "look back" prompts we had considered for the boxes.

### Still to develop: students producing answers

Benjamin liked the research on explaining in your own words and wants it in the practice. Options to build and test in the engine:

- **Think first, then choose.** The prompt appears alone; students form an answer, then reveal the choices. This is close to the hybrid format Park (2005) tested.
- **Short typed recall** for a single term or number, with accepted spellings and aliases.
- **Explain, then check.** Students type a short explanation, then check it against 2–3 key points. This matters because students overrate their own answers when they compare them with a full paragraph, and key-point checklists reduce that.

Anything typed stays in the student's browser. The engine's data rules record no free text ([INTERACTION-DATA.md](https://github.com/bpacini-alt/practice-engines/blob/main/docs/INTERACTION-DATA.md)).

## Decision 2: misconception callouts (Misconception / Fact / Rule of thumb)

**Decided December 5, 2026; revised December 10, 2026.** The December 10 revision makes three changes: the prose does the refuting, the callout shrinks to three lines and opens with the mistake, and the practice takes the mistake through three tiers. See the [prototype](https://claude.ai/artifact/3SNKbBusZP6dzTwxuyZQeW) (Learning 1, Concept 4 and Econ 1, Scarcity).

The old misconception boxes show the wrong idea in red and hide the correction behind a click, so a student who skims sees only the myth. They are replaced by three pieces that work together.

### 1. The prose names and refutes the mistake

The chapter text does the explaining that the old box's hidden half used to do. In a short paragraph beside the idea it concerns: the belief many people hold, in the words students use; why it feels right; where it breaks; and the correct idea. This is the refutation-text form, and it is where most of the conceptual change happens.

### 2. The slim callout marks it

- **Misconception** (red, left on a computer, top on a phone). The myth in the words students actually use, stated once. The label sits above it, so students are warned before they read it.
- **Fact** (blue, beside the mistake). One sentence with some punch. It's the line we most want students to keep, so it gets heavier type than the mistake.
- **Rule of thumb** (full width, last). Something students can do with the fact the next time they meet a question. Where possible, tie it to an earlier chapter's rule so the callout also works as review. Ending on it means the last thing a student reads is correct.
- **Practice this** (a link at the end of the rule of thumb line). It opens the concept's practice at the rounds built on this mistake.

The callout is always open, with no accordion. Aim for about 30–40 words. The longer "Why it's wrong" explanation no longer goes in the box; it goes in the prose.

**Why mistake first.** The Debunking Handbook recommends leading with the fact, but when the orders were tested head to head, the format made little difference as long as the correction was complete, and the one difference found favored myth-first after a delay ([Swire-Thompson et al., 2021](https://doi.org/10.1186/s41235-021-00346-6)). Refutation texts in education normally lead with the misconception, and the knowledge-revision research explains why: the old idea has to be active in working memory when the correction arrives ([Kendeou, 2024](https://link.springer.com/article/10.1007/s10648-024-09885-y); [Will et al., 2019](https://vlachlab.education.wisc.edu/wp-content/uploads/2019/04/WillEtAl2019.pdf)). Starting with the student's own words activates it. Benjamin's instinct was the same: the mistake is what students are used to hearing, so it is what they grab first. The handbook's concern, a skimmer who sees only the myth, is handled by the label coming first, the heavier fact, and the rule of thumb closing the callout.

### 3. The practice takes the mistake through three tiers

- **Tier 1: spot it.** The core format is **tap the mistake**, built in the engine as **Blunder or Fact?** (`type: "blunder"`, practice-engines #177, December 14, 2026): three rounds of find the blunder (then fix it), find the fact, then both at once with a changing cue. The tap-the-mistake description: a sentence or short statement holds the mistake next to parts that are fine; students tap the part that's wrong, then pick the fix. Tapping a fine part says "That part is fine. Keep looking." Every round puts the mistake beside correct ideas, so students practice the contrast rather than rehearsing the myth on its own. This is the `fixit` format in the [retrieval-formats preview](https://github.com/bpacini-alt/practice-engines/pull/166), where it is already built as a Tier 1 activity. A second Tier 1 option that runs on the current engine today: a sort with the mistake and correct statements mixed together. Spotting is recognition, so the concept's Tier 1 still needs its retrieval round where students produce an answer (Decision 1; typed recall and think-first in the same preview).
- **Tier 2: fix it in a case.** Students correct the mistake where it shows up in practice, not in a definition: choose or write the fix that repairs a flawed teaching plan, policy claim, or explanation. Example from the prototype: a teacher plans to give a struggling reader "the summary sheet instead of the analysis task"; students choose the fix that keeps the goal and changes the support. Feedback on each wrong fix names the error (for example, "keeps the goal but drops the support").
- **Tier 3: catch it unlabeled.** Hide the mistake inside a realistic case (a teacher's plan, a policy claim, a news story) where nothing labels it, and see whether students notice it. Outside the book, a misconception never arrives with a red label.

The rest of the bank keeps catching smaller mistakes through wrong-answer feedback, using the chapter's misconception tags (for example, `M01-01`). Only the big ones get a callout.

**Dependency (resolved December 14, 2026).** Blunder or Fact? is in the engine (practice-engines #177). Typed recall and think-first, which meet the Tier 1 retrieval rule, have been in the engine since December 12 (#176).

### Rules for writing them

- At most one callout per concept, and only where students really hold the misconception.
- Use the labels exactly: **Misconception**, **Fact**, **Rule of thumb**. (Changed from "Common mistake" on December 10, 2026: these are beliefs that feel right, not careless slips, and Learning students need the professional term. The fun goes in the practice game, **Blunder or Fact?**)
- The fact and the rule of thumb must be accurate on their own. A student who reads only those two lines should leave with the right idea.
- The prose refutation comes before the callout, beside the idea it concerns.
- Contested questions (for example, Econ 20's "obviously single-payer or obviously the free market," or Learning 16's growth mindset) need care. The fact can be "the evidence doesn't settle this." Some may not belong in a callout at all; decide when revising the chapter.
- Every callout has at least the Tier 1 (tap the mistake) and Tier 2 practice described above, with feedback that explains the error. Practice-engines PR #134 (misconception clarifiers) is related.

### Styling

Build one shared stylesheet with the first pilot, the same way the aphorism boxes work: identical copies in both repositories, changed in matching pull requests, and no per-chapter styles. The build should link it from every page. The Listen button reads the callout in full.

### Examples

These show the approved form. Final wording is settled when each chapter is revised. Since December 10, the callout shows Misconception, Fact, and Rule of thumb; the "Prose" line is material for the refuting paragraph in the chapter text, not part of the callout.

**Econ 3: demand vs. quantity demanded**
- **Misconception:** "When the price drops and people buy more, demand went up."
- **Fact:** A price change can't shift its own demand curve. It only slides buyers along it.
- **Prose:** It feels like demand rose, because people are buying more. But "demand rose" means buyers want more at every price, for some reason other than price, like higher incomes. A lower price just moves buyers to a new point on the same curve.
- **Rule of thumb:** Own price changed? Move along the curve. Anything else changed? Shift it.

**Econ 8: who pays a tariff**
- **Misconception:** "Tariffs make other countries pay."
- **Fact:** An American tariff is mostly paid by Americans.
- **Prose:** American importers pay the tax, not foreign governments. Foreign sellers can often sell somewhere else, so they don't have to cut their prices much. American buyers have fewer options, so the cost lands on them. A tariff can still hurt foreign producers by shrinking their sales here, but that isn't the same as paying it.
- **Rule of thumb:** To find who really pays a tax, ask which side has a harder time getting away from it. (This is Chapter 7's incidence rule.)
- *Before publishing:* the current box cites evidence from the 2018–19 and 2025 tariffs. Check the 2025 claim before it's used anywhere.

**Learning 3: correlation**
- **Misconception:** "These two things are strongly correlated, so one must cause the other."
- **Fact:** Two things moving together doesn't tell you which one is driving.
- **Prose:** A correlation fits three stories. X could cause Y. Y could cause X: stronger students may get placed in smaller classes. Or something else could drive both: wealthier districts can afford smaller classes and also tend to have higher scores. The numbers look the same in all three.
- **Rule of thumb:** Before you say X causes Y, ask two questions. Could Y cause X? Could something else cause both?

**Learning 11: correcting misconceptions**
- **Misconception:** "If a student has a misconception, just show them the correct information and it will replace the wrong one."
- **Fact:** A wrong idea doesn't leave just because the right one shows up.
- **Prose:** Both ideas can sit in memory side by side, and the old one often wins because it's familiar. Learning styles prove the point with teachers themselves: many have heard the research and still believe it.
- **Rule of thumb:** Show students where the old idea breaks, then have them practice using the new one.

## Discussed but not decided

These came up on December 5 and are still open. Don't build them without a decision.

- **Credit for practice.** Students tend to skip optional practice. One idea: Top Hat pre-class quizzes draw a few items from the chapter's Tier 1 practice, word for word or as parallels.
- **"What you'll need" warm-up** at the start of each chapter, and **carry-forward lists** of the ideas later chapters depend on.
- **Audio.** The player's try-first-then-answer item (in both priorities lists) was written for Retrieval Practice boxes. As boxes come out, it applies to Quick Checks, and the player should read misconception cards in full.

## Research behind the decisions

- Retrieval works with real textbook chapters, and questions after sections and at the end of the chapter both help; doing both helped most ([Uner & Roediger, 2018](https://doi.org/10.1016/j.jarmac.2017.09.002)).
- Practice should match the kind of thinking the test asks for. Fact-only quizzes didn't improve higher-order test performance; higher-order and mixed quizzes did ([Agarwal, 2019](https://remix.berklee.edu/faculty-works/11)). In middle-school science, application quizzes raised both definition and application exam scores ([McDaniel et al., 2013](https://profiles.wustl.edu/en/publications/quizzing-in-middle-school-science-successful-transfer-performance/)).
- Classroom quizzing has a medium average effect (g ≈ 0.5), larger with matched format and material and with corrective feedback ([Yang et al., 2021](https://www.pubmed.gov/33683913/)).
- Writing an answer beats recalling it silently, especially for definitions ([Tauber et al., 2018](https://profiles.wustl.edu/en/publications/does-covert-retrieval-benefit-learning-of-key-term-definitions/); [Rivers, Northern, & Tauber, 2025](https://link.springer.com/article/10.1007/s10648-025-10040-4)).
- Students overrate their own recalled definitions; checking against key points reduces that ([Dunlosky, Hartwig, Rawson, & Lipko, 2011](https://www.bohrium.com/paper-details/improving-college-students-evaluation-of-text-learning-using-idea-unit-standards/811757475983261697-5727)).
- In classrooms, multiple-choice and short-answer quizzing often perform about equally ([Cambridge Handbook of Cognition and Education, ch. 19](https://www.cambridge.org/core/books/cambridge-handbook-of-cognition-and-education/multiplechoice-and-shortanswer-quizzing-on-equal-footing-in-the-classroom/21FC37C4A8E0EAEDAFF233EA684D8FE2)). A try-first hybrid did a little better than plain multiple choice ([Learning Scientists summary of Park, 2005](https://learningscientists.org/learning-scientists-podcast/2017/9/20/episode-3-bite-size-research-on-retrieval-practice-formats)).
- Students learn far more per activity done than per page read ([Koedinger et al., 2015](https://www.doi.org/10.1145/2724660.2724681)), but on their own they mostly reread ([Karpicke, Butler, & Roediger, 2009](https://pubmed.ncbi.nlm.nih.gov/19358016/)). When embedded questions count for points, most students try before revealing the answer ([Yuen et al., 2016](https://www.zybooks.com/?p=10321)).
- Refutation texts help (g = 0.41 across 44 comparisons) ([Schroeder & Kucera, 2022](https://link.springer.com/article/10.1007/s10648-021-09656-z)).
- Debunking order: fact, warn about the myth, explain the fallacy, fact again ([The Debunking Handbook 2020](https://sciencelearning.umd.edu/files/2020/10/DebunkingHandbook2020.pdf)).
- When correction orders were tested directly, format mattered little as long as the correction was complete; the one difference found favored myth-first after a delay ([Swire-Thompson et al., 2021](https://doi.org/10.1186/s41235-021-00346-6)). This is why the callout leads with the mistake (December 10, 2026).
- Knowledge revision needs the misconception and the correction active together in working memory (Kendeou & O'Brien's knowledge revision framework; see [Kendeou, 2024](https://link.springer.com/article/10.1007/s10648-024-09885-y)).
