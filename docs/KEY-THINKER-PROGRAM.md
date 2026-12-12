# Key Thinker program (both books)

Started December 12, 2026. This is the cross-book plan for the **Key Thinker** cards: which thinker each chapter gets, which portraits exist, and how new portraits come in. The card design is the prototype in [`textbook-box-previews/key-thinker-box.html`](textbook-box-previews/key-thinker-box.html), logged in the [box master tracker](TEXTBOOK-BOX-TYPES-TRACKER.md).

## Rules

- **Goal: one thinker per chapter**, wherever a name earns it. A chapter gets a card only when a person's name is part of the idea it teaches (Erikson's stages, the Coase theorem). If none earns it, the chapter gets none. Don't force one.
- **A deliberate pair is allowed** when a chapter sets two voices against each other (Econ 19: Pigou and Coase). Pairs are the exception.
- **One card per person per book**, in the chapter that first leans on them. Later chapters link back.
- The card counts as one of the chapter's three to five callouts and follows the box master's spacing rules.
- **Econ balance:** across the book, keep pro-market and market-critical voices roughly even. The draft picks below lean pro-market (9 to 6). Pairs and alternates are the easiest way to even them out.
- Every portrait carries a small credit line. AI-generated portraits say "Portrait: AI-generated sketch."

## How portraits come in

ChatGPT (or anyone helping) makes the images. Claude turns them into the cards.

1. **Make one portrait per person**, one image per file. Separate files are easier than sheets, which have to be cut apart.
2. **Keep the style the same for everyone.** Use the same prompt for every image. Benjamin's first six (Friedman, Sowell, Bastiat, Akerlof, Stiglitz, Acemoglu) set the look: a graphite pencil portrait, head and shoulders, fine cross-hatching, warm off-white paper, no color, no text, no border, face centered. *Benjamin: paste the exact prompt you used here, so every batch matches.*
3. **Name each file by its slug** from the tables below (`skinner.png`) and save it as PNG, at least 1024 px on the short side.
4. **Put the files in `thinker/photos/`** in the Econ 150 repository, for both books for now, on a branch with a pull request titled `Key Thinker portraits: <names>`. Don't push to `main`.
5. **Add one entry per image to `thinker/photo-credits.json`**, following the six existing entries. For AI images, the credit is "Portrait: AI-generated sketch."
6. **Benjamin checks each face** against a real photo before it goes in. AI likenesses drift.
7. **Claude runs** `python3 thinker/sketch_portrait.py <slugs> --sketched`, which crops, tints, and circles each image so the set matches. Then Claude builds the cards.

When the cards move into the books, the converter becomes a shared tool with identical copies in both repositories, like `aphorism/`. Then Learning portraits move to the EDCOR 310 repository.

## Learning (EDCOR 310) — proposed picks

Status: **Built** = card exists in the prototype. **Have portrait** = image is in `thinker/photos/`. **Need portrait** = ask for one. **Decide** = Benjamin picks.

| Ch | Chapter | Proposed thinker (slug) | Alternates | Status |
|---|---|---|---|---|
| 1 | The Purpose of Education | Benjamin Bloom (`bloom`) | Daniel Willingham | Need portrait |
| 2 | Cognitive Biases | Daniel Kahneman (`kahneman`) | Jonathan Haidt, if his card moves here from Ch 13 | Need portrait · Decide (Haidt Ch 2 or Ch 13) |
| 3 | An Introduction to Empiricism | Stanley Milgram (`milgram`) | | Need portrait |
| 4 | Evidence-Based Practice | John Hattie (`hattie`) | | Need portrait |
| 5 | Statistical Significance | none yet | | No named thinker in the chapter |
| 6 | Practical Significance | Jacob Cohen (`cohen`) | | Need portrait |
| 7 | Mental Health | none (Haidt's card links back) | | |
| 8 | Positive Psychology | Martin Seligman (`seligman`) | | Need portrait |
| 9 | Parenting | Diana Baumrind (`baumrind`) | Mary Ainsworth, Judith Rich Harris | Need portrait |
| 10 | Child Development | Jean Piaget (`piaget`) | | Need portrait |
| 11 | Constructivism | Jerome Bruner (`bruner`) | | Need portrait |
| 12 | Social Learning Theory | Albert Bandura (`bandura`) | Lev Vygotsky | Need portrait |
| 13 | Adolescent Development and Moral Foundations | Jonathan Haidt (`haidt`) | Carol Gilligan, Lawrence Kohlberg | Need portrait |
| 14 | Identity and Identity Formation | Erik Erikson (`erikson`) | James Marcia | **Built** · Need portrait |
| 15 | Personality Theory | none yet | | No clear name; HEXACO is a model |
| 16 | Agency and Self-Belief | Carol Dweck (`dweck`) | Roy Baumeister | Need portrait |
| 17 | Anthropology & Culture | Solomon Asch (`asch`) | Horace Miner (Nacirema) | Need portrait |
| 18 | Belonging, Social Structure & Tribalism | Muzafer Sherif (`sherif`) | Émile Durkheim, Henri Tajfel | Need portrait |
| 19 | Extrinsic Motivation & Behaviorism | B. F. Skinner (`skinner`) | Ivan Pavlov | Need portrait |
| 20 | Intrinsic Motivation | Edward Deci and Richard Ryan (`deci-ryan`, one joint card) | Abraham Maslow | Need portrait · Decide (joint card or Maslow) |
| 21 | How the Brain Learns, Part I | John Sweller (`sweller`) | George Miller | Need portrait |
| 22 | How the Brain Learns, Part II | Robert Bjork (`bjork`) | Hermann Ebbinghaus | Need portrait |
| 23 | Intelligence & IQ | James Flynn (`flynn`) | Charles Spearman | Need portrait |
| 24 | Learner Differences | Howard Gardner (`gardner`) | | Need portrait |
| 25 | The Research-to-Practice Gap | Ignaz Semmelweis (`semmelweis`) | | Need portrait |
| 26 | The Grand Adventure, Reprise | Raj Chetty (`chetty`) | Thomas Lickona, Parker Palmer | Need portrait |

## Econ 150 — proposed picks

Lean is the draft placement on the pro-market to market-critical map. Benjamin signs off on every placement.

| Ch | Chapter | Proposed thinker (slug) | Lean | Alternates | Status |
|---|---|---|---|---|---|
| 0 | Algebra Review | none | | | |
| 1 | Thinking Like an Economist | Frédéric Bastiat (`bastiat`) | Pro | Thomas Sowell, Gordon Tullock | Have portrait · Decide (Bastiat here or Ch 8) |
| 2 | Consumer Choice | none yet | | William Stanley Jevons | |
| 3 | Supply and Demand I | Friedrich Hayek (`hayek`) | Pro | Alfred Marshall | Need portrait |
| 4 | Supply and Demand II | Thorstein Veblen (`veblen`) | Critical | Robert Giffen | Need portrait |
| 5 | Trade, Specialization, and Efficiency | David Ricardo (`ricardo`) | Pro | Thomas Sowell | Need portrait |
| 6 | Welfare Analysis | Milton Friedman (`friedman`) | Pro | Joseph Stiglitz as a pair | **Built** · Have portrait |
| 7 | Taxes, Subsidies, and Incidence | Arthur Laffer (`laffer`) | Pro | | Need portrait |
| 8 | Gains from Trade | none yet | | Bastiat, if Sowell takes Ch 1 | Decide |
| 9 | Firm Model I: Costs | William Baumol (`baumol`) | Center | | Need portrait |
| 10–12 | Firm Model II–III, Factor Markets | none | | | |
| 13 | Labor Markets and Discrimination | Gary Becker (`becker`) | Pro | | Need portrait |
| 14 | Free Market Prescription for Poverty | Darrick Hamilton (`hamilton`) | Critical | John Kenneth Galbraith | Need portrait |
| 15 | Elasticity | none yet | | Alfred Marshall | |
| 16 | Institutions | Daron Acemoglu (`acemoglu`) | Center | Hernando de Soto | Have portrait |
| 17 | Externalities | none (Pigou's card is in Ch 19) | | | |
| 18 | Tragedy of the Commons | Elinor Ostrom (`ostrom`) | Center | Garrett Hardin | Need portrait |
| 19 | The Case for (Pigouvian) Taxes | A. C. Pigou (`pigou`) and Ronald Coase (`coase`), a pair | Critical / Pro | | **Built** · Need portraits |
| 20 | Economics of Healthcare | George Akerlof (`akerlof`) | Critical | Joseph Stiglitz | **Built** · Have portrait |
| 21 | Monopoly | none | | | |
| 22 | Addressing Market Power | George Stigler (`stigler`) | Pro | Joseph Schumpeter | Need portrait |
| 23 | Monopolistic Competition | Edward Chamberlin (`chamberlin`) | Center | | Need portrait |
| 24 | Oligopoly, Cartels, and Games | John Nash (`nash`) | No side | | Need portrait |
| 25 | Behavioral Economics | Richard Thaler (`thaler`) | Critical | | Need portrait |
| 26 | The Case for (and Limits of) Markets | Adam Smith (`smith`) and Michael Sandel (`sandel`), a pair | Pro / Critical | | Need portraits |

Portraits already made but not yet placed: Thomas Sowell (`sowell`), Joseph Stiglitz (`stiglitz`).

## Portraits to request (next batch)

**Learning (24):** bloom, kahneman, milgram, hattie, cohen, seligman, baumrind, piaget, bruner, bandura, haidt, erikson, dweck, asch, sherif, skinner, deci, ryan, sweller, bjork, flynn, gardner, semmelweis, chetty

**Econ (16):** hayek, veblen, ricardo, laffer, baumol, becker, hamilton, ostrom, pigou, coase, stigler, chamberlin, nash, thaler, smith, sandel

Ask for both Deci and Ryan (as separate files) in case the joint card is approved. Drop anyone Benjamin swaps out in the tables above.
