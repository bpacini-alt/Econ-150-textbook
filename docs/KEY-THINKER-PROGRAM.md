# Key Thinker program (both books)

Started December 12, 2026. This is the cross-book plan for the **Key Thinker** cards: the potential thinkers for every chapter, which picks are decided, which portraits exist, and how new portraits come in. The card design is the prototype in [`textbook-box-previews/key-thinker-box.html`](textbook-box-previews/key-thinker-box.html), logged in the [box master tracker](TEXTBOOK-BOX-TYPES-TRACKER.md).

## Rules

- **A card is earned, never assigned (Benjamin, December 15, 2026).** There's no target of one per chapter. A chapter gets a card only when it truly earns one under the rule below; "No card" is a finished state, and a card can still be added later if a chapter comes to earn one.
- **Essentials only (Benjamin, December 12, 2026).** A thinker gets a card only if both are true: they are big in the field itself (educational psychology, or economics), and the chapter teaches their idea. Someone known mainly for one memorable study or finding stays in the chapter's text without a card. Many chapters will have no card, and that's fine.
- **A deliberate pair is allowed** when a chapter sets two voices against each other (Econ 19: Pigou and Coase). Pairs are the exception.
- **One card per person per book**, in the chapter that leans on them most. Later chapters link back.
- **One exception, the bookend:** Adam Smith gets two Econ cards. The first opens Part I ("Before We Begin," beside Read's pencil) with *The Wealth of Nations*: the division of labor and the invisible hand. The second closes the book in Chapter 26 with *The Theory of Moral Sentiments*: the same face, showing that his case for markets rested on sympathy and conscience. No one else gets a bookend.
- The card counts as one of the chapter's three to five callouts and follows the box master's spacing rules.
- **Econ placement:** pro-market voices go in the first half (Units I–II, Chapters 1–14). Market-critical voices go in the second half (Units III–IV, Chapters 15–26). A pro-market voice appears in the second half only as half of a pair, where the chapter itself stages the debate. Across the book, keep the two sides roughly even.
- **Who counts:** a who's who of the greats, not a tour of today's names. A living thinker earns a card only when the chapter is built on their work (Dweck, Sweller).
- Every portrait carries a small credit line. AI-generated portraits say "Portrait: AI-generated sketch."

## How picks get decided

The tables below are the essentials list. Open items are marked **Open**. An asterisk (\*) means the person isn't named in the chapter yet, so their card needs a short passage first. Names that were considered and cut are listed under each table, so they don't get re-proposed without a reason.

## How portraits come in

ChatGPT (or anyone helping) makes the images. Claude turns them into the cards.

The portraits are made in Benjamin's ChatGPT conversation, https://chatgpt.com/c/6b1d9e10-5078-83e8-9b04-31fab6916ca8, which opens only in his account. The working list and submit steps are in [`thinker/PORTRAIT-QUEUE.md`](../thinker/PORTRAIT-QUEUE.md).

1. **Make one portrait per person**, one image per file. Separate files are easier than sheets, which have to be cut apart.
2. **Keep the style the same for everyone.** Use the same prompt for every image. Benjamin's first six (Friedman, Sowell, Bastiat, Akerlof, Stiglitz, Acemoglu) set the look: a graphite pencil portrait, head and shoulders, fine cross-hatching, warm off-white paper, no color, no text, no border, face centered. Every batch from December 15, 2026 on uses this prompt (fill in the name and dates):

    Draw a portrait of [NAME] ([DATES]), as he/she looked in his/her best-known photographs.

    Style (keep exactly the same for every portrait in this set):
    - Graphite pencil drawing on warm off-white paper, like a fine-art book illustration
    - Head and shoulders, face centered, looking toward the viewer, a slight natural expression
    - Fine cross-hatching for shading; soft, realistic likeness; no caricature
    - Black and gray pencil only: no color
    - The drawing fades softly into the paper at the shoulders: no frame, no border, no background scene
    - Square image, at least 1024 × 1024 px
    - Below the portrait, with clear space between, the person's name in a plain serif font

The name under the portrait identifies the file; Claude crops it off.
3. **Name each file by its slug** (last name, lowercase: `skinner.png`; `deci-ryan` style for a joint card) and save it as PNG, at least 1024 px on the short side.
4. **Put the files in `thinker/photos/`** in the Econ 150 repository, for both books for now, on a branch with a pull request titled `Key Thinker portraits: <names>`. Don't push to `main`.
5. **Add one entry per image to `thinker/photo-credits.json`**, following the existing entries. For AI images, the credit is "Portrait: AI-generated sketch."
6. **Benjamin checks each face** against a real photo before it goes in. AI likenesses drift.
7. **Claude runs** `python3 thinker/sketch_portrait.py <slugs> --sketched`, which crops, tints, and circles each image so the set matches. Then Claude builds the cards.

Only ask for portraits of **decided** picks (see the list at the end), so no one draws people who don't make the cut.

When the cards move into the books, the converter becomes a shared tool with identical copies in both repositories, like `aphorism/`. Then Learning portraits move to the EDCOR 310 repository.

## Learning (EDCOR 310) — essentials

| Ch | Chapter | Card | Status |
|---|---|---|---|
| 1 | The Purpose of Education | Benjamin Bloom | Decided; Built and live December 15, 2026 ([Learning #316](https://github.com/bpacini-alt/edcor-310-textbook/pull/316)). |
| 2 | Cognitive Biases | Daniel Kahneman | Decided; Built and live December 15, 2026 ([Learning #316](https://github.com/bpacini-alt/edcor-310-textbook/pull/316)). |
| 4 | Evidence-Based Practice | John Hattie | Decided (Benjamin, December 15: not flawless as a researcher, but probably the person most responsible for bringing evidence-based practice to schools; the card presents his case fairly and points to the chapter's critique of the effect-size averaging, rather than knocking him down). Chapter 6 links back. Built and live December 15, 2026 ([Learning #316](https://github.com/bpacini-alt/edcor-310-textbook/pull/316)). His card keeps a visible **The catch** line. |
| 8 | Positive Psychology | Martin Seligman | Decided; Built and live December 15, 2026 ([Learning #316](https://github.com/bpacini-alt/edcor-310-textbook/pull/316)). |
| 9 | Parenting | Diana Baumrind | Decided (Benjamin, December 15, 2026); the chapter already names her (parenting styles). Bowlby considered. |
| 10 | Child Development | Jean Piaget | Decided; Built and live December 16, 2026 ([Learning #319](https://github.com/bpacini-alt/edcor-310-textbook/pull/319)). |
| 11 | Constructivism | Jerome Bruner | Decided; Built and live December 16, 2026 ([Learning #319](https://github.com/bpacini-alt/edcor-310-textbook/pull/319)). |
| 12 | Social Learning Theory | Albert Bandura and Lev Vygotsky, a pair | Decided; Built and live December 16, 2026 ([Learning #319](https://github.com/bpacini-alt/edcor-310-textbook/pull/319)). |
| 13 | Adolescent Development and Moral Foundations | Jonathan Haidt and Lawrence Kohlberg, a pair | Decided; Built and live December 16, 2026 ([Learning #319](https://github.com/bpacini-alt/edcor-310-textbook/pull/319)). |
| 14 | Identity and Identity Formation | Erik Erikson | Decided; Built and live December 16, 2026 ([Learning #319](https://github.com/bpacini-alt/edcor-310-textbook/pull/319)). |
| 16 | Agency and Self-Belief | Carol Dweck | Decided; Built and live December 16, 2026 ([Learning #319](https://github.com/bpacini-alt/edcor-310-textbook/pull/319)). Her card sits just after the growth-mindset misconception box and keeps a visible **The catch** line. |
| 19 | Extrinsic Motivation & Behaviorism | B. F. Skinner | Decided |
| 20 | Intrinsic Motivation | Abraham Maslow | Decided |
| 21 | How the Brain Learns, Part I | John Sweller | Decided |

No card: Chapters 3, 5, 6, 7, 15, 17, 18, 22, 23, 24, 25, 26.

**Bench** (add only with a reason): William James, John Dewey.

**Considered and cut:** Thorndike (Ch 4; Benjamin, December 15: the chapter never names him, so a card would need a passage written just to hold it; Hattie got the chapter instead), Milgram, Popper, Freud, Fisher, Cohen, Beck, Bjork, Ebbinghaus, Flynn, Binet, Gardner (Benjamin: the card would only serve to knock him down), Semmelweis (Ch 25's spine, but not a figure in the field; he stays in the text), Chetty, Allport, Asch, Sherif, Lewin, Festinger, Harlow, Tversky, Bronfenbrenner, Deci and Ryan.

## Econ 150 — essentials

Placement rule: pro-market voices in the first half (Chapters 1–14), market-critical voices in the second half (15–26); a pro-market voice in the second half only as half of a pair. Lean is the draft spot on the map; Benjamin signs off on every placement.

| Ch | Chapter | Card | Lean | Status |
|---|---|---|---|---|
| Part I opener | Before We Begin | Adam Smith (*Wealth of Nations*), first bookend | Pro | Decided |
| 1 | Thinking Like an Economist | Thomas Sowell | Pro | Decided |
| 2 | Consumer Choice | Jeremy Bentham\* (utility: measuring well-being in units and choosing the most) | No side | Decided (Benjamin, December 15, 2026); needs a short passage where utils first appear. The card can note that Bentham's utility could be measured and added, while modern economics only ranks choices; utils are a classroom stand-in for his version. |
| 3 | Supply and Demand I | Friedrich Hayek | Pro | Decided |
| 4 | Supply and Demand II | Ludwig von Mises\* (price controls breed more controls) | Pro | Decided (Benjamin, December 15, 2026); needs a short passage |
| 5 | Trade, Specialization, and Efficiency | David Ricardo | Pro | Decided |
| 6 | Welfare Analysis | Vilfredo Pareto | Pro (draft) | Decided |
| 8 | Gains from Trade | Frédéric Bastiat | Pro | Decided |
| 11 | Firm Model III | Alfred Marshall\* | Center | Decided; needs a short passage |
| 13 | Labor Markets and Discrimination | Gary Becker | Pro | Decided |
| 14 | Free Market Prescription for Poverty | Milton Friedman | Pro | Decided; card built |
| 15 | Elasticity | Thorstein Veblen | Critical | Decided |
| 16 | Institutions | Daron Acemoglu | Center | Decided (Benjamin's exception to the greats rule) |
| 17 | Externalities | John Stuart Mill\* (the harm principle) | Center | Decided (Benjamin, December 15, 2026); needs a short passage. His card can name Bentham as his teacher. |
| 18 | Tragedy of the Commons | Elinor Ostrom | Center | Decided |
| 19 | Taxes, Subsidies, and Incentives | A. C. Pigou and Ronald Coase, a pair | Critical / Pro | Decided; cards built |
| 20 | Economics of Healthcare | Kenneth Arrow and George Akerlof | Critical | Decided; Akerlof card built |
| 21 | Monopoly | Joan Robinson\* | Critical | **Open** |
| 22 | Addressing Market Power | Joseph Stiglitz\* and George Stigler, a pair | Critical / Pro | Decided; Stiglitz needs a short passage |
| 23 | Monopolistic Competition | John Kenneth Galbraith\* | Critical | Decided; needs a short passage |
| 24 | Oligopoly, Cartels, and Collusion | John Nash | No side | Decided |
| 25 | Behavioral Economics | Richard Thaler | Critical | Decided |
| 26 | The Case for (and Limits of) Markets | Adam Smith returns (*Moral Sentiments*), second bookend | | Decided |
| ? | Placement open | Karl Marx\* | Critical | **In; chapter open** (lead: Ch 26, as the partner to Smith's return) |

No card: Chapters 0, 7, 9, 10, 12 (and 21 if it stays open).

**Considered and cut:** Laffer, Harberger, Baumol, Knight, Clark, Jevons, Menger, Walras, Robbins, Malthus, Schumpeter, Samuelson, Buchanan, Simon, Olson, Hotelling, Cournot, von Neumann and Morgenstern, Schelling, North, Sen, Sandel, Hamilton, Keynes (macro).

## Card layout (Benjamin, December 15, 2026)

Cards are split. The portrait, name, big idea, and "How to remember" sketch always show; the honor, facts, and term chips open from a **More about …** button. A line that must sit beside the praise, such as Hattie's weak spot, stays visible as a **The catch** line under the idea. The shared files are `thinker/etb-thinker.css` and `thinker/etb-thinker.js`, identical in both repositories.

**The big-idea line (Benjamin, December 16, 2026)** says the most important thing about the person: who they are in a few words, then what they are known for believing or showing. Example (Bloom): "One of the best-known names in educational psychology, he believed almost every student can learn what school teaches, given good instruction and enough time." It is not a classroom lesson; the lesson belongs in **Why teachers care**. Keep praise to claims that can be backed ("one of the best-known," "the founder of"), not "the greatest."

## Claude handoff — recovered portrait source batch

The December 16 source batch was recovered into a fresh pull request after its original PR was closed. It updates 14 portrait files and the rights ledger. Claude still needs to convert the new/revised source art, refresh the associated live card assets and credit lines, and update the built/live statuses after completing the work. See `thinker/PORTRAIT-QUEUE.md` for the exact asset list and handoff steps, and `thinker/photo-credits.json` for per-image attribution and rights status. Piaget's existing portrait also needs its newly documented source credit.

The source-rights ledger distinguishes documented permissive references from likenesses supplied by Benjamin without a specific third-party source record. Those entries do not claim that a photographer's rights have been cleared.

## Portraits

**Have (10):** friedman, sowell, bastiat, akerlof, stiglitz, acemoglu, bloom, kahneman, hattie, seligman

**Ready to request — Learning (12):** piaget, bruner, bandura, vygotsky, haidt, kohlberg, erikson, dweck, skinner, maslow, sweller, baumrind

**Ready to request — Econ (19):** smith, hayek, ricardo, pareto, marshall, becker, veblen, ostrom, pigou, coase, arrow, stigler, galbraith, nash, thaler, marx, mises, mill, bentham

**Wait until decided:** robinson
