# Catch the Politician: Engine and Content Plan

**Status (November 30, 2026): Paused exploratory design note.** The standalone prototype is preserved in the archived Econ PR #130 and its branch. It is not live textbook content and is not approved for deployment. No further implementation is planned in the current work round.

## Purpose

“Catch the Politician” is a possible Hot Text activity for helping students identify when a persuasive policy argument outruns the economic reasoning that supports it.

The activity should teach students to catch reasoning—not ideology. A policy goal can be legitimate, and a student can support or oppose a policy, without that preference determining whether a sentence contains an economic error.

## Current stopping point

We have taken this far enough for a useful first pilot:

- six composite speeches covering price controls, tax cuts, minimum wages, tariffs, housing supply, and public spending;
- exact-set multi-select sentence catching;
- commit-before-feedback, retry, navigation, progress, and diagnostic explanations;
- a single normally wrapping paragraph with inline, keyboard-accessible sentence controls;
- explicit nonpartisan framing: catch economic reasoning, not policy preferences or political identity.

This version is best understood as a strong **Tier 2 / Tier 2+ precursor**, not yet a finished Tier 3 assessment. It asks students to recognize reasoning traps, but it does not yet require them to classify the failure or repair the argument. The prototype is intentionally paused here so the next work session can begin from a stable, reviewable reference.

## Next iteration: Catch → Name → Repair

When this returns to active development, the recommended Tier 3 sequence is:

1. **Catch it:** select every sentence that deserves a catch.
2. **Name it:** classify each catch as a causal leap, hidden tradeoff/incidence, opportunity cost erased, conditional result treated as universal, possible mechanism treated as guaranteed, or evidence overstated.
3. **Repair it:** choose the strongest revision or qualification that preserves the legitimate policy case without making an unsupported claim.

A future Tier 3 bank should not be approved until it has realistic composite arguments, balanced policy directions, varied target locations and numbers, defensible non-target sentences, reviewed answer keys, and enough variants to test transfer rather than memorization.

## Reusable interaction engine

The prototype establishes a promising interaction pattern:

- Students read a complete composite speech.
- They select every sentence that deserves a catch.
- They commit their selections together rather than receiving constant interruption.
- Feedback identifies the reasoning problem and explains why it matters.
- Students can retry, move among speeches, and see progress.
- Sentence controls remain inline, keyboard-accessible, and screen-reader friendly.
- The activity has no timer, partisan answer key, or grade by default.

Potential reasoning catches include:

- a possible mechanism presented as guaranteed;
- a conditional result treated as universal;
- a policy goal confused with the policy’s actual effect;
- a visible benefit presented without who pays or who loses;
- an opportunity cost or relevant tradeoff erased;
- a small estimated effect treated as zero;
- an uncertain forecast treated as money or output already secured.

## Content backlog

The first exploratory set considers:

1. price controls;
2. tax cuts and revenue;
3. minimum-wage policy;
4. tariffs and trade;
5. housing supply;
6. public spending and growth.

These are topic slots, not finished instructional examples. Each speech needs substantive development and review before it belongs in the live textbook.

## Requirements for a future content set

Before merging examples, review each set for:

1. **A plausible argument.** The speech should begin with a recognizable concern, value, or defensible premise.
2. **A precise catch.** The target sentence should contain a specific reasoning failure, not merely a controversial position.
3. **Useful feedback.** Students should learn what was wrong and what a better economic question would be.
4. **Clear normative/empirical separation.** A value judgment should not be marked wrong merely because it is a value judgment.
5. **Economic accuracy.** Claims, mechanisms, qualifications, and examples need source and content review.
6. **Fairness and neutrality.** The activity should not depend on identifying a partisan side or treating one policy family as inherently suspect.
7. **Preview testing.** Check wrapping, sentence selection, feedback, keyboard operation, mobile layout, and screen-reader labels.

## Recommended sequence

1. Preserve the prototype as a design reference.
2. Develop and review one or two examples rather than trying to finish all six.
3. Separate the reusable engine from the reviewed example content.
4. Test the activity with students or instructors.
5. Expand the content set only if the interaction produces useful reasoning practice.

## Relationship to the prototype PR

Econ 150 PR #130 contains a working standalone prototype with six preliminary speeches. It should remain exploratory until the examples receive the development and review described here. This note records the engine and the future content plan without treating those preliminary examples as ready for publication.
